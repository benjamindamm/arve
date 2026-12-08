import {createHash} from 'node:crypto'
import {readdir, readFile, realpath, stat} from 'node:fs/promises'
import path from 'node:path'

export type SkillPackageFile = {name: string; content: string; sha256: string}
export type SkillPackageEntry = {
  id: string
  title: string
  description: string
  source: 'package'
  namespace: string
  version: string
  files: SkillPackageFile[]
}

export const skillPackageLimits = {skills: 40, filesPerSkill: 20, fileBytes: 256 * 1024, packageBytes: 2 * 1024 * 1024} as const
const namespacePattern = /^[a-z0-9]+(?:\.[a-z0-9-]+)+$/
const versionPattern = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/
const shaPattern = /^[a-f0-9]{64}$/

export class SkillPackageError extends Error {}

function fail(message: string): never { throw new SkillPackageError(message) }
const hash = (value: string | Uint8Array) => createHash('sha256').update(value).digest('hex')

/** Markdown is guidance text, never an HTML application. */
function validateMarkdown(file: string, content: string) {
  if (/<script\b|<iframe\b|<object\b|<embed\b|javascript:|on[a-z]+\s*=/i.test(content)) fail(`${file}: eingebettete ausführbare Inhalte sind nicht erlaubt.`)
}

function validateFile(file: any, index: number) {
  if (!file || typeof file !== 'object' || Array.isArray(file)) fail(`files.${index}: Objekt erforderlich.`)
  if (typeof file.path !== 'string' || !file.path || file.path.includes('\\') || file.path.startsWith('/') || file.path.split('/').some((part: string) => !part || part === '.' || part === '..')) fail(`files.${index}.path: relativer POSIX-Pfad erforderlich.`)
  if (!file.path.toLowerCase().endsWith('.md')) fail(`files.${index}.path: nur Markdown-Dateien sind erlaubt.`)
  if (typeof file.sha256 !== 'string' || !shaPattern.test(file.sha256)) fail(`files.${index}.sha256: SHA-256 erforderlich.`)
  return {path: file.path, sha256: file.sha256}
}

/** Read-only intake for one `<namespace>/<version>/manifest.json` skill package. */
export async function loadSkillPackage(directory: string): Promise<SkillPackageEntry[]> {
  const root = await realpath(directory)
  const bytes = await readFile(path.join(root, 'manifest.json'))
  let manifest: any
  try { manifest = JSON.parse(bytes.toString('utf8')) } catch { fail('Ungültiges Manifest-JSON: ' + directory) }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) fail('Manifest-Objekt erforderlich.')
  const allowed = ['formatVersion', 'namespace', 'version', 'skills']
  for (const key of Object.keys(manifest)) if (!allowed.includes(key)) fail('Unbekanntes Manifest-Feld: ' + key)
  if (manifest.formatVersion !== 1) fail('formatVersion 1 erforderlich.')
  if (typeof manifest.namespace !== 'string' || !namespacePattern.test(manifest.namespace)) fail('Namespace als Reverse-Domain erforderlich.')
  if (typeof manifest.version !== 'string' || !versionPattern.test(manifest.version)) fail('Exakte Paketversion erforderlich.')
  if (!Array.isArray(manifest.skills) || manifest.skills.length > skillPackageLimits.skills) fail(`1–${skillPackageLimits.skills} Skills erforderlich.`)
  const seen = new Set<string>()
  const entries: SkillPackageEntry[] = []
  let total = 0
  for (const [index, raw] of manifest.skills.entries()) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail(`skills.${index}: Objekt erforderlich.`)
    for (const key of Object.keys(raw)) if (!['id', 'title', 'description', 'files'].includes(key)) fail(`skills.${index}: unbekanntes Feld ${key}`)
    if (typeof raw.id !== 'string' || !raw.id.startsWith(manifest.namespace + '.') || !/^[a-z0-9]+(?:\.[a-z0-9-]+)+$/.test(raw.id)) fail(`skills.${index}.id muss mit dem Namespace beginnen und stabil sein.`)
    if (seen.has(raw.id)) fail('Doppelte Skill-ID: ' + raw.id)
    seen.add(raw.id)
    if (typeof raw.title !== 'string' || !raw.title.trim() || raw.title.length > 200) fail(`skills.${index}.title: 1–200 Zeichen.`)
    if (raw.description != null && (typeof raw.description !== 'string' || raw.description.length > 500)) fail(`skills.${index}.description: höchstens 500 Zeichen.`)
    if (!Array.isArray(raw.files) || !raw.files.length || raw.files.length > skillPackageLimits.filesPerSkill) fail(`skills.${index}.files: 1–${skillPackageLimits.filesPerSkill} Dateien.`)
    const files = raw.files.map(validateFile)
    const names = new Set<string>()
    for (const file of files) {
      if (names.has(file.path)) fail('Doppelter Dateipfad: ' + file.path)
      names.add(file.path)
    }
    const loaded: SkillPackageFile[] = []
    for (const file of files) {
      const target = await realpath(path.join(root, file.path))
      if (target !== root && !target.startsWith(root + path.sep)) fail('Datei liegt ausserhalb des Pakets: ' + file.path)
      const info = await stat(target)
      if (!info.isFile()) fail('Nur Dateien erlaubt: ' + file.path)
      if (info.size > skillPackageLimits.fileBytes) fail(`${file.path}: grösser als 256 KB.`)
      total += info.size
      const content = await readFile(target, 'utf8')
      if (hash(content) !== file.sha256) fail(`${file.path}: Hash stimmt nicht mit dem Manifest überein.`)
      validateMarkdown(file.path, content)
      loaded.push({name: file.path, content, sha256: file.sha256})
    }
    entries.push({id: raw.id, title: raw.title.trim(), description: raw.description ?? '', source: 'package', namespace: manifest.namespace, version: manifest.version, files: loaded})
  }
  if (total > skillPackageLimits.packageBytes) fail('Paket ist grösser als 2 MB.')
  return entries
}

/** Deployment-controlled roots: bundled reference packages plus explicit mounts. */
export function skillPackageDirectories() {
  const extra = (process.env.ARVE_SKILL_PACKAGES ?? '').split(':').filter(Boolean)
  return [path.resolve('skill-packages'), ...extra.map(directory => path.resolve(directory))]
}

export async function loadSkillPackagesFromEnv(): Promise<SkillPackageEntry[]> {
  const entries: SkillPackageEntry[] = []
  const seen = new Set<string>()
  for (const root of skillPackageDirectories()) {
    try { await stat(root) } catch { continue }
    const realRoot = await realpath(root)
    for (const namespace of (await readdir(realRoot, {withFileTypes: true})).sort((a, b) => a.name.localeCompare(b.name))) {
      if (!namespace.isDirectory()) continue
      for (const version of (await readdir(path.join(realRoot, namespace.name), {withFileTypes: true})).sort((a, b) => a.name.localeCompare(b.name))) {
        if (!version.isDirectory()) continue
        const directory = path.join(realRoot, namespace.name, version.name)
        {
          const loaded = await loadSkillPackage(directory)
          for (const entry of loaded) {
            if (entry.namespace !== namespace.name || entry.version !== version.name) fail(`Manifest passt nicht zum Verzeichnis ${namespace.name}/${version.name}.`)
            if (seen.has(entry.id)) fail('Doppelte Skill-ID über Pakete: ' + entry.id)
            seen.add(entry.id)
            entries.push(entry)
          }
        }
      }
    }
  }
  return entries
}
