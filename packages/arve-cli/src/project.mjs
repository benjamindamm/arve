import { parse } from 'acorn'
import { z } from 'zod'
import { basename, dirname, join } from 'node:path'
import { readFileSync } from 'node:fs'
import { ensure, Fault } from './options.mjs'
import { here, jsonFile, locate, overlaps, plain, projectPath } from './paths.mjs'
import { readBrand } from '../../../storybook/scripts/branding.mjs'

const text = z
  .string()
  .trim()
  .min(1)
  .max(256)
  .regex(/^[^\u0000-\u001f\u007f]+$/)
const key = z.string().regex(/^[a-z][a-z0-9-]{0,63}$/)
const identifier = key.refine((s) => !Object.hasOwn(Object.prototype, s))
const storyId = z.string().regex(/^[\p{L}0-9_-]+$/u)
const prop = z.union([text.regex(/^[a-zA-Z0-9 _-]+$/), z.int(), z.boolean()])
export const librarySchema = z.strictObject({
  index: text.optional(),
  version: text.max(100),
  bindings: text.optional(),
  controls: z
    .record(
      storyId,
      z.record(
        z
          .string()
          .regex(/^[a-zA-Z][\w-]*$/)
          .refine((k) => !Object.hasOwn(Object.prototype, k)),
        z.array(prop).min(1),
      ),
    )
    .optional(),
})
const storyFields = {
  id: identifier,
  start: z
    .string()
    .regex(/^[\p{L}\p{N}_-]+--[\p{L}\p{N}_-]+$/u)
    .optional(),
}
const storybook = z.union([
  z.strictObject({ ...storyFields, url: text }),
  z.strictObject({ ...storyFields, dir: text }),
])
const shared = { id: identifier, title: text.max(100) }
const source = { ...shared, content: text, studio: z.enum(['off', 'files', 'git']).optional() }
export const projectSchema = z.strictObject({
  schemaVersion: z.literal(1),
  project: identifier,
  basePath: z
    .string()
    .regex(/^\/(?:[a-zA-Z0-9_-][a-zA-Z0-9._-]*\/)*$/)
    .optional(),
  brandFile: text.optional(),
  outDir: text.optional(),
  systems: z
    .array(
      z.union([
        z.strictObject({ ...shared, storybook, studio: z.literal('off').optional() }),
        z.strictObject(source),
        z.strictObject({ ...source, storybook, library: librarySchema.optional() }),
      ]),
    )
    .min(1),
})

// Read syntax, never evaluate TypeScript, load a plugin or run project code.
export function literals(input, file = 'arve.config.ts') {
  const message = (n) =>
    file + ' · Zeile ' + (n?.loc?.start.line ?? 1) + '. Nur export default mit statischen Werten verwenden.'
  function read(n, depth = 0) {
    const child = (node) => read(node, depth + 1)
    ensure(n && depth < 40, message(n))
    if (
      n.type === 'Literal' &&
      (n.value === null || ['string', 'boolean'].includes(typeof n.value) || Number.isFinite(n.value))
    )
      return n.value
    if (
      n.type === 'UnaryExpression' &&
      n.operator === '-' &&
      n.argument.type === 'Literal' &&
      Number.isFinite(n.argument.value)
    )
      return -n.argument.value
    if (n.type === 'ArrayExpression') return n.elements.map(child)
    ensure(n.type === 'ObjectExpression', message(n))
    const obj = {}
    for (const p of n.properties) {
      ensure(
        p.type === 'Property' && !p.computed && !p.method && !p.shorthand && p.kind === 'init',
        message(p),
      )
      const name = p.key.type === 'Identifier' ? p.key.name : p.key.value
      ensure(
        typeof name === 'string' && !Object.hasOwn(Object.prototype, name) && !Object.hasOwn(obj, name),
        message(p),
      )
      obj[name] = child(p.value)
    }
    return obj
  }
  let program
  try {
    program = parse(input, { sourceType: 'module', ecmaVersion: 2023, locations: true })
  } catch (e) {
    throw new Fault(file + ' · Ungültige Syntax in Zeile ' + (e.loc?.line ?? 1) + '.')
  }
  const [exp, ...rest] = program.body
  ensure(exp?.type === 'ExportDefaultDeclaration' && !rest.length, message(rest[0] ?? exp))
  return read(exp.declaration)
}

// Extend only the systems array. Preserve existing comments, quoting and paths.
export function appendSystem(source, system) {
  const ast = parse(source, { sourceType: 'module', ecmaVersion: 2023 })
  const items = ast.body[0].declaration.properties.find(
    (p) => (p.key.name ?? p.key.value) === 'systems',
  ).value
  const end = items.elements.at(-1).end
  const value = JSON.stringify(system, null, 2).replaceAll('\n', '\n    ')
  return source.slice(0, end) + ',\n    ' + value + source.slice(end)
}

export function validate(schema, data, label) {
  const result = schema.safeParse(data)
  if (result.success) return result.data
  let issue = result.error.issues[0]
  let path = issue.path
  if (issue.code === 'invalid_union') {
    const errors = issue.errors.slice().sort((a, b) => a.length - b.length)[0]
    issue = errors[0] ?? issue
    path = [...path, ...(issue.path === path ? [] : issue.path)]
  }
  const field = issue.code === 'unrecognized_keys' ? issue.keys[0] : ''
  if (field && /^[a-zA-Z][a-zA-Z0-9-_]{0,40}$/.test(field)) path = [...path, field]
  const tip = path.includes('controls')
    ? ' Erlaubt sind ganze Zahlen, true, false und Texte mit A–Z, a–z, Ziffern, Leerzeichen, _ und -.'
    : ''
  throw new Fault(
    label +
      ' · ' +
      (path.join('.') || 'Konfiguration') +
      ' prüfen. Unbekannte Felder und unpassende Werte sind nicht zulässig.' +
      tip,
  )
}

export function address(value, label) {
  let url
  try {
    url = new URL(value)
  } catch {}
  ensure(
    url &&
      /^https?:\/\/[^/]/i.test(value) &&
      !url.username &&
      !url.password &&
      !/[?#\\\s]/.test(value) &&
      (url.protocol === 'https:' ||
        (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))),
    label + ' benötigt eine HTTPS-Adresse oder einen lokalen HTTP-Server ohne Zugangsdaten.',
  )
  return url.href.replace(/\/$/, '')
}

export function checkIndex(index, start, label) {
  const items = Object.entries(index.entries ?? {}).filter(([, s]) => ['docs', 'story'].includes(s?.type))
  ensure(
    !Array.isArray(index.entries) &&
      items.length &&
      items.every(
        ([id, s]) =>
          /^[\p{L}\p{N}_-]+$/u.test(id) &&
          s.id === id &&
          typeof s.title === 'string' &&
          s.title.replaceAll('/', '').trim() &&
          (s.type === 'docs' || (typeof s.name === 'string' && s.name.trim())),
      ),
    label + ' · Kein nutzbarer Storybook-Index.',
  )
  if (start)
    ensure(
      index.entries[start]?.type === 'docs' && index.entries[start].id === start,
      label + ' · start muss einen vorhandenen Docs-Eintrag bezeichnen.',
    )
}

export function checkDirectory(dir, start, label) {
  for (const file of ['index.html', 'iframe.html']) {
    const info = here(plain(join(dir, file)))
    ensure(
      info?.isFile() && info.nlink === 1,
      label + ' · Ein gebautes Storybook mit index.html und iframe.html angeben.',
    )
  }
  const index = plain(join(dir, 'index.json'))
  ensure(here(index)?.nlink === 1, label + ' · Ein gebautes Storybook mit index.json angeben.')
  checkIndex(jsonFile(index, label + '/index.json', 32 * 1024 * 1024), start, label)
}

export function configModel(
  raw,
  { file, root, base = dirname(file) },
  { allowNew = false, strictStart = false, release = false, preview = false } = {},
) {
  const label = basename(file)
  const data = validate(projectSchema, raw, label)
  const path = (value, field) => projectPath(root, base, value, label + ' · ' + field)
  const out = path(data.outDir ?? 'dist/arve', 'outDir')
  const inputs = [
    [file, label],
    [join(root, 'package.json'), 'package.json'],
  ]
  const confined = (target, field) => {
    ensure(!overlaps(target, out), field + ' überschneidet sich mit outDir.')
    return target
  }
  const add = (target, field) => {
    const conflict = inputs.find(([p]) => overlaps(p, target))
    ensure(!conflict, field + ' überschneidet sich mit ' + conflict?.[1] + '.')
    inputs.push([confined(target, field), field])
    return target
  }
  const brandFile = data.brandFile ? add(path(data.brandFile, 'brandFile'), 'brandFile') : undefined
  let brand
  if (brandFile) {
    const descriptor = jsonFile(brandFile, 'brandFile')
    for (const k of ['logo', 'favicon']) {
      if (descriptor[k] != null) {
        const asset = projectPath(root, dirname(brandFile), descriptor[k], 'brandFile.' + k)
        if (!inputs.some(([p, key]) => p === asset && key.startsWith('brandFile.')))
          add(asset, 'brandFile.' + k)
      }
    }
    try {
      brand = readBrand(brandFile)
    } catch {
      throw new Fault('brandFile · Namen, Logo und Favicon prüfen.')
    }
  }
  const ids = new Set(),
    refs = new Set()
  const insert = (map, id, field) => {
    ensure(!map.has(id), field + ' · Kennung ' + id + ' ist doppelt belegt.')
    map.add(id)
  }
  const systems = data.systems.map((item, i) => {
    const { id, title, storybook: sb } = item
    const field = 'systems.' + i
    insert(ids, id, field)
    const system = { id, title, studio: item.studio ?? 'off' }
    if (item.content) {
      insert(refs, id, field + '.content')
      const folder = add(path(item.content, field + '.content'), field + '.content')
      ensure(release || allowNew || here(folder)?.isDirectory(), field + '.content · Handbuchordner fehlt.')
      system.content = folder
    }
    if (sb) {
      insert(refs, sb.id, field + '.storybook.id')
      system.storybook = { ...sb }
      const config = system.storybook
      let index
      if (sb.url) config.url = address(sb.url, field + '.storybook.url')
      if (sb.dir) {
        config.dir = add(path(sb.dir, field + '.storybook.dir'), field + '.storybook.dir')
        index = join(config.dir, 'index.json')
        // During dev one missing native build must not prevent its neighbours
        // from starting. Its file server checks the directory before serving.
        if (!release && !preview)
          checkDirectory(config.dir, strictStart ? sb.start : null, field + '.storybook.dir')
      }
      if (item.library) {
        const lib = item.library
        const local = lib.index ? path(lib.index, field + '.library.index') : index
        ensure(local, field + '.library.index fehlt.')
        if (local !== index) add(local, field + '.library.index')
        const bindings = lib.bindings
          ? add(path(lib.bindings, field + '.library.bindings'), field + '.library.bindings')
          : undefined
        if (!release)
          checkIndex(
            jsonFile(local, field + '.library.index', 32 * 1024 * 1024),
            strictStart ? sb.start : null,
            field + '.library',
          )
        system.library = { ...lib, ref: id, index: local, bindings }
      }
    }
    return system
  })
  for (const [p, k] of inputs) confined(p, k)
  return {
    file,
    root,
    base,
    raw: data,
    project: data.project,
    basePath: data.basePath ?? '/',
    out,
    systems,
    brand,
    inputs,
  }
}
export function readConfig(loc, options) {
  try {
    const size = here(loc.file)?.size
    ensure(size && size < 2 * 1024 * 1024, basename(loc.file) + ' fehlt, ist leer oder zu gross.')
    return configModel(literals(readFileSync(loc.file, 'utf8'), basename(loc.file)), loc, options)
  } catch (e) {
    if (e instanceof Fault) throw e
    throw new Fault('Konfiguration und Leserechte prüfen.')
  }
}
export const project = (file, options) => readConfig(locate(file), options)
