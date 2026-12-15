import { createHash, randomUUID } from 'node:crypto'
import {
  closeSync,
  constants,
  existsSync,
  fsyncSync,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { picturePath, maxImage } from '../../scripts/media.mjs'

export class StudioError extends Error {
  constructor(message, status = 422) {
    super(message)
    this.status = status
  }
}

export function check(condition, message, status) {
  if (!condition) throw new StudioError(message, status)
}
export const hash = (value) => createHash('sha256').update(value).digest('hex')
export const digest = (value) => hash(JSON.stringify(value))
export const id = () => randomUUID()
export const maxFiles = 4000
export const maxTotal = 128 * 1024 * 1024
export const maxText = 1024 * 1024
export const includesPath = (name) =>
  (/\.(md|yaml)$/i.test(name) && name !== 'MIGRATION.md') || name.startsWith('assets/')
export function validPath(name) {
  check(
    typeof name === 'string' &&
      name.length <= 320 &&
      (picturePath.test(name) ||
        (/^(?:[A-Za-z0-9][\w.-]*\/)*[A-Za-z0-9][\w.-]*\.(md|yaml)$/.test(name) &&
          !name.startsWith('assets/'))),
    'Unzulässiger Dateiname im Inhaltsordner.',
  )
  return name
}
export function validateSize(files) {
  check(files.size <= maxFiles, 'Zu viele Dateien im Handbuch.')
  let total = 0
  for (const [file, data] of files) {
    validPath(file)
    check(
      Buffer.isBuffer(data) && data.length <= (picturePath.test(file) ? maxImage : maxText),
      'Datei ist zu gross.',
    )
    total += data.length
    check(total <= maxTotal, 'Das Handbuch ist zu gross.')
  }
}
export function safeKey(value) {
  check(
    typeof value === 'string' &&
      /^[a-z0-9][a-z0-9_-]{0,90}$/.test(value) &&
      !Object.hasOwn(Object.prototype, value),
    'Ungültige Kennung.',
  )
  return value
}
export function directory(dir) {
  const dest = resolve(dir)
  // Validate the nearest existing ancestor before creating any child.
  if (!lstatSync(dest, { throwIfNoEntry: false })) {
    directory(dirname(dest))
    try {
      mkdirSync(dest, { mode: 0o700 })
    } catch (e) {
      if (e.code !== 'EEXIST') throw e
    }
  }
  check(
    realpathSync(dest) === dest && lstatSync(dest).isDirectory(),
    'Verknüpfte Arbeitsverzeichnisse sind nicht zugelassen.',
  )
  return dest
}
function syncDir(dir) {
  const fd = openSync(dir, 'r')
  try {
    fsyncSync(fd)
  } finally {
    closeSync(fd)
  }
}
export function atomicFile(file, data) {
  const parent = directory(dirname(file))
  const tmp = join(parent, '.tmp-' + id())
  try {
    writeFileSync(tmp, data, { flag: 'wx', mode: 0o600, flush: true })
    renameSync(tmp, file)
    syncDir(parent)
  } finally {
    rmSync(tmp, { force: true })
  }
}
export const writeJSON = (path, data) => atomicFile(path, JSON.stringify(data, null, 2) + '\n')
export const readJSON = (path) => JSON.parse(readFileSync(path, 'utf8'))

// Read each file through a pinned directory. Never follow a link from an external editor.
// Only the configured, flat content tree is in scope. Other project files are not copied into a draft.
export function readTree(dir, { strict = false } = {}) {
  const files = new Map()
  let total = 0
  check(realpathSync(dir) === resolve(dir), 'Der Inhaltsordner enthält eine Verknüpfung.')
  function visit(folder, prefix, depth) {
    check(depth <= 16, 'Zu viele Verzeichnisebenen.')
    const fd = openSync(folder, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_DIRECTORY)
    try {
      const base = process.platform === 'linux' ? '/proc/self/fd/' + fd : folder
      for (const item of readdirSync(base, { withFileTypes: true })) {
        const name = prefix + item.name
        check(!item.isSymbolicLink(), 'Verknüpfungen im Inhaltsordner sind gesperrt.')
        if (item.name.startsWith('.') || item.name.endsWith('~')) {
          check(!strict, 'Unerwartete Datei im verwalteten Stand.')
          continue
        }
        const path = join(base, item.name)
        if (item.isDirectory()) {
          visit(path, name + '/', depth + 1)
          continue
        }
        if (!includesPath(name)) {
          check(!strict, 'Unerwartete Datei im verwalteten Stand.')
          continue
        }
        validPath(name)
        check(item.isFile() && files.size < maxFiles, 'Unzulässiger Dateityp oder zu viele Dateien.')
        const input = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK)
        try {
          const info = fstatSync(input)
          check(
            info.isFile() && info.nlink === 1 && info.size <= (picturePath.test(name) ? maxImage : maxText),
            'Datei ist verknüpft oder zu gross.',
          )
          total += info.size
          check(total <= maxTotal, 'Das Handbuch ist zu gross.')
          const bytes = readFileSync(input)
          check(
            bytes.length === info.size && fstatSync(input).ctimeMs === info.ctimeMs,
            'Dateien werden gerade gespeichert. Bitte aktualisieren.',
            409,
          )
          files.set(name, bytes)
        } finally {
          closeSync(input)
        }
      }
    } finally {
      closeSync(fd)
    }
  }
  visit(dir, '', 0)
  return files
}
export function manifest(files) {
  return Object.fromEntries([...files.keys()].sort().map((file) => [file, hash(files.get(file))]))
}
export const revision = (files) => digest(manifest(files))
export function stableTree(dir, options) {
  try {
    const files = readTree(dir, options)
    const stamp = revision(files)
    check(revision(readTree(dir, options)) === stamp, 'Stand ändert sich. Bitte erneut aktualisieren.', 409)
    return { files, stamp }
  } catch (e) {
    if (e instanceof StudioError) throw e
    throw new StudioError('Ordner nicht vollständig lesbar. Bitte erneut aktualisieren.', 409)
  }
}
export function exportTree(dir, files) {
  check(!lstatSync(dir, { throwIfNoEntry: false }), 'Das Zielverzeichnis ist bereits belegt.')
  directory(dirname(dir))
  mkdirSync(dir, { mode: 0o700 })
  for (const [file, data] of files) {
    const dest = join(dir, validPath(file))
    directory(dirname(dest))
    writeFileSync(dest, data, { flag: 'wx', mode: 0o600, flush: true })
  }
  for (const folder of new Set([...files.keys()].map((f) => dirname(join(dir, f))))) syncDir(folder)
  syncDir(dir)
}

// Immutable snapshots deduplicate unchanged sources across people, drafts and revisions.
export class Snapshots {
  constructor(root) {
    this.root = directory(root)
    this.blobs = directory(join(root, 'blobs'))
    this.trees = directory(join(root, 'trees'))
  }
  put(files) {
    const metadata = manifest(files)
    const key = digest(metadata)
    const path = join(this.trees, key)
    if (!existsSync(path)) {
      for (const [file, value] of Object.entries(metadata)) {
        validPath(file)
        const blob = join(this.blobs, value)
        if (!existsSync(blob)) atomicFile(blob, files.get(file))
      }
      writeJSON(path, metadata)
    }
    return key
  }
  get(key) {
    const metadata = readJSON(join(this.trees, safeKey(key)))
    check(digest(metadata) === key, 'Sicherung des Arbeitsstands ist unvollständig.')
    return new Map(
      Object.entries(metadata).map(([file, value]) => {
        const data = readFileSync(join(this.blobs, safeKey(value)))
        check(hash(data) === value, 'Sicherung einer Datei ist unvollständig.')
        return [validPath(file), data]
      }),
    )
  }
}

// One writer per workspace. Stale locks from a dead process on this host may be reclaimed.
export function acquire(root) {
  const lock = join(directory(root), '.writer')
  const owner = process.pid + '-' + id()
  for (let i = 0; i < 2; i++) {
    try {
      symlinkSync(owner, lock)
      return () => {
        if (lstatSync(lock, { throwIfNoEntry: false })?.isSymbolicLink() && readlinkSync(lock) === owner)
          unlinkSync(lock)
      }
    } catch (e) {
      if (e.code !== 'EEXIST') throw e
      const old = readlinkSync(lock)
      try {
        process.kill(Number(old.split('-')[0]), 0)
      } catch (e) {
        if (e.code === 'ESRCH') {
          const recovery = join(root, '.claim-' + hash(old))
          try {
            mkdirSync(recovery, { mode: 0o700 })
          } catch {
            throw new StudioError('Wiederanlauf läuft bereits.', 409)
          }
          try {
            if (readlinkSync(lock) === old) {
              unlinkSync(lock)
              continue
            }
          } finally {
            rmSync(recovery, { recursive: true })
          }
        }
      }
      throw new StudioError('Für diesen Arbeitsbereich läuft bereits ein Dienst.', 409)
    }
  }
  throw new StudioError('Arbeitsbereich ist belegt.', 409)
}

// A managed target exposes one atomic pointer. Only Studio may write releases.
// Readers resolve "current" once per build. Uncoordinated directories remain review-only.
export class FileAdapter {
  constructor({ root, managed = false, inputs = [] }) {
    this.root = resolve(root)
    this.managed = managed
    this.kind = 'files'
    this.inputs = inputs
    this.capabilities = { history: false, integrate: managed }
  }
  initialize(files) {
    check(this.managed && !existsSync(this.root), 'Das neue Projektziel muss leer sein.')
    directory(join(this.root, 'releases'))
    this.activate(files, null)
  }
  resolve() {
    if (!this.managed) return this.root
    const target = readlinkSync(join(this.root, 'current'))
    check(/^releases\/[0-9a-f]{64}$/.test(target), 'Ungültiges Projektziel.')
    return join(this.root, target)
  }
  target() {
    return stableTree(this.resolve(), { strict: this.managed })
  }
  source(draft) {
    if (draft.input) {
      const input = this.inputs.find((i) => i.id === draft.input)
      check(input, 'Der Zugriff auf die Arbeitskopie fehlt.', 403)
      return stableTree(input.root)
    }
    return stableTree(draft.folder)
  }
  begin(draft, files) {
    exportTree(draft.folder, files)
  }
  activate(files, expected, beforeSwap = () => {}) {
    check(this.managed, 'Dieses Verzeichnis erlaubt keine koordinierte Übernahme.', 409)
    directory(this.root)
    const stamp = revision(files)
    const releases = directory(join(this.root, 'releases'))
    const dest = join(releases, stamp)
    const active = join(this.root, 'current')
    if (!existsSync(dest)) {
      const tmp = join(releases, '.pending-' + id())
      try {
        exportTree(tmp, files)
        renameSync(tmp, dest)
        syncDir(releases)
      } finally {
        rmSync(tmp, { recursive: true, force: true })
      }
    }
    check(stableTree(dest, { strict: true }).stamp === stamp, 'Vorbereiteter Stand wurde verändert.', 409)
    const tmp = join(this.root, '.link-' + id())
    try {
      symlinkSync('releases/' + stamp, tmp)
      beforeSwap()
      if (expected === null) check(!lstatSync(active, { throwIfNoEntry: false }), 'Ziel bereits belegt.')
      else
        check(this.target().stamp === expected, 'Das Original hat sich geändert. Bitte aktualisieren.', 409)
      renameSync(tmp, active)
      syncDir(this.root)
    } finally {
      rmSync(tmp, { force: true })
    }
    return { stamp, status: 'integrated' }
  }
  integrate({ files, target, verify }) {
    return this.activate(files, target.stamp, verify)
  }
}
