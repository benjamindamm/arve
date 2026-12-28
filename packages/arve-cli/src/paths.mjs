import { dirname, isAbsolute, join, parse, relative, resolve, sep } from 'node:path'
import { lstatSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { ensure, Fault } from './options.mjs'

export const product = resolve(import.meta.dirname, '..')
export const dist = join(product, 'dist')
export const here = (path) => lstatSync(path, { throwIfNoEntry: false })
export const contains = (outer, inner) => {
  const rel = relative(outer, inner)
  return rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel)
}
export const overlaps = (a, b) => contains(a, b) || contains(b, a)

export function plain(path, label = 'Pfad') {
  const full = resolve(path)
  let dir = full
  while (!here(dir)) dir = dirname(dir)
  ensure(
    !here(dir).isSymbolicLink() && realpathSync(dir) === dir && (dir === full || here(dir).isDirectory()),
    label + ' enthält eine Verknüpfung oder eine Datei als übergeordneten Ordner.',
  )
  return full
}

export function projectPath(root, dir, path, label) {
  ensure(
    typeof path === 'string' &&
      path.trim() === path &&
      path.length &&
      !isAbsolute(path) &&
      !/[:\\\0-\x1f]/.test(path) &&
      !/(^|\/)(?:\.git|\.env[^/]*|\.agents|\.arve-init|node_modules)(?:\/|$)/.test(path),
    label + ' benötigt einen relativen Projektpfad.',
  )
  const result = resolve(dir, path)
  ensure(
    result !== root && contains(root, result) && !overlaps(result, product),
    label + ' liegt ausserhalb des erlaubten Projektbereichs.',
  )
  return plain(result, label)
}

export function jsonFile(path, label, max = 2 * 1024 * 1024) {
  try {
    const meta = statSync(plain(path, label))
    ensure(meta.isFile() && meta.size <= max, label + ' ist keine gültige Datei.')
    const data = JSON.parse(readFileSync(path, 'utf8'))
    ensure(data && typeof data === 'object' && !Array.isArray(data), label + ' benötigt ein JSON-Objekt.')
    return data
  } catch {
    throw new Fault(label + ' fehlt oder ist kein gültiges JSON-Objekt.')
  }
}

export function* parents(start) {
  for (let dir = resolve(start); ; dir = dirname(dir)) {
    yield dir
    if (dir === parse(dir).root || here(join(dir, '.git'))) return
  }
}

export function locate(config, cwd = process.cwd()) {
  const explicit = config ? plain(resolve(cwd, config), '--config') : null
  let file = explicit
  for (const dir of parents(explicit ? dirname(explicit) : cwd)) {
    if (!file && here(join(dir, 'arve.config.ts'))) file = join(dir, 'arve.config.ts')
    if (here(join(dir, 'package.json'))) {
      if (!file) break
      jsonFile(join(dir, 'package.json'), 'package.json')
      return { file: plain(file, 'arve.config.ts'), root: plain(dir), base: dirname(file) }
    }
  }
  throw new Fault('Keine arve.config.ts im Projekt gefunden. Nutze arve init oder --config <Datei>.')
}
