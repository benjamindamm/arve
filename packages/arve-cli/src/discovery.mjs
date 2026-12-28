import { createRequire } from 'node:module'
import { dirname, join, matchesGlob, relative, resolve, sep } from 'node:path'
import { readdirSync, readFileSync } from 'node:fs'
import { contains, here, jsonFile, parents, plain, product } from './paths.mjs'
import { ensure, Fault, name, version } from './options.mjs'
import { sha } from './resources.mjs'

const markers = {
  'package-lock.json': 'npm',
  'npm-shrinkwrap.json': 'shrinkwrap',
  'pnpm-lock.yaml': 'pnpm',
  'pnpm-workspace.yaml': 'pnpm',
  'yarn.lock': 'yarn',
  '.pnp.cjs': 'yarn',
  '.pnp.js': 'yarn',
  '.yarnrc.yml': 'yarn',
  'bun.lock': 'bun',
  'bun.lockb': 'bun',
  'deno.lock': 'deno',
}
const skip = new Set([
  'node_modules',
  'dist',
  'build',
  'coverage',
  'out',
  'storybook-static',
  'target',
  'vendor',
])
function list(root) {
  const manifests = [],
    stories = []
  let scanned = 0
  function visit(dir, depth) {
    // Hints only. Do not load a Storybook config, Nx plugins or package scripts.
    if (++scanned > 2500 || depth > 6) return
    if (dir !== root && here(join(dir, '.git'))) return
    const items = readdirSync(dir, { withFileTypes: true })
    for (const entry of items) {
      const path = join(dir, entry.name)
      if (/[\u0000-\u001f\u007f]/.test(entry.name)) continue
      if (entry.isFile() && entry.name === 'package.json') manifests.push(dir)
      if (!entry.isDirectory()) continue
      if (entry.name === '.storybook') stories.push(path)
      else if (!entry.name.startsWith('.') && !skip.has(entry.name)) visit(path, depth + 1)
    }
  }
  visit(root, 0)
  return { manifests: manifests.sort(), stories: stories.sort() }
}

export function findRoots(explicit, cwd = process.cwd()) {
  const start = plain(resolve(cwd, explicit ?? '.'), '--root')
  ensure(
    here(start)?.isDirectory() && !contains(product, start) && !start.split(sep).includes('node_modules'),
    'Einen Projektordner ausserhalb von node_modules wählen.',
  )
  const root = explicit ? start : [...parents(start)].find((dir) => here(join(dir, 'package.json')))
  ensure(
    root && root !== dirname(root) && here(join(root, 'package.json')),
    'Projekt mit package.json wählen. Nutze --root <Ordner>.',
  )
  const { manifests, stories } = list(root)
  return { root, choices: explicit ? [root] : manifests, stories }
}

function member(patterns, child) {
  if (patterns && !Array.isArray(patterns)) patterns = patterns.packages
  if (!Array.isArray(patterns)) return false
  let included = false
  for (let pat of patterns) {
    if (typeof pat !== 'string') return false
    const negative = pat.startsWith('!')
    pat = pat.replace(/^!/, '').replace(/^\.\//, '').replace(/\/$/, '')
    if (matchesGlob(child, pat)) included = !negative
  }
  return included
}

export function context(root) {
  const file = join(root, 'package.json')
  const pkg = jsonFile(file, 'package.json')
  const hints = new Set()
  const watched = new Set()
  let workspace = root
  for (const dir of parents(root)) {
    const manifest = join(dir, 'package.json')
    const signals = Object.keys(markers).filter((key) => here(join(dir, key)))
    const data = dir === root ? pkg : here(manifest) ? jsonFile(manifest, 'package.json') : null
    const child = relative(dir, root)
    const owner = member(data?.workspaces, child)
    if (
      dir !== root &&
      data &&
      !owner &&
      !data.workspaces &&
      !signals.includes('pnpm-workspace.yaml') &&
      !signals.includes('.pnp.cjs') &&
      !data.packageManager
    )
      break
    if (dir !== root && data?.workspaces && !owner) hints.add('unbekannter Workspace')
    if (child && owner) {
      if (workspace !== root || here(join(root, 'package-lock.json'))) hints.add('mehrere Workspace-Grenzen')
      workspace = dir
    }
    if (data || signals.length) {
      for (const key of ['package.json', ...Object.keys(markers)]) watched.add(join(dir, key))
      if (data?.packageManager) {
        const manager = String(data.packageManager).split('@')[0]
        hints.add(['npm', 'pnpm', 'yarn', 'bun'].includes(manager) ? manager : 'unbekannt')
      }
      for (const key of signals) hints.add(markers[key])
    }
    if (owner || dir === dirname(dir)) break
  }
  if (!hints.size) hints.add('npm')
  const manager = [...hints].join(' / ')
  const lock = join(workspace, 'package-lock.json')
  const config = join(root, 'arve.config.ts')
  for (const path of [config, file, lock]) plain(path)
  return { root, workspace, file, lock, config, pkg, manager, watched: [...watched] }
}

export const manual =
  'Installiere ' +
  name +
  '@' +
  version +
  ' im gewählten Projekt mit dessen Paketverwaltung. Starte danach die lokale CLI mit init --no-install.'
export function installed(ctx) {
  // createRequire honours the caller's active Yarn Plug’n’Play resolver.
  // A binary in npx's cache or a global installation is not a local dependency.
  if (!ctx.pkg.devDependencies?.[name]) return
  try {
    const file = createRequire(ctx.file).resolve(name + '/package.json')
    const local = JSON.parse(readFileSync(file))
    if (local.name !== name || local.version !== version || local.bin?.arve !== 'dist/cli.mjs') return
    const entry = join(dirname(file), local.bin.arve)
    const resources = JSON.parse(readFileSync(join(dirname(file), 'dist/resources.json')))
    if (resources.version !== version || sha(readFileSync(entry)) !== resources.files['cli.mjs']) return
    return entry
  } catch {
    return
  }
}

export function installChoice(ctx, noInstall) {
  if (installed(ctx)) return false
  ensure(!noInstall, 'Lokale CLI fehlt oder passt nicht zur Version ' + version + '. ' + manual)
  ensure(ctx.manager === 'npm', 'Paketverwaltung ' + ctx.manager + '. ' + manual)
  const deps = ['dependencies', 'optionalDependencies', 'peerDependencies', 'devDependencies']
  if (deps.some((k) => Object.hasOwn(ctx.pkg[k] ?? {}, name)))
    throw new Fault('Vorhandene CLI zuerst prüfen. init wechselt keine Version. ' + manual)
  return true
}
