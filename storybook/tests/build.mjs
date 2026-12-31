import { readManual } from '../scripts/manual.mjs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { generated, json, root, repo } from '../scripts/paths.mjs'
import { readHandbook } from '../scripts/content.mjs'
import { references } from '../host/references.mjs'
import { checkProject, renderExamples } from './example-project.mjs'

const { pages, targets, guidance } = readHandbook()
const dir = join(root, 'dist/shadcn')
const host = join(root, 'dist/host')
const text = (file) => readFileSync(file, 'utf8')
const index = json(join(dir, 'index.json')).entries
const hostEntries = Object.values(json(join(host, 'index.json')).entries)
const hostConfig = text(join(host, 'index.html'))
const version = json(join(root, 'package.json')).devDependencies.storybook
const manualPaths = new Set(readManual().flatMap(page => [page.path, ...(page.aliases ?? []).map(a => a.path)]))
const external = new Set(guidance.map((g) => g.url).filter((url) => !url.startsWith('/handbuch/')))
const docs = []
const stories = new Set()
const packages = new Map()
let embedded = 0,
  routes = 0,
  html = 0,
  files = 0
assert.equal(json(join(dir, 'project.json')).storybookVersion, version)
assert.equal(json(join(host, 'project.json')).storybookVersion, version)
assert.deepEqual(
  hostEntries.map((entry) => entry.title),
  ['Arve/Start'],
)
assert(hostConfig.includes(references('preview').shadcn.url))
assert.doesNotMatch(hostConfig, /Prüfbibliothek|6108\/fixture|:6007\b/)
for (const entry of ['contracts', 'examples', 'formen', 'systems']) assert(!existsSync(join(host, entry)))

function asset(path) {
  const file = resolve(dir, path.split(/[?#]/)[0])
  assert(!relative(dir, file).startsWith('..') && statSync(file).size > 0, path)
  return file
}

for (const page of pages) {
  const entry = index[page.docsId]
  assert(entry?.type === 'docs' && entry.title === page.storyTitle, page.id)
  const data = json(join(generated, 'docs', page.id + '.json'))
  const examples = []
  for (const s of data.sections) {
    if (s.text)
      for (const [, href] of s.text.matchAll(/\]\(([^)]+)\)/g)) {
        if (href.startsWith('/handbook/icons/')) asset(href.slice(1))
        else if (href.startsWith('/handbuch/')) assert(manualPaths.has(href.split('#')[0]), href)
        else if (/^https?:\/\//.test(href)) external.add(href)
        else assert(Object.hasOwn(page.links, href), page.id + ' → ' + href)
      }
    const block = s.data
    if (block?.type === "typeSpecimen")
      for (const family of block.families)
        for (const face of family.faces) if (face.file) asset(block.fontRoot + "/" + face.file)
    if (!block?.asset) continue
    asset(block.asset)
    if (block.type === 'externalEmbed') html++
    else {
      const key = block.packageId + '/' + block.packageVersion
      packages.set(key, (packages.get(key) ?? 0) + 1)
      embedded++
      if (page.component) {
        const item = index[block.story]
        assert(item?.type === 'story' && item.title === page.storyTitle, page.id + ' → ' + block.story)
        assert(!stories.has(item.id), item.id)
        assert.equal(item.name, block.alternativeTitle)
        stories.add(item.id)
        checkProject(block, asset(block.stylesheet))
      }
    }
    examples.push({
      name: s.name,
      package: block.packageId,
      version: block.packageVersion,
      entry: block.entryId,
      props: block.props,
      asset: block.asset,
      story: block.story,
    })
  }
  if (page.contract) {
    assert(data.evidence.files[page.component + '.fig'], page.id)
    for (const href of [...Object.values(data.evidence.files), ...Object.values(data.evidence.licenses)])
      asset(href)
  }
  const urls = (page.sources ?? []).map((s) => s.url)
  for (const url of urls) external.add(url)
  docs.push({
    id: page.id,
    file: page.file,
    path: page.path,
    docs: page.docsId,
    aliases: [...targets]
      .filter(([path, to]) => to === page.docsId && path !== page.path)
      .map(([path]) => path),
    cards: page.sections.filter((s) => s.data?.pageSlug).map((s) => s.data.pageSlug),
    links: page.links,
    task: page.task?.page,
    sources: urls,
    examples,
  })
}

assert.equal(docs.length, 126)
assert.equal(stories.size, 144)
await renderExamples(stories.size)
assert.equal(Object.keys(index).length, docs.length + stories.size)
assert.equal(embedded, 202)
assert.equal(html, 3)
assert.equal(packages.size, 10)
assert.equal(packages.get('dev.arve.shadcn-examples/3.0.15'), 2)
for (const [path, id] of targets) {
  assert(index[id], id)
  const file = asset(path.slice(1) + '/index.html')
  const anchor = text(file).match(/<a href="([^"]+)"/)?.[1]
  assert(anchor, path)
  const url = new URL(anchor, 'https://test.invalid/bibliotheken/shadcn' + path + '/')
  assert.equal(url.pathname, '/bibliotheken/shadcn/')
  assert.equal(url.searchParams.get('path'), '/docs/' + id)
  routes++
}
assert.equal(routes, 148)
const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex')
const icons = json(asset('handbook/icons/lucide/provenance.json'))
asset('handbook/icons/lucide/' + icons.license)
for (const icon of icons.assets) assert.equal(hash(asset('handbook/icons/lucide/' + icon.file)), icon.sha256)
for (const [key] of packages) {
  const list = readdirSync(join(dir, 'examples', key), { recursive: true })
  assert(
    list.some((file) => /licen[cs]e.*\.txt$/i.test(file)),
    key,
  )
}
for (const revision of new Set(pages.flatMap((p) => (p.contract ? [p.contract.revision] : [])))) {
  const base = join(dir, 'contracts', revision)
  const { files: expected } = json(join(repo, 'src/contracts/libraries/shadcn', revision, 'snapshot.json'))
  for (const path of readdirSync(base, { recursive: true })) {
    const file = join(base, path)
    if (!statSync(file).isFile()) continue
    assert.equal(hash(file), expected[path], path)
    files++
    if (file.endsWith('.css'))
      for (const [, resource] of text(file).matchAll(/(?:@import\s+|url\()["']?([^'");\s]+)/g)) {
        if (resource.startsWith('url(')) continue
        assert(existsSync(resolve(dirname(file), resource)), file + ' → ' + resource)
      }
  }
}
for (const path of readdirSync(dir, { recursive: true }).filter((p) => /\.(html|js|mjs|json|css)$/.test(p))) {
  const source = text(join(dir, path))
  assert(
    !/https?:\/\/(localhost|127\.0\.0\.1|arve-cms):\d+|UNPUBLISHED-CONTENT-SENTINEL|\/redaktion\/vorschau\/|\/home\/dev\/work\/|Prüfbibliothek/.test(
      source,
    ),
    path,
  )
}
const report = {
  version,
  guidance,
  external: [...external].sort(),
  packages: Object.fromEntries(packages),
  docs,
}
writeFileSync(join(generated, 'audit.json'), JSON.stringify(report, null, 2) + '\n')
console.log(
  'Storybook',
  version,
  '·',
  docs.length,
  'Docs ·',
  stories.size,
  'Stories mit JSX und Projekten ·',
  routes,
  'Pfade ·',
  external.size,
  'externe URLs ·',
  embedded,
  'Paketverwendungen ·',
  html,
  'HTML-Proben ·',
  files,
  'Dateiprüfsummen',
)
console.log('Routen und Beispiele je Seite in systems/shadcn/.generated/audit.json')
