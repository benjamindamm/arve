import { archive as root, verifyArchive } from '../storybook/scripts/public-archive.mjs'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { parse } from 'parse5'
verifyArchive(root)
const base = '/arve'
const snapshot = JSON.parse(await readFile(path.join(root, 'handbook-snapshot.json'), 'utf8'))
const publication = JSON.parse(await readFile(path.join(root, 'publication.json'), 'utf8'))
assert.equal(publication.mcp, false)
assert.equal(publication.admin, false)
const systems = snapshot.systems
assert.deepEqual(
  systems.map((seed: any) => seed.system.slug),
  ['shadcn'],
)
const publishedPages = systems.flatMap((seed: any) => seed.pages)
assert(publishedPages.every((page: any) => page._status === 'published'))
assert.equal(publication.pages, publishedPages.length)
const html: string[] = []
async function walk(dir: string) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    assert(!entry.isSymbolicLink())
    const name = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(name)
    else if (name.endsWith('.html')) html.push(name)
    assert(!['.env', '.git', 'node_modules'].includes(entry.name))
  }
}
await walk(root)
async function exists(file: string) {
  try {
    return await stat(file)
  } catch {
    return null
  }
}
async function resolveTarget(pathname: string) {
  assert(pathname === base || pathname.startsWith(base + '/'), 'Missing publication prefix: ' + pathname)
  const relative = decodeURIComponent(pathname.slice(base.length)).replace(/^\//, '')
  const filename = path.resolve(root, relative)
  assert(filename === root || filename.startsWith(root + path.sep), 'Unsafe link')
  const info = await exists(filename)
  if (info?.isFile()) return filename
  if (info?.isDirectory() && (await exists(path.join(filename, 'index.html'))))
    return path.join(filename, 'index.html')
  return null
}
let links = 0,
  nonStaticLocalFrames = 0
for (const file of html) {
  const relative = path.relative(root, file).replaceAll(path.sep, '/')
  const pageUrl = new URL(base + '/' + relative.replace(/index\.html$/, ''), 'https://static.invalid')
  const dom = parse(await readFile(file, 'utf8'))
  const urls: string[] = []
  function visit(node: any) {
    for (const attr of node.attrs ?? []) {
      if (node.tagName === 'iframe' && attr.name === 'src' && attr.value) {
        const frameUrl = new URL(attr.value, pageUrl)
        if (/^(127\.0\.0\.1|localhost|\[::1\])$/.test(frameUrl.hostname)) {
          assert.fail(relative + ' → statisches Beispiel zeigt auf lokale Origin: ' + attr.value)
        }
      }
      if (['href', 'src'].includes(attr.name) && attr.value) urls.push(attr.value)
    }
    for (const attr of node.attrs ?? [])
      if (attr.name === 'style')
        for (const match of attr.value.matchAll(/url\(["']?([^\s"')]+)["']?\)/g)) urls.push(match[1])
    for (const child of node.childNodes ?? []) visit(child)
  }
  visit(dom)
  for (const value of urls) {
    if (/^(?:mailto:|tel:|data:|blob:)/i.test(value)) continue
    const url = new URL(value, pageUrl)
    if (url.origin !== pageUrl.origin) continue
    assert(
      !/^\/(?:admin|mcp|api|redaktion)(?:\/|$)/.test(url.pathname.slice(base.length)),
      'Backend link in publication: ' + value,
    )
    assert(await resolveTarget(url.pathname), relative + ' → ' + value)
    links++
  }
}
// Reconstruct the old public paths from the original hierarchy, including redirects.
type ArchivedPage = {
  slug: string
  parent?: string
  component?: string
  structureRole: string
  pathMode: string
}
function pagePath(system: string, page: ArchivedPage, pages: ArchivedPage[]) {
  const section = (slug: string) => (slug.startsWith(system + '-') ? slug.slice(system.length + 1) : slug)
  const root = 'systems/' + encodeURIComponent(system)
  if (page.component) return root + '/components/' + encodeURIComponent(page.component)
  if (page.structureRole === 'home') return root
  const trail: string[] = []
  const seen = new Set<string>()
  let item: ArchivedPage | undefined = page
  while (item && item.structureRole !== 'home') {
    assert(!seen.has(item.slug), 'Cyclic hierarchy')
    seen.add(item.slug)
    trail.unshift(section(item.slug))
    item = pages.find((p) => p.slug === item?.parent)
  }
  const nodes =
    page.pathMode === 'flat' ? trail.slice(-1) : page.pathMode === 'chapter' ? trail.slice(-2) : trail
  return (
    root +
    '/' +
    nodes
      .map((key, i) =>
        encodeURIComponent(
          i && key.startsWith(nodes[i - 1] + '-') ? key.slice(nodes[i - 1].length + 1) : key,
        ),
      )
      .join('/')
  )
}
let verifiedPages = 0,
  verifiedComponents = 0
for (const { system, pages } of systems) {
  for (const page of pages) {
    const relative = pagePath(system.slug, page, pages)
    const content = await readFile(path.join(root, relative, 'index.html'), 'utf8')
    assert(content.includes('<h1'), relative)
    verifiedPages++
    if (page.component) verifiedComponents++
  }
}
for (const [name, expected] of Object.entries(publication.assets)) {
  const bytes = await readFile(path.join(root, name))
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, name)
}
// Verify every machine-readable resource, including shared portal contract downloads.
const current = JSON.parse(await readFile(path.join(root, 'arve-data/current.json'), 'utf8'))
assert.equal(current.format, 'arve-static-mcp/v1')
assert.equal(current.manifest, `releases/${current.release}/manifest.json`)
const releaseRoot = path.join(root, 'arve-data/releases', current.release)
const manifestBytes = await readFile(path.join(releaseRoot, 'manifest.json'))
assert.equal(createHash('sha256').update(manifestBytes).digest('hex'), current.release)
const manifest = JSON.parse(manifestBytes.toString('utf8'))
assert.equal(manifest.format, current.format)
for (const [name, descriptor] of Object.entries(manifest.files) as [
  string,
  { sitePath?: string; sha256: string; bytes: number },
][]) {
  const relative = descriptor.sitePath ?? `arve-data/releases/${current.release}/${name}`
  assert(
    !/[\\\0:%?#]/.test(relative) &&
      relative.split('/').every((part) => part && part !== '.' && part !== '..'),
  )
  const bytes = await readFile(path.join(root, relative))
  assert.equal(bytes.length, descriptor.bytes, relative)
  assert.equal(createHash('sha256').update(bytes).digest('hex'), descriptor.sha256, relative)
}
assert.deepEqual(publication.software, { name: 'Arve', version: '0.8.0' })
assert.equal(verifiedComponents, publication.components)
assert.equal(publication.machineReadable.release, current.release)
assert(!(await exists(path.join(root, 'admin'))))
assert(!(await exists(path.join(root, 'mcp'))))
assert(await exists(path.join(root, '404.html')))
let skillFiles = 0
const authoring = JSON.parse(await readFile(path.join(releaseRoot, manifest.index.authoring), 'utf8'))
for (const skill of authoring)
  for (const source of skill.files) {
    const filename = path.join(root, 'handbuch/dateien', skill.id, source.name, 'index.html')
    const dom = parse(await readFile(filename, 'utf8'))
    let original: string | undefined
    function textOf(node: any): string {
      return node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(textOf).join('')
    }
    function findSource(node: any) {
      if (
        node.tagName === 'pre' &&
        node.attrs?.some((a: any) => a.name === 'class' && a.value.split(' ').includes('guide-full-source'))
      )
        original = textOf(node)
      for (const child of node.childNodes ?? []) findSource(child)
    }
    findSource(dom)
    assert.equal(original, source.content, 'Skill source changed during publication: ' + source.name)
    skillFiles++
  }
console.log(
  JSON.stringify({
    status: 'PASS',
    html: html.length,
    skillFiles,
    handbookPages: verifiedPages,
    components: verifiedComponents,
    systems: systems.length,
    internalLinks: links,
    verifiedAssets: Object.keys(publication.assets).length,
    basePath: base,
    backend: false,
    nonStaticLocalFrames,
  }),
)
