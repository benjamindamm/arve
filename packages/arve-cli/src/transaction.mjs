import { execFileSync, spawn } from 'node:child_process'
import { dirname, join, relative } from 'node:path'
import {
  chmodSync,
  linkSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { setImmediate as tick } from 'node:timers/promises'
import { ensure, Fault, name, version } from './options.mjs'
import { context, installed } from './discovery.mjs'
import { here, plain } from './paths.mjs'
import { readConfig } from './project.mjs'
import { sha } from './resources.mjs'
import { stamp } from './plan.mjs'
import { tree } from './sources.mjs'

const journalPath = (ctx) => join(ctx.workspace, '.arve-init')
export function requireClean(ctx) {
  ensure(
    !here(journalPath(ctx)),
    'Unvollständige Einrichtung oder aktiver Lauf in ' +
      journalPath(ctx) +
      '. Erst den Prozess prüfen. Bei Abbruch plan.json und die Sicherungen mit dem Projekt vergleichen. Eigene Änderungen abgleichen und den Ordner vor dem nächsten init privat verschieben.',
  )
}

export function verify(plan) {
  const changed = []
  for (const [path, before] of plan.before) {
    if (stamp(path) !== before) changed.push(relative(plan.ctx.root, path))
  }
  for (const dir of plan.empty)
    if (here(dir) && readdirSync(dir).length) changed.push(relative(plan.ctx.root, dir))
  if (plan.book && !plan.empty.length && tree(plan.selected.content).stamp !== plan.book.stamp)
    changed.push(relative(plan.ctx.root, plan.selected.content))
  ensure(!changed.length, 'Seit der Vorschau geändert · ' + changed.join(', ') + '. Bitte neu planen.', 1)
}

function npm(ctx, signal) {
  const args = [
    'install',
    '--save-dev',
    '--save-exact',
    '--no-audit',
    '--no-fund',
    '--ignore-scripts',
    name + '@' + version,
  ]
  if (ctx.workspace !== ctx.root) args.push('--workspace', './' + relative(ctx.workspace, ctx.root))
  return new Promise((resolve, reject) => {
    const proc = spawn('npm', args, { cwd: ctx.workspace, stdio: 'ignore' })
    const stop = () => proc.kill('SIGTERM')
    signal.addEventListener('abort', stop, { once: true })
    proc.on('error', () => reject(new Fault('npm konnte nicht gestartet werden.', 1)))
    proc.on('close', (code) => {
      signal.removeEventListener('abort', stop)
      if (signal.aborted) return reject(signal.reason)
      if (code !== 0)
        return reject(
          new Fault('npm-Installation fehlgeschlagen. Registry, Paketversion und Projektregeln prüfen.', 1),
        )
      resolve()
    })
  })
}

// Only attribute the two expected npm changes to this run. If another tool
// edited an existing dependency, keep the current file and the private backup.
function ownInstall(file, data, backup, ctx) {
  try {
    const current = JSON.parse(data)
    const previous = backup ? JSON.parse(backup) : {}
    if (file === ctx.file) {
      const expected = { ...previous, devDependencies: { ...previous.devDependencies, [name]: version } }
      // npm drops empty sections. Restore only this known normalisation
      // after confirming that no unrelated property was changed.
      for (const key of ['dependencies', 'peerDependencies', 'optionalDependencies']) {
        if (!Object.hasOwn(current, key) && isDeepStrictEqual(previous[key], {})) current[key] = {}
      }
      return isDeepStrictEqual(expected, current)
    }
    const key = relative(ctx.workspace, ctx.root)
    const packages = current.packages
    if (packages?.[key]?.devDependencies?.[name] !== version) return false
    if (
      !Object.entries(packages).some(([k, v]) => k.endsWith('node_modules/' + name) && v.version === version)
    )
      return false
    if (backup && !previous.packages) return false
    for (const [k, v] of Object.entries(previous.packages ?? {})) {
      const after = packages[k]
      if (!after && v.extraneous === true) continue
      if (!after || ['version', 'integrity', 'resolved'].some((f) => v[f] !== undefined && after[f] !== v[f]))
        return false
      if (k === key && !isDeepStrictEqual({ ...v.devDependencies, [name]: version }, after.devDependencies))
        return false
    }
    return true
  } catch {
    return false
  }
}

export async function applyPlan(plan, { install = npm, step = () => {} } = {}) {
  const { ctx, writes, before } = plan
  requireClean(ctx)
  verify(plan)
  if (!plan.install && !writes.length) return
  const dir = journalPath(ctx)
  const planned = plan.install
    ? [ctx.file, ctx.lock, ...writes.map((q) => q.path)]
    : writes.map((q) => q.path)
  const backup = new Map(),
    created = [],
    applied = new Map(),
    open = new Set()
  const controller = new AbortController()
  const abort = () => controller.abort(new Fault('Einrichtung abgebrochen.', 130))
  const { signal } = controller
  const pathFor = (path) => relative(ctx.workspace, path)
  const checkStamp = (path) =>
    ensure(stamp(path) === before.get(path), pathFor(path) + ' hat sich geändert. Bitte neu planen.', 1)
  const journalFiles = []
  const store = (key, data, mode = 0o600) => {
    const path = join(dir, key)
    writeFileSync(path, data, { flag: 'wx', mode, flush: true })
    journalFiles.push(path)
    return path
  }
  const discard = () => {
    for (const path of journalFiles) if (here(path)) unlinkSync(path)
    rmdirSync(dir)
  }
  function prepare(folder) {
    if (!here(folder)) {
      prepare(dirname(folder))
      mkdirSync(folder)
      created.push(folder)
    }
    ensure(here(plain(folder))?.isDirectory(), 'Übergeordnetes Verzeichnis prüfen.', 1)
  }
  const interruptible = async (label, path) => {
    await step(label, path)
    await tick()
    signal.throwIfAborted()
  }
  mkdirSync(dir, { mode: 0o700 })
  process.on('SIGINT', abort)
  process.on('SIGTERM', abort)
  let attempted = false,
    completed = false
  try {
    const entries = planned.map((path, i) => {
      checkStamp(path)
      const old = before.get(path)
      const key = i + '.original'
      if (old !== null) {
        const bytes = readFileSync(path)
        ensure(sha(bytes) === old, 'Änderung bei der Sicherung · ' + pathFor(path), 1)
        const copy = store(key, bytes)
        backup.set(path, { bytes, copy, mode: here(path).mode & 0o777 })
      }
      return {
        path: pathFor(path),
        before: old,
        backup: old ? key : undefined,
        after: writes.find((w) => w.path === path)?.after ?? 'npm',
      }
    })
    store('plan.json', JSON.stringify({ format: 1, version, entries }, null, 2))
    for (let i = 0; i < writes.length; i++) store(i + '.new', writes[i].bytes)
    await interruptible('prepared')
    verify(plan)
    if (plan.install) {
      attempted = true
      try {
        await install(ctx, signal)
      } finally {
        for (const path of [ctx.file, ctx.lock]) {
          try {
            const next = stamp(path)
            if (next === before.get(path)) continue
            const data = next ? readFileSync(path) : null
            if (data && next === sha(data) && ownInstall(path, data, backup.get(path)?.bytes, ctx))
              applied.set(path, next)
            else open.add(path)
          } catch {
            open.add(path)
          }
        }
      }
      ensure(
        !open.size && applied.has(ctx.file) && applied.has(ctx.lock),
        'Unerwartete Änderungen an Manifest oder Lockfile.',
        1,
      )
      const expected = { ...ctx.pkg, devDependencies: { ...ctx.pkg.devDependencies, [name]: version } }
      const data = readFileSync(ctx.file)
      ensure(applied.get(ctx.file) === sha(data), 'Manifest wurde parallel geändert.', 1)
      if (!isDeepStrictEqual(expected, JSON.parse(data))) {
        const bytes = Buffer.from(JSON.stringify(expected, null, 2) + '\n')
        const tmp = store('manifest.new', bytes, backup.get(ctx.file).mode)
        ensure(stamp(ctx.file) === applied.get(ctx.file), 'Manifest wurde parallel geändert.', 1)
        renameSync(tmp, ctx.file)
        applied.set(ctx.file, sha(bytes))
      }
      await interruptible('installed')
    }
    const entry = installed(context(ctx.root))
    ensure(entry, 'Lokalen Programmeinstieg und Paketversion prüfen.', 1)
    // Run the local version only after explicit confirmation, never during discovery.
    const actual = execFileSync(process.execPath, [entry, '--version'], {
      cwd: ctx.root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 15000,
    })
    ensure(actual.trim() === version, 'Die lokale Version passt nicht.', 1)
    for (let i = 0; i < writes.length; i++) {
      const { path, after } = writes[i]
      await interruptible('writing', path)
      prepare(dirname(path))
      const tmp = join(dir, i + '.new')
      ensure(sha(readFileSync(tmp)) === after, 'Vorbereitete Datei hat sich geändert.', 1)
      checkStamp(path)
      if (before.get(path) === null) {
        // Link atomically with no replace. A concurrently created file wins.
        linkSync(tmp, path)
        unlinkSync(tmp)
      } else {
        chmodSync(tmp, backup.get(path).mode)
        checkStamp(path)
        renameSync(tmp, path)
      }
      applied.set(path, after)
      await interruptible('written', path)
    }
    for (const [path, expected] of before)
      ensure(stamp(path) === (applied.get(path) ?? expected), pathFor(path) + ' wurde parallel geändert.', 1)
    readConfig({ root: ctx.root, file: ctx.config, base: ctx.root }, { strictStart: true })
    if (plan.book)
      ensure(tree(plan.selected.content).stamp === plan.book.stamp, 'Handbuch wurde parallel geändert.', 1)
    completed = true
    discard()
  } catch (e) {
    if (completed)
      throw new Fault('Eingerichtet. Private Sicherungen unter ' + dir + ' prüfen und entfernen.', 1)
    for (const [path, after] of [...applied].reverse()) {
      try {
        if (stamp(path) !== after) {
          open.add(path)
          continue
        }
        const old = backup.get(path)
        if (old) {
          if (sha(readFileSync(old.copy)) !== before.get(path)) {
            open.add(path)
            continue
          }
          chmodSync(old.copy, old.mode)
          renameSync(old.copy, path)
        } else unlinkSync(path)
      } catch {
        open.add(path)
      }
    }
    for (const folder of created.reverse())
      try {
        rmdirSync(folder)
      } catch {
        /* preserve concurrent additions */
      }
    if (!open.size)
      try {
        discard()
      } catch {
        open.add(dir)
      }
    let message =
      (e instanceof Fault ? e.message : 'Einrichtung fehlgeschlagen. Dateirechte prüfen.') +
      ' Eigene unveränderte Schritte zurückgenommen.'
    if (open.size)
      message +=
        ' Manuell abgleichen · ' + [...open].map(pathFor).join(', ') + '. Sicherungen unter ' + dir + '.'
    if (attempted)
      message +=
        ' node_modules kann sich geändert haben. Manifest und Lockfile abgleichen und die Abhängigkeiten mit npm install wiederherstellen.'
    throw new Fault(message, e.status === 130 ? 130 : 1)
  } finally {
    process.off('SIGINT', abort)
    process.off('SIGTERM', abort)
  }
}
