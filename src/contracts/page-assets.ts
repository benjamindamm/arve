import {createHash} from 'node:crypto'
import path from 'node:path'

export const contractAssetLimits = {
  maxFiles: 100,
  maxFileBytes: 8 * 1024 * 1024,
  maxUploadBytes: 16 * 1024 * 1024,
} as const

const allowedExtensions = new Set([
  'json', 'md', 'css', 'scxml', 'html', 'txt', 'xml', 'source',
  'svg', 'png', 'jpg', 'jpeg', 'webp', 'avif', 'gif',
  'woff', 'woff2', 'ttf', 'otf', 'fig',
])

const mimeTypes: Record<string,string> = {
  json: 'application/json', md: 'text/markdown', css: 'text/css', scxml: 'application/xml',
  html: 'text/html', txt: 'text/plain', xml: 'application/xml', source: 'text/plain',
  svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  webp: 'image/webp', avif: 'image/avif', gif: 'image/gif',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf',
  fig: 'application/octet-stream',
}

export type AssetEncoding = 'utf8' | 'base64'
export type AssetStatus = 'complete' | 'draft' | 'unstructured'

export type AssetFileInput = {path: string; bytes: Uint8Array}
export type StoredAssetFile = {
  path: string
  sha256: string
  size: number
  encoding: AssetEncoding
  content: string
  mime: string
}
export type AssetSetDraft = {
  revision: string
  files: StoredAssetFile[]
  sources: Record<string, string>
  status: AssetStatus
  fileCount: number
  totalBytes: number
  warnings: string[]
}

/** A contract-like projection for the existing component page; no library revision is implied. */
export type PageAssetContract = {
  library: 'page'
  component: string
  revision: string
  origin: 'page-assets'
  status: AssetStatus
  sources: Record<string, string>
  files: Record<string, {path: string; sha256: string; content: string}>
  artifacts: Record<string, string>
  styleAssets: {path: string; sha256: string; kind: 'stylesheet' | 'font' | 'image'}[]
}

export function sha256(value: Uint8Array | string) {
  return createHash('sha256').update(value).digest('hex')
}

export function extensionOf(name: string) {
  const clean = name.toLowerCase()
  const dot = clean.lastIndexOf('.')
  return dot > -1 ? clean.slice(dot + 1) : ''
}

export function mimeOf(name: string) {
  return mimeTypes[extensionOf(name)] ?? 'application/octet-stream'
}

/** Reject traversal instead of normalizing it away. */
export function normalizeAssetPath(value: string) {
  if (typeof value !== 'string' || !value || value.includes('\\') || value.includes('\0')) throw new Error('Der Dateipfad ist ungültig.')
  if (value.startsWith('/') || /^[a-zA-Z]:/.test(value)) throw new Error('Der Dateipfad muss relativ sein: ' + value)
  const segments = value.split('/')
  if (segments.some(part => !part || part === '.' || part === '..')) throw new Error('Der Dateipfad enthält ein ungültiges Segment: ' + value)
  return segments.join('/')
}

function isText(bytes: Buffer) {
  const text = bytes.toString('utf8')
  return !text.includes('\0') && Buffer.from(text, 'utf8').equals(bytes)
}

export function storedFile(input: AssetFileInput): StoredAssetFile {
  const filePath = normalizeAssetPath(input.path)
  const extension = extensionOf(filePath)
  if (!allowedExtensions.has(extension)) throw new Error('Nicht erlaubter Dateityp: ' + filePath)
  const bytes = Buffer.from(input.bytes)
  if (!bytes.length) throw new Error('Leere Datei: ' + filePath)
  if (bytes.length > contractAssetLimits.maxFileBytes) throw new Error('Die Datei ist grösser als 8 MB: ' + filePath)
  const text = isText(bytes)
  return {
    path: filePath,
    sha256: sha256(bytes),
    size: bytes.length,
    encoding: text ? 'utf8' : 'base64',
    content: text ? bytes.toString('utf8') : bytes.toString('base64'),
    mime: mimeOf(filePath),
  }
}

function stripRoot(files: AssetFileInput[]) {
  const definitions = files.filter(file => file.path === 'component.json' || file.path.endsWith('/component.json'))
  if (definitions.length !== 1) {
    if (definitions.length > 1) throw new Error('Mehrere component.json gefunden. Bitte nur einen Komponentenordner hochladen.')
    return files
  }
  const pathName = normalizeAssetPath(definitions[0].path)
  const root = path.posix.dirname(pathName)
  if (root === '.') return files
  const prefix = root + '/'
  return files.map(file => {
    const name = normalizeAssetPath(file.path)
    if (!name.startsWith(prefix)) throw new Error('Datei liegt ausserhalb des Komponentenordners: ' + file.path)
    return {...file, path: name.slice(prefix.length)}
  })
}

export function validateAssetInputs(inputs: AssetFileInput[]) {
  if (!inputs.length) throw new Error('Bitte mindestens eine Datei auswählen.')
  if (inputs.length > contractAssetLimits.maxFiles) throw new Error('Höchstens ' + contractAssetLimits.maxFiles + ' Dateien pro Upload.')
  const normalized = stripRoot(inputs).map(file => ({...file, path: normalizeAssetPath(file.path)}))
  const seen = new Set<string>()
  for (const file of normalized) {
    if (seen.has(file.path)) throw new Error('Doppelter Dateipfad: ' + file.path)
    seen.add(file.path)
    const extension = extensionOf(file.path)
    if (!allowedExtensions.has(extension)) throw new Error('Nicht erlaubter Dateityp: ' + file.path)
    if (!file.bytes.length) throw new Error('Leere Datei: ' + file.path)
    if (file.bytes.length > contractAssetLimits.maxFileBytes) throw new Error('Die Datei ist grösser als 8 MB: ' + file.path)
  }
  const total = normalized.reduce((sum, file) => sum + file.bytes.length, 0)
  if (total > contractAssetLimits.maxUploadBytes) throw new Error('Der Upload ist grösser als 16 MB.')
  return normalized
}

export function buildAssetSet(inputs: AssetFileInput[], {baseFiles = [], mode = 'merge'}: {baseFiles?: StoredAssetFile[]; mode?: 'merge' | 'replace'} = {}): AssetSetDraft {
  const normalized = validateAssetInputs(inputs)
  const uploaded = normalized.map(storedFile)
  const byPath = new Map<string, StoredAssetFile>()
  if (mode === 'merge') for (const file of baseFiles) byPath.set(file.path, file)
  for (const file of uploaded) byPath.set(file.path, file)
  const files = [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path))
  if (!files.length) throw new Error('Der Dateisatz enthält keine Dateien.')
  const {sources, status, warnings} = parseComponentStructure(files)
  return {
    revision: assetRevision(files),
    files,
    sources,
    status,
    fileCount: files.length,
    totalBytes: files.reduce((sum, file) => sum + file.size, 0),
    warnings,
  }
}

export function assetRevision(files: StoredAssetFile[]) {
  const manifest = files
    .map(file => [file.path, file.sha256, String(file.size)])
    .sort(([a], [b]) => a.localeCompare(b))
  return sha256(JSON.stringify(manifest))
}

function resolveReference(reference: unknown, files: Map<string, StoredAssetFile>) {
  if (typeof reference !== 'string' || !reference.trim()) return undefined
  const value = reference.trim().replaceAll('\\', '/')
  if (value.startsWith('/') || value.includes('\0') || /^[a-zA-Z]:/.test(value)) return undefined
  const candidates = [path.posix.normalize(value)]
  const stripped = candidates[0].replace(/^(\.\.\/)+/, '')
  if (stripped && stripped !== candidates[0]) candidates.push(stripped)
  const base = path.posix.basename(candidates[0])
  if (base) candidates.push(base)
  return candidates.find(candidate => files.has(candidate))
}

export function parseComponentStructure(files: StoredAssetFile[]) {
  const map = new Map(files.map(file => [file.path, file]))
  const definitionFile = files.find(file => file.path === 'component.json')
  if (!definitionFile) return {sources: {}, status: 'unstructured' as const, warnings: ['Keine component.json im Dateisatz; Anzeige als Dateiliste.']}
  let definition: any
  try { definition = JSON.parse(definitionFile.content) }
  catch { return {sources: {}, status: 'unstructured' as const, warnings: ['component.json ist kein gültiges JSON; Anzeige als Dateiliste.']} }
  const sources: Record<string, string> = {}
  const warnings: string[] = []
  const add = (key: string, reference: unknown) => {
    const resolved = resolveReference(reference, map)
    if (resolved) sources[key] = resolved
    else if (typeof reference === 'string' && reference.trim()) warnings.push(titleOf(key) + ': ' + reference + ' fehlt im Dateisatz.')
  }
  const domains = definition?.domains ?? {}
  const accessibility = domains.accessibility
  add('interface', domains.interface)
  add('tokens', domains.visual?.tokens)
  add('css', domains.visual?.css)
  add('behavior', domains.behavior)
  add('accessibility', typeof accessibility === 'string' ? accessibility : accessibility?.html)
  add('accessibilityRules', typeof accessibility === 'object' ? accessibility?.rules : undefined)
  add('ux', definition?.ux)
  add('stories', definition?.stories)
  return {
    sources,
    status: (definition?.status === 'complete' ? 'complete' : 'draft') as AssetStatus,
    warnings,
  }
}

function titleOf(key: string) {
  return ({
    interface: 'Schnittstelle', tokens: 'Design-Tokens', css: 'Darstellung/CSS',
    behavior: 'Verhalten', accessibility: 'Accessibility', accessibilityRules: 'Accessibility-Regeln',
    ux: 'UX-Eignung', stories: 'Stories',
  } as Record<string,string>)[key] ?? key
}

function styleKind(pathName: string): 'stylesheet' | 'font' | 'image' | undefined {
  const extension = extensionOf(pathName)
  if (extension === 'css') return 'stylesheet'
  if (['woff', 'woff2', 'ttf', 'otf'].includes(extension)) return 'font'
  if (['svg', 'png', 'jpg', 'jpeg', 'webp', 'avif', 'gif'].includes(extension)) return 'image'
  return undefined
}

export function pageAssetContract(set: {revision: string; files: StoredAssetFile[]; sources?: Record<string,string> | null; status: AssetStatus | string}, component: string): PageAssetContract {
  const files = Object.fromEntries(set.files
    .filter(file => file.encoding === 'utf8')
    .map(file => [file.path, {path: file.path, sha256: file.sha256, content: file.content}]))
  const artifacts = Object.fromEntries(set.files.map(file => [file.path, file.sha256]))
  const styleAssets = set.files.flatMap(file => {
    const kind = styleKind(file.path)
    return kind ? [{path: file.path, sha256: file.sha256, kind}] : []
  })
  return {
    library: 'page',
    component,
    revision: set.revision,
    origin: 'page-assets',
    status: (set.status as AssetStatus) ?? 'unstructured',
    sources: set.sources ?? {},
    files,
    artifacts,
    styleAssets,
  }
}
