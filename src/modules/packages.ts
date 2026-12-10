import {createHash} from 'node:crypto'

export class PackageFormatError extends Error {}

export const maxManifestBytes = 256 * 1024
export const maxPropsBytes = 32 * 1024
export const maxSchemaBytes = 16 * 1024
export const maxEntries = 100
export const maxNestingDepth = 3

const exactVersion = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/
const entryId = /^[a-z0-9][a-z0-9-]{0,79}$/

function validPackageId(value: unknown): value is string {
  if (typeof value !== 'string' || value.length < 3 || value.length > 120) return false
  const labels = value.split('.')
  if (labels.length < 2) return false
  return labels.every(label => /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label))
}

function fail(path: string, message: string): never {
  throw new PackageFormatError(`${path}: ${message}`)
}

export type PropsSchema =
  | {type: 'string'; maxLength: number}
  | {type: 'number'; min?: number; max?: number}
  | {type: 'boolean'}
  | {type: 'enum'; values: string[]}
  | {type: 'object'; properties: Record<string, PropsSchema>; required?: string[]}
  | {type: 'array'; items: PropsSchema}

function checkSchema(value: unknown, path: string, depth: number): PropsSchema {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(path, 'Schema object required.')
  const schema = value as Record<string, unknown>
  const keys = Object.keys(schema)
  if (!['string', 'number', 'boolean', 'enum', 'object', 'array'].includes(String(schema.type))) fail(path, 'Unsupported props type.')
  if (depth > maxNestingDepth) fail(path, `Nesting depth above ${maxNestingDepth} is not supported.`)
  switch (schema.type) {
    case 'string': {
      const maxLength = schema.maxLength
      if (typeof maxLength !== 'number' || !Number.isInteger(maxLength) || maxLength < 1 || maxLength > 5000) fail(path, 'String requires maxLength 1..5000.')
      if (keys.some(key => !['type', 'maxLength'].includes(key))) fail(path, 'Unknown string property.')
      return {type: 'string', maxLength}
    }
    case 'number': {
      const min = schema.min, max = schema.max
      for (const bound of [min, max]) if (bound != null && (typeof bound !== 'number' || !Number.isFinite(bound) || Math.abs(bound) > 1_000_000_000)) fail(path, 'Number bounds must be finite and within ±1e9.')
      if (min != null && max != null && (min as number) > (max as number)) fail(path, 'min must not exceed max.')
      if (keys.some(key => !['type', 'min', 'max'].includes(key))) fail(path, 'Unknown number property.')
      return {type: 'number', ...(min != null ? {min: min as number} : {}), ...(max != null ? {max: max as number} : {})}
    }
    case 'boolean':
      if (keys.some(key => key !== 'type')) fail(path, 'Unknown boolean property.')
      return {type: 'boolean'}
    case 'enum': {
      const values = schema.values
      if (!Array.isArray(values) || values.length < 1 || values.length > 100 || values.some(value => typeof value !== 'string' || !value || value.length > 200)) fail(path, 'Enum requires 1..100 non-empty values up to 200 characters.')
      if (keys.some(key => !['type', 'values'].includes(key))) fail(path, 'Unknown enum property.')
      return {type: 'enum', values: values as string[]}
    }
    case 'object': {
      const properties = schema.properties
      if (!properties || typeof properties !== 'object' || Array.isArray(properties)) fail(path, 'Object requires properties.')
      const names = Object.keys(properties)
      if (names.length > 20) fail(path, 'Object supports at most 20 fields.')
      const required = schema.required
      if (required != null && (!Array.isArray(required) || required.some(name => !names.includes(name)))) fail(path, 'required must reference declared properties.')
      if (keys.some(key => !['type', 'properties', 'required'].includes(key))) fail(path, 'Unknown object property.')
      const checked: Record<string, PropsSchema> = {}
      for (const name of names) checked[name] = checkSchema((properties as Record<string, unknown>)[name], `${path}.properties.${name}`, depth + 1)
      return {type: 'object', properties: checked, ...(required != null ? {required: required as string[]} : {})}
    }
    case 'array': {
      if (keys.some(key => !['type', 'items'].includes(key))) fail(path, 'Unknown array property.')
      return {type: 'array', items: checkSchema(schema.items, `${path}.items`, depth + 1)}
    }
    default:
      return fail(path, 'Unsupported props type.')
  }
}

export function validatePropsSchema(value: unknown): PropsSchema {
  const schema = checkSchema(value, 'propsSchema', 1)
  const bytes = Buffer.byteLength(JSON.stringify(schema))
  if (bytes > maxSchemaBytes) fail('propsSchema', `Schema exceeds ${maxSchemaBytes} bytes.`)
  return schema
}

function checkValue(schema: PropsSchema, value: unknown, path: string): void {
  switch (schema.type) {
    case 'string':
      if (typeof value !== 'string' || value.length > schema.maxLength) fail(path, `String up to ${schema.maxLength} characters required.`)
      return
    case 'number':
      if (typeof value !== 'number' || !Number.isFinite(value)) fail(path, 'Finite number required.')
      if (schema.min != null && value < schema.min) fail(path, `Number below minimum ${schema.min}.`)
      if (schema.max != null && value > schema.max) fail(path, `Number above maximum ${schema.max}.`)
      return
    case 'boolean':
      if (typeof value !== 'boolean') fail(path, 'Boolean required.')
      return
    case 'enum':
      if (typeof value !== 'string' || !schema.values.includes(value)) fail(path, 'Value must match an enum option.')
      return
    case 'object': {
      if (!value || typeof value !== 'object' || Array.isArray(value)) fail(path, 'Object required.')
      const record = value as Record<string, unknown>
      for (const name of Object.keys(record)) if (!(name in schema.properties)) fail(`${path}.${name}`, 'Unknown property.')
      for (const name of schema.required ?? []) if (!(name in record)) fail(`${path}.${name}`, 'Required property missing.')
      for (const [name, child] of Object.entries(schema.properties)) if (name in record) checkValue(child, record[name], `${path}.${name}`)
      return
    }
    case 'array':
      if (!Array.isArray(value) || value.length > 100) fail(path, 'Array up to 100 items required.')
      value.forEach((item, index) => checkValue(schema.items, item, `${path}.${index}`))
      return
  }
}

export function validateProps(schema: PropsSchema, props: unknown): void {
  checkValue(schema, props, 'props')
  if (Buffer.byteLength(JSON.stringify(props)) > maxPropsBytes) fail('props', `Serialized props exceed ${maxPropsBytes} bytes.`)
}

export type ManifestEntry = {id: string; title: string; description?: string; propsSchemaVersion: number; propsSchema: PropsSchema; renderUrl: string}
/** Optional static artifact of a package. `image` is a build context, `directory` is a ready web root. */
export type StaticArtifact = {image?: string; directory?: string; root: string}
export type PackageManifest = {
  formatVersion: 1
  id: string
  version: string
  arveApi: {moduleApiVersion: number}
  framework: {name: string; version: string}
  library?: {name: string; version: string}
  static?: StaticArtifact
  entries: ManifestEntry[]
}

function relativeBuildPath(value: string) {
  if (!value || value.startsWith('/') || value.includes('\\') || value.includes('\0')) return false
  return value.split('/').every(part => part !== '' && part !== '.' && part !== '..')
}

function containerPath(value: string) {
  if (!value.startsWith('/') || value.includes('\\') || value.includes('\0')) return false
  return value.split('/').every(part => part !== '.' && part !== '..')
}

function validateStatic(value: unknown): StaticArtifact {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('static', 'Object required.')
  const artifact = value as Record<string, unknown>
  for (const key of Object.keys(artifact)) if (!['image', 'directory', 'root'].includes(key)) fail(`static.${key}`, 'Unknown property.')
  const hasImage = artifact.image != null
  const hasDirectory = artifact.directory != null
  if (hasImage === hasDirectory) fail('static', 'Exactly one of image or directory required.')
  if (hasImage && (typeof artifact.image !== 'string' || !relativeBuildPath(artifact.image))) fail('static.image', 'Relative build context required.')
  if (hasDirectory && (typeof artifact.directory !== 'string' || !relativeBuildPath(artifact.directory))) fail('static.directory', 'Relative web root required.')
  const root = artifact.root ?? '/usr/share/nginx/html'
  if (typeof root !== 'string' || !containerPath(root)) fail('static.root', 'Absolute container path required.')
  return {
    ...(hasImage ? {image: artifact.image as string} : {}),
    ...(hasDirectory ? {directory: artifact.directory as string} : {}),
    root,
  }
}

export function validateManifest(value: unknown): PackageManifest {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('$', 'Manifest object required.')
  const manifest = value as Record<string, unknown>
  const allowed = ['formatVersion', 'id', 'version', 'arveApi', 'framework', 'library', 'static', 'entries']
  for (const key of Object.keys(manifest)) if (!allowed.includes(key)) fail(key, 'Unknown manifest property.')
  if (manifest.formatVersion !== 1) fail('formatVersion', 'Exactly formatVersion 1 required.')
  if (!validPackageId(manifest.id)) fail('id', 'Stable reverse-domain package id required (labels, no adjacent dots).')
  if (typeof manifest.version !== 'string' || !exactVersion.test(manifest.version)) fail('version', 'Exact package version required; ranges and latest are rejected.')
  const arveApi = manifest.arveApi as Record<string, unknown> | undefined
  if (!arveApi || typeof arveApi.moduleApiVersion !== 'number' || !Number.isInteger(arveApi.moduleApiVersion) || arveApi.moduleApiVersion < 1) fail('arveApi.moduleApiVersion', 'Positive integer module API version required.')
  const framework = manifest.framework as Record<string, unknown> | undefined
  if (!framework || typeof framework.name !== 'string' || !framework.name || typeof framework.version !== 'string' || !framework.version) fail('framework', 'framework name and version required.')
  if (manifest.library != null) {
    const library = manifest.library as Record<string, unknown>
    if (typeof library.name !== 'string' || !library.name || typeof library.version !== 'string' || !library.version) fail('library', 'library name and version required when present.')
  }
  const staticArtifact = manifest.static != null ? validateStatic(manifest.static) : undefined
  if (!Array.isArray(manifest.entries) || manifest.entries.length < 1 || manifest.entries.length > maxEntries) fail('entries', `1..${maxEntries} entries required.`)
  const ids = new Set<string>()
  const entries = manifest.entries.map((raw, index) => {
    const path = `entries.${index}`
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail(path, 'Entry object required.')
    const entry = raw as Record<string, unknown>
    const entryKeys = ['id', 'title', 'description', 'propsSchemaVersion', 'propsSchema', 'renderUrl']
    for (const key of Object.keys(entry)) if (!entryKeys.includes(key)) fail(`${path}.${key}`, 'Unknown entry property.')
    if (typeof entry.id !== 'string' || !entryId.test(entry.id)) fail(`${path}.id`, 'Stable entry id required.')
    if (ids.has(entry.id)) fail(`${path}.id`, 'Duplicate entry id.')
    ids.add(entry.id)
    if (typeof entry.title !== 'string' || !entry.title.trim() || entry.title.length > 200) fail(`${path}.title`, 'Title 1..200 characters required.')
    if (entry.description != null && (typeof entry.description !== 'string' || entry.description.length > 500)) fail(`${path}.description`, 'Description up to 500 characters.')
    if (typeof entry.propsSchemaVersion !== 'number' || !Number.isInteger(entry.propsSchemaVersion) || entry.propsSchemaVersion < 1) fail(`${path}.propsSchemaVersion`, 'Positive integer schema version required.')
    const propsSchema = validatePropsSchema(entry.propsSchema)
    if (typeof entry.renderUrl !== 'string') fail(`${path}.renderUrl`, 'renderUrl required.')
    let url: URL
    try { url = new URL(entry.renderUrl) } catch { return fail(`${path}.renderUrl`, 'Invalid URL.') }
    const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'
    if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) fail(`${path}.renderUrl`, 'HTTPS required (localhost only for development).')
    if (url.username || url.password) fail(`${path}.renderUrl`, 'Credentials in render URLs are rejected.')
    if (typeof manifest.version === 'string' && !url.pathname.split('/').includes(manifest.version)) fail(`${path}.renderUrl`, 'Exact package version must appear as its own path segment.')
    return {id: entry.id, title: entry.title.trim(), ...(entry.description != null ? {description: entry.description as string} : {}), propsSchemaVersion: entry.propsSchemaVersion, propsSchema, renderUrl: entry.renderUrl}
  })
  return {
    formatVersion: 1,
    id: manifest.id as string,
    version: manifest.version as string,
    arveApi: {moduleApiVersion: arveApi.moduleApiVersion as number},
    framework: {name: framework.name as string, version: framework.version as string},
    ...(manifest.library != null ? {library: {name: (manifest.library as any).name, version: (manifest.library as any).version}} : {}),
    ...(staticArtifact ? {static: staticArtifact} : {}),
    entries,
  }
}

export function manifestHash(bytes: string | Uint8Array) {
  return createHash('sha256').update(bytes).digest('hex')
}

export {extensionProtocol, extensionProtocolVersion, heightBounds, frameMessage, initMessage, type FrameMessage} from './extension-protocol'
