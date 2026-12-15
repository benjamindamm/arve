import { parseDocument, isMap, stringify } from 'yaml'
import { frontmatter, marker } from '../../scripts/content.mjs'
import { check, digest, hash, revision } from './files.mjs'
import { picturePath, pictures } from '../../scripts/media.mjs'

const labels = {
  title: 'Titel',
  summary: 'Kurzbeschreibung',
  order: 'Reihenfolge',
  path: 'Adresse',
  parent: 'Übergeordnete Seite',
  type: 'Seitentyp',
  chapterRole: 'Kapitelrolle',
  searchMetadata: 'Suchbegriffe',
  catalogue: 'Katalog',
  alternativeTitle: 'Beispieltitel',
  alternativeText: 'Alternativtext',
  description: 'Beschreibung',
  label: 'Beschriftung',
  props: 'Eigenschaften',
  editorial: 'Redaktionsstatus',
  sources: 'Quellen',
  skill: 'Autoren-Skill',
  presentation: 'Darstellung',
  skillSource: 'Herkunft des Skills',
  aliases: 'Weiterleitungen',
  nextSteps: 'Weiterführende Aufgaben',
  guidance: 'Leitfäden',
  categories: 'Kategorien',
  packageVersion: 'Paketversion',
  intro: 'Einleitung',
  size: 'Grösse',
}
const title = (raw) => raw?.match(/^##\s+(.+)/m)?.[1]?.trim()
const equality = (a, b) => (Buffer.isBuffer(a) && Buffer.isBuffer(b) ? a.equals(b) : a === b)
const fingerprint = (a) => (Buffer.isBuffer(a) ? hash(a) : a)
const companion = (file) => file.replace(/\.md$/, '.yaml')
const union = (...values) => [...new Set(values.flat())]
// Image paragraphs at the end of an editable section have their own decisions.
// Keep all whitespace around the existing text, including the last line ending.
function mediaTail(raw) {
  const images = []
  const tail = raw.match(/\s*$/)[0]
  let value = raw.slice(0, raw.length - tail.length)
  const regex = /(?:\r?\n){2}!\[[^\]\n]*\]\([^\s()]+(?: "[^"\n]*")?\)$/
  for (let hit; (hit = value.match(regex));) {
    images.unshift(hit[0])
    value = value.slice(0, hit.index)
  }
  return { body: value + tail, images }
}
function combineText(parts, pick, info) {
  if (!parts.every(Boolean) || !parts.some((v) => v.includes('!['))) return pick(info, ...parts)
  const fields = parts.map(mediaTail)
  const count = Math.max(...fields.map((f) => f.images.length))
  if (!count) return pick(info, ...parts)
  const body = pick(info, ...fields.map((f) => f.body))
  const tail = body.match(/\s*$/)[0]
  let result = body.slice(0, body.length - tail.length)
  for (let i = 0; i < count; i++) {
    const image = pick(
      { ...info, kind: 'placement', field: info.field + '.image.' + i, label: 'Bild · ' + info.label },
      ...fields.map((f) => f.images[i]),
    )
    if (image) result += image
  }
  return result + tail
}

export function splitPage(bytes) {
  const raw = bytes.toString()
  const header = frontmatter.exec(raw)
  check(header, 'YAML-Kopf fehlt.')
  const body = raw.slice(header[0].length)
  const starts = [...body.matchAll(marker)]
  const parts = new Map([['intro', body.slice(0, starts[0]?.index)]])
  for (const [i, item] of starts.entries()) {
    check(!parts.has(item[2]), 'Mehrdeutiger Abschnitt ' + item[2])
    parts.set(item[2], body.slice(item.index, starts[i + 1]?.index))
  }
  const open = raw.startsWith('---\r\n') ? '---\r\n' : '---\n'
  const end = header[0].lastIndexOf('---')
  return { open, meta: header[0].slice(open.length, end), close: header[0].slice(end), parts }
}
export function joinPage({ open, meta, close, parts }) {
  return Buffer.from(open + meta + close + [...parts.values()].join(''))
}
function mapping(raw, doc = parseDocument(raw)) {
  if (doc.errors.length || !isMap(doc.contents) || doc.contents.flow) return
  const pairs = doc.contents.items
  if (pairs.some(({ key }) => !key?.range || typeof key.value !== 'string' || key.value.includes('\n')))
    return
  const parts = new Map()
  const first = pairs[0]?.key.range[0] ?? raw.length
  if (first) parts.set('', raw.slice(0, first))
  for (const [i, p] of pairs.entries()) {
    parts.set(p.key.value, raw.slice(p.key.range[0], pairs[i + 1]?.key.range[0]))
  }
  return parts
}

// Keep every byte outside the status mapping (including comments and CRLF).
export function setEditorial(bytes, editorial) {
  const page = splitPage(bytes)
  const doc = parseDocument(page.meta)
  check(mapping(page.meta, doc), 'Bitte den YAML-Kopf als Feldliste angeben.')
  const current = doc.contents.items.find((pair) => pair.key.value === 'editorial')
  const start = current?.key.range[0] ?? page.meta.length
  const end = current?.value?.range[2] ?? page.meta.length
  const value = editorial ? stringify({ editorial }).replaceAll('\n', page.open.slice(3)) : ''
  page.meta = page.meta.slice(0, start) + value + page.meta.slice(end)
  return joinPage(page)
}
export function changeText(bytes, name, next) {
  const page = splitPage(bytes)
  const part = page.parts.get(name)
  check(part !== undefined, 'Dieser Abschnitt ist nicht mehr verfügbar.', 409)
  const prefix = part.match(/^(?:<!-- (?:section|text): [\w-]+ -->)?\s*/)[0]
  check(
    !part.startsWith('<!-- block:') && !/<!--\s*(block|section|text)\b/.test(next),
    'Diesen Block bitte extern bearbeiten.',
  )
  const suffix = part.slice(prefix.length).match(/\s*$/)[0]
  const value = next.trim().replace(/\r?\n/g, page.open.slice(3))
  check(value, 'Dieser Abschnitt darf nicht leer sein.')
  page.parts.set(name, prefix + value + suffix)
  return joinPage(page)
}
export function appendStory(files, page, section, story) {
  const bytes = files.get(page.file)
  const doc = splitPage(bytes)
  check(!doc.parts.has(section), 'Diese Beispielkennung wird bereits verwendet.')
  const newline = doc.open.slice(3)
  const name = companion(page.file)
  const previous = files.get(name)?.toString() ?? ''
  check(!previous || mapping(previous), 'Bitte bestehende Beispieldaten extern prüfen.')
  const end = (value) => (value && !value.endsWith('\n') ? newline : '')
  const marker = '<!-- block: ' + section + ' -->' + newline
  const body = bytes.toString()
  files.set(page.file, Buffer.from(body + end(body) + marker))
  files.set(
    name,
    Buffer.from(previous + end(previous) + stringify({ [section]: story }).replaceAll('\n', newline)),
  )
}

// Values are raw ranges from the source. Changing one scalar never serializes its siblings.
function leaves(raw) {
  const doc = parseDocument(raw)
  if (doc.errors.length) return null
  const values = []
  function collect(node, path) {
    if (isMap(node) && node.items.length) {
      for (const pair of node.items) {
        if (typeof pair.key?.value !== 'string' || !collect(pair.value, [...path, pair.key.value]))
          return false
      }
      return true
    }
    if (!node?.range) return false
    const [start, end] = node.range
    values.push({ path, start, end, value: raw.slice(start, end) })
    return true
  }
  if (!collect(doc.contents, [])) return null
  const skeleton = values.reduceRight((s, leaf) => s.slice(0, leaf.start) + '\0' + s.slice(leaf.end), raw)
  return { values, skeleton }
}

function mergeKeys(maps, choose, field, combine) {
  const keys = maps.map((map) => [...map.keys()])
  const [base, target, source] = keys
  const selected = new Map()
  for (const key of union(base, target, source)) {
    const incoming = maps.map((map) => map.get(key))
    const value = combine(key, ...incoming)
    if (value !== undefined) selected.set(key, value)
  }
  // A reorder only concerns keys shared by every side. Keep additions beside their own neighbours.
  const common = base.filter((k) => target.includes(k) && source.includes(k) && selected.has(k))
  const orders = keys.map((ks) => ks.filter((k) => common.includes(k)).join('\n'))
  const order = choose(
    { ...field, kind: 'order', label: 'Reihenfolge', field: field.field + '.order' },
    ...orders,
  )
  const out = order ? order.split('\n') : []
  for (const list of [target, source, base]) {
    let after
    for (const key of list) {
      if (!selected.has(key)) continue
      if (!out.includes(key)) out.splice(after === undefined ? 0 : out.indexOf(after) + 1, 0, key)
      after = key
    }
  }
  return new Map(out.map((k) => [k, selected.get(k)]))
}

function mergeYaml(raws, choose, info) {
  const [original, current, proposal] = raws
  if (original === proposal || proposal === current) return current
  const maps = raws.map((r) => (r ? mapping(r) : info.kind === 'example' ? new Map() : undefined))
  if (!maps.every(Boolean)) return choose(info, ...raws)
  const merged = mergeKeys(maps, choose, info, (key, ...parts) => {
    const [a, b, c] = parts
    if (a === c || b === c) return b
    const field = { ...info, field: info.field + '.' + key, label: labels[key] ?? key }
    if (info.kind === 'example') field.section = key
    if (key && key !== 'editorial' && parts.every(Boolean)) {
      const parsed = parts.map(leaves)
      if (
        parsed.every(
          (p) => p && p.skeleton === parsed[0].skeleton && p.values.length === parsed[0].values.length,
        )
      ) {
        return parsed[1].values.reduceRight((text, leaf, i) => {
          const { path, start, end } = leaf
          const value = choose(
            {
              ...field,
              field: JSON.stringify([info.field, ...path]),
              label: path.map((p) => labels[p] ?? p).join(' · '),
            },
            ...parsed.map((p) => p.values[i].value),
          )
          return text.slice(0, start) + value + text.slice(end)
        }, b)
      }
    }
    return choose(field, ...parts)
  })
  return merged.size ? [...merged.values()].join('') : undefined
}
function print(value) {
  if (Buffer.isBuffer(value)) return Math.ceil(value.length / 1024) + ' KB'
  return value?.replace(/^<!-- (section|block|text): [\w-]+ -->\r?\n/, '').trim()
}

// The external working tree is read-only throughout review. Only the new tree is returned.
export function merge(books, decisions = {}) {
  const [base, target, source] = books
  const files = new Map(target.files)
  const changes = [],
    parallel = [],
    errors = []
  const pick = (info, a, b, c) => {
    if (equality(a, c) || equality(b, c)) {
      if (!equality(a, b)) parallel.push({ ...info, before: print(a), after: print(b) })
      return b
    }
    const conflict = !equality(a, b)
    const media =
      info.kind === 'placement'
        ? books.map((book) =>
            book.byId
              .get(info.page)
              ?.images?.filter((i) => i.section === info.section)
              .map((i) => hash(book.files.get(i.path))),
          )
        : undefined
    const key = digest([info.page, info.field, ...[a, b, c].map(fingerprint), media])
    const decision = decisions[key] ?? (conflict ? 'open' : 'auto')
    const take = decision === 'take' || decision === 'auto'
    changes.push({ ...info, key, conflict, decision, base: print(a), before: print(b), after: print(c) })
    return take ? c : b
  }
  function set(name, bytes) {
    if (bytes === undefined) files.delete(name)
    else files.set(name, typeof bytes === 'string' ? Buffer.from(bytes) : bytes)
  }
  const updates = []
  const removals = new Set()
  const pageIds = union(...books.map((b) => [...b.byId.keys()]))
  for (const page of pageIds) {
    const pages = books.map((b) => b.byId.get(page))
    const [a, b, c] = pages
    const names = pages.map((p) => p?.file)
    const docs = books.map((book, i) => book.files.get(names[i]))
    const companions = books.map((book, i) => names[i] && book.files.get(companion(names[i])))
    const signatures = pages.map(
      (p, i) => p && digest([p.file, hash(docs[i]), companions[i] && hash(companions[i])]),
    )
    if (signatures[0] === signatures[2] || signatures[1] === signatures[2]) {
      if (signatures[0] !== signatures[1]) parallel.push({ page, kind: 'page', label: (b ?? a).title })
      continue
    }
    const info = { page, kind: 'page', label: (c ?? b ?? a).title, field: 'page' }
    if (b) {
      removals.add(b.file)
      removals.add(companion(b.file))
    }
    if (!a || !b || !c) {
      const choice = pick(info, ...signatures)
      const row = changes.at(-1)
      ;[row.base, row.before, row.after] = pages.map((p) => p?.title)
      const i = choice === signatures[2] ? 2 : 1
      if (pages[i]) updates.push([names[i], docs[i], companions[i]])
      continue
    }
    const path = pick({ ...info, field: 'file', label: 'Ablageort' }, ...names)
    const sections = docs.map(splitPage)
    const result = { ...sections[1] }
    for (const key of ['open', 'close'])
      result[key] = pick({ ...info, field: key, label: 'Zeilenenden' }, ...sections.map((p) => p[key]))
    result.meta = mergeYaml(
      sections.map((p) => p.meta),
      pick,
      { ...info, kind: 'meta', field: 'meta' },
    )
    result.parts = mergeKeys(
      sections.map((p) => p.parts),
      pick,
      { ...info, field: 'body' },
      (key, ...parts) => {
        const label = title(parts[2]) || title(parts[1]) || labels[key] || key
        return combineText(parts, pick, {
          ...info,
          kind: 'text',
          label,
          field: 'section.' + key,
          section: key,
        })
      },
    )
    const yaml = mergeYaml(
      companions.map((bytes) => bytes?.toString()),
      pick,
      { ...info, kind: 'example', field: 'block', label: 'Beispiele' },
    )
    updates.push([path, joinPage(result), yaml])
  }
  for (const name of removals) files.delete(name)
  for (const [path, doc, yaml] of updates) {
    if (files.has(path)) {
      errors.push('Zwei Seiten verwenden denselben Dateinamen. Bitte extern klären.')
      continue
    }
    set(path, doc)
    set(companion(path), yaml)
  }
  const home = target.pages.find((p) => p.role === 'home').id
  const nav = 'navigation.yaml'
  set(
    nav,
    mergeYaml(
      books.map((b) => b.files.get(nav).toString()),
      pick,
      { page: home, kind: 'navigation', field: 'nav', label: 'Navigation' },
    ),
  )
  let referenced
  for (const name of union(...books.map((b) => [...b.files.keys()].filter((k) => picturePath.test(k))))) {
    const affected = union(
      ...books.map((b) => b.pages.filter((p) => p.images?.some((img) => img.path === name)).map((p) => p.id)),
    )
    const page = affected[0] ?? home
    // New uploads follow the Markdown reference. Rejecting it must also omit
    // the uploaded bytes from the integrated tree.
    if (affected.length && !base.files.has(name) && !target.files.has(name)) {
      if (!referenced) {
        referenced = new Set()
        for (const [file, bytes] of files) {
          if (!file.endsWith('.md') || !bytes.includes('![')) continue
          try {
            for (const img of pictures(file, [{ text: bytes.toString() }])) referenced.add(img.path)
          } catch {
            errors.push('Bildzuordnung prüfen · ' + file)
          }
        }
      }
      if (referenced.has(name)) set(name, source.files.get(name))
      continue
    }
    const value = pick(
      { page, affected, kind: 'image', field: name, label: name.slice(7) },
      ...books.map((b) => b.files.get(name)),
    )
    if (!affected.length && value && !equality(value, target.files.get(name)))
      errors.push('Bild ohne Zuordnung · ' + name)
    set(name, value)
  }
  return { files, stamp: revision(files), changes, parallel, errors }
}

export function validateTransitions(target, result) {
  for (const original of target.pages) {
    const next = result.byId.get(original.id)
    if (next && next.path !== original.path)
      check(
        result.targets.get(original.path) === next.docsId,
        original.title + ' · Bitte eine Weiterleitung von der bisherigen Adresse eintragen.',
      )
  }
}
