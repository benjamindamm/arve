import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appendFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { frontmatter, parse, parsePage, readHandbook } from '../scripts/content.mjs'
import { readManual } from '../scripts/manual.mjs'
import { homeSlots } from '../scripts/overview-templates.mjs'
import { convert } from '../scripts/convert.mjs'
import { json, repo, root, system } from '../scripts/paths.mjs'
import { references } from '../host/references.mjs'
import { copyExamples } from '../scripts/assets.mjs'

const snapshot = json(join(repo, 'scripts/content/handbook-snapshot.json'))
const library = (source) => source.systems.find((s) => s.system.slug === 'shadcn')
const { pages, targets, guidance } = readHandbook()
const blocks = pages.flatMap((p) => p.sections.map((s) => s.data).filter(Boolean))
const original = convert(snapshot)
const countBy = (items, key) =>
  Object.fromEntries(Object.entries(Object.groupBy(items, key)).map(([name, group]) => [name, group.length]))

test('public inventory, paths, chapter structure, metadata, skills and block coverage', () => {
  assert.equal(original.report.length, 116)
  assert.equal(original.redirects.length, 3)
  assert.equal(
    original.report.reduce((n, p) => n + p.total, 0),
    1254,
  )
  assert.equal(pages.length, 126)
  assert.equal(targets.size, 148)
  const redirects = new Map()
  const manual = readManual(undefined, redirects)
  assert.equal(redirects.size, 11)
  assert.equal(guidance.length, 3)
  for (const link of guidance) {
    const target = manual.find(entry => entry.path === link.url || entry.aliases?.some(a => a.path === link.url))
    assert(target, link.url)
    assert.equal(target.parentFile, 'index.md')
  }
  for (const id of redirects.values()) assert(pages.some((p) => p.id === id))
  assert.deepEqual(
    countBy(pages, (p) => p.type),
    { guide: 6, overview: 4, foundation: 10, component: 69, layout: 24, pattern: 13 },
  )
  assert.equal(pages.filter((p) => p.role === 'chapter').length, 5)
  assert.equal(pages.filter((p) => p.contract).length, 69)
  assert.deepEqual(
    countBy(blocks, (b) => b.type),
    {
      workflowStudy: 40,
      extensionExample: 202,
      spacingRelations: 2,
      spacingInset: 2,
      spacingScale: 1,
      motionRoles: 1,
      motionDuration: 1,
      motionCurves: 1,
      themeComparison: 1,
      typeSpecimen: 1,
      colorPalette: 8,
      externalEmbed: 3,
      presentationCard: 15,
      study: 5,
      layoutSpecimen: 6,
    },
  )
  const examples = blocks.filter((s) => s.type === 'extensionExample')
  assert.equal(new Set(examples.map((s) => s.packageId + '/' + s.packageVersion)).size, 10)
  const source = library(snapshot)
  for (const p of pages) {
    if ([...redirects.values()].includes(p.id)) continue
    if (p.id === 'shadcn-beispiele-terminliste') {
      assert.equal(p.parent, 'shadcn-beispiele')
      assert(p.sections.some((s) => s.name === 'layout-trefferliste' && s.data.showNarrow))
      continue
    }
    const before = source.pages.find((b) => b.slug === p.id)
    assert.equal(before._status, 'published')
    assert.equal(p.parent, before.parent)
    assert.equal(p.type, before.pageType)
    if (p.id === 'shadcn-patterns') {
      const { catalogue, ...metadata } = p.searchMetadata
      assert.equal(Object.keys(catalogue.categories).length, 8)
      const restored = structuredClone(metadata)
      for (const [i, item] of restored.guidance.entries()) {
        const initial = before.searchMetadata.guidance[i].synonyms
        const all = [...metadata.guidance.flatMap(entry => entry.synonyms), ...Object.values(catalogue.items).flatMap(entry => [entry.title, ...(entry.aliases ?? [])])]
        for (const term of initial) assert(all.includes(term), term)
        item.synonyms = initial
      }
      assert.deepEqual(restored, before.searchMetadata)
    } else if (p.id === 'shadcn-komponenten') {
      assert.equal(p.searchMetadata.componentNames.tabelle, 'Table')
    } else assert.deepEqual(p.searchMetadata, before.searchMetadata)
    const samples = p.sections.map((s) => s.data).filter((b) => b?.type === 'extensionExample')
    const params = (b) => [b.packageId, b.packageVersion, b.entryId, b.propsSchemaVersion, b.props ?? {}]
    const expected = before.content.filter((b) => b.blockType === 'extensionExample').map(params)
    // The migration snapshot stays immutable. Only the two Toggle Group
    // examples changed since import, keeping their entries, props and IDs.
    if (p.id === 'shadcn-toggle-group') {
      assert.deepEqual(expected.map(([, version]) => version), ['3.0.11', '3.0.11'])
      for (const example of expected) example[1] = '3.0.15'
    }
    if (p.id === 'shadcn-grundlagen') expected.pop()
    if (p.id === "shadcn-typografie") {
      assert.deepEqual(expected.map(row => row[2]), ["schriften","skala","hierarchie","foundations","foundations","zahlen"])
      assert.equal(p.sections.find(s => s.data?.type === "typeSpecimen").data.scale.length, 8)
      expected.length = 0
    }
    if (p.id === 'shadcn-themes-und-zustaende') {
      assert.deepEqual(expected.map(row => row.at(-1).part), ['theme', 'layers'])
      expected.length = 0
    }
    if (p.id === 'shadcn-form-und-ebenen') {
      const themes = source.pages.find(b => b.slug === 'shadcn-themes-und-zustaende')
      expected.splice(1, 0, params(themes.content.find(b => b.props?.part === 'layers')))
    }
    if (p.id === 'shadcn-interaktion')
      expected.push(params(source.pages.find((b) => b.slug === 'shadcn-grundlagen').content.find((b) => b.blockType === 'extensionExample')))
    if (p.id === 'shadcn-datenvisualisierung') {
      assert.equal(expected.length, 1)
      assert.equal(expected.shift().at(-1).part, 'visits')
    }
    if (p.id === 'shadcn-datenvisualisierung-charts-einordnen') {
      const former = source.pages.find((b) => b.slug === 'shadcn-datenvisualisierung')
      expected.unshift(params(former.content.find((b) => b.blockType === 'extensionExample')))
    }
    assert.deepEqual(samples.map(params), expected, p.id)
    if (p.type === 'component') {
      assert.equal(p.sections.filter((s) => s.name === 'usage').length, 1)
      assert(original.report.find((x) => x.id === p.id).excluded.includes('usage'), p.id)
    }
  }
})

test('migration retains all overview bindings and the slots of the former system home', () => {
  const overviews = pages.filter((p) => p.role !== 'page')
  assert.equal(overviews.length, 10)
  for (const page of overviews) {
    const source = original.outputs.get(page.file)
    const head = parse(frontmatter.exec(source)[1])
    assert.ok(head.presentation, page.file)
    const { sketches, ...binding } = page.presentation
    if (page.id === 'shadcn-datenvisualisierung') {
      const children = pages.filter((child) => child.parent === page.id).sort((a, b) => a.order - b.order)
      assert.deepEqual(page.sections.map((s) => s.name), ['guide-links','next-steps','related-links'])
      assert.deepEqual(Object.keys(sketches), children.map((child) => child.id))
      assert.deepEqual(Object.entries(page.links).filter(([href]) => page.sections[0].text.includes('](' + href + ')')).map(([,link]) => link.page), Object.keys(sketches))
      assert.deepEqual(Object.values(sketches), ['comparison', 'series', 'forms', 'gap', 'point', 'table'])
    } else if (page.id === 'shadcn-layout') {
      const children = pages.filter((child) => child.parent === page.id).sort((a, b) => a.order - b.order)
      assert.deepEqual(Object.keys(sketches), children.map((child) => child.id))
      assert.deepEqual(Object.values(sketches), ['task', 'reflow', 'field', 'frame', 'appointment'])
      assert.deepEqual(page.sections.map((s) => s.name), ['guide-links','next-steps'])
    } else assert.equal(sketches, undefined)
    assert.deepEqual(binding, page.chapterRole === 'foundation' ? { ...head.presentation, order: 'navigation' } : head.presentation, page.file)
    if (page.role !== 'home') continue
    assert.deepEqual(
      [...source.matchAll(/<!-- text: (home-[\w-]+) -->/g)].map((m) => m[1]),
      homeSlots,
    )
    assert.match(source, /### Gestaltungsgrundlagen/)
    assert.match(source, /### Qualität und Zusammenarbeit/)
    assert.deepEqual(
      page.sections.map((s) => s.name).filter((n) => n?.startsWith('home-')),
      [],
    )
  }
})

test('Button text occurs once and examples follow the appropriate section', () => {
  const button = pages.find((p) => p.component === 'button')
  assert.equal(button.skill, 'arve-component-handbook')
  assert.equal(button.skillSource, 'chapter')
  assert.equal(button.docsId, 'komponenten-button--handbuch')
  const content = button.sections
  for (const [key, part] of [
    ['example', 'task'],
    ['anatomy', 'states'],
    ['variants', 'compare'],
  ]) {
    assert.equal(content[content.findIndex((s) => s.name === key) + 1].data.props.part, part)
  }
  const text = original.outputs.get(button.file)
  const usage = library(snapshot)
    .pages.find((p) => p.slug === button.id)
    .template.component.usage.trim()
  assert.equal(text.split(usage).length, 2)
  assert.equal(
    targets.get('/systems/shadcn/card-grid-3-columns'),
    targets.get('/systems/shadcn/layout/page-layouts/card-grid'),
  )
})

test('drafts, other libraries, owners and nested editorial data have no effect on the exported files', () => {
  const sentinel = 'UNPUBLISHED-CONTENT-SENTINEL'
  const source = structuredClone(snapshot)
  const selected = library(source)
  const first = selected.pages.find((p) => p.slug === 'shadcn-button')
  Object.assign(first, { owner: sentinel, editorial: sentinel, editorialNotes: sentinel })
  first.content.find((b) => b.blockType === 'extensionExample').props.privateNote = sentinel
  selected.pages.find((p) => p.searchMetadata?.guidance).searchMetadata.guidance[0].owner = sentinel
  selected.pages
    .find((p) => p.content.some((b) => b.steps?.length))
    .content.find((b) => b.steps?.length).steps[0].internal = sentinel
  selected.pages.push({ ...first, slug: 'shadcn-private', title: sentinel, _status: 'draft' })
  selected.pages.push({ ...first, system: 'other', slug: 'other-page', title: sentinel })
  selected.implementations.push({
    ...selected.implementations[0],
    componentPage: first.slug,
    name: sentinel,
    _status: 'draft',
  })
  source.systems.unshift({ system: { slug: 'other' }, pages: [{ ...first, title: sentinel }] })
  assert.deepEqual(convert(source), original)
})

test('unknown input and broken bindings are diagnosed before building Docs', () => {
  const page = structuredClone(pages.find((p) => p.component === 'button'))
  page.sections.find((s) => s.data?.type === 'extensionExample').data.packageVersion = '9999.99.99'
  assert.throws(() => copyExamples([page]), /shadcn-button \/ sample-button-example.*9999\.99\.99/)
  const source = structuredClone(snapshot)
  library(source)
    .pages.find((p) => p.slug === 'shadcn-button')
    .content.push({ blockType: 'future', blockName: 'unexpected' })
  assert.throws(() => convert(source), /shadcn-button.*future/)
  const file = 'komponenten/button.md'
  const md = original.outputs.get(file)
  assert.throws(() => parsePage(md, {}, file), /Daten fehlen/)
  assert.throws(
    () => parsePage(md.replace('type: component', 'type: unknown'), {}, file),
    /Komponentenbindung|Seitentyp/,
  )
  assert.throws(
    () => parsePage(md.replace('section: usage', 'section: variants'), {}, file),
    /Abschnittsfolge/,
  )
  assert.throws(
    () => parsePage(md.replace('title: Button', 'title: Button\nowner: private'), {}, file),
    /unbekanntes Feld/,
  )
  assert.throws(
    () => parsePage(md, { 'sample-button-example': { type: 'mystery' } }, file),
    /unbekannter Block/,
  )
})

test('re-import never overwrites an edited Markdown file', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'handbook-test-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const run = () =>
    spawnSync(process.execPath, [join(root, 'scripts/migrate.mjs'), '--write', '--out', dir], {
      encoding: 'utf8',
    })
  const write = run()
  assert.equal(write.status, 0, write.stderr)
  const file = join(dir, 'komponenten/button.md')
  appendFileSync(file, '\nEin lokaler Zusatz.\n')
  const second = run()
  assert.notEqual(second.status, 0)
  assert.match(second.stderr, /Bestehende Änderungen geschützt/)
  assert.match(readFileSync(file, 'utf8'), /Ein lokaler Zusatz/)
  assert.notEqual(
    readFileSync(file, 'utf8'),
    readFileSync(join(system, 'content/komponenten/button.md'), 'utf8'),
  )
})

test('Composition separates environments, rejects duplicate ids and fails closed for release', () => {
  assert.deepEqual(Object.keys(references('preview')), ['shadcn'])
  assert.deepEqual(Object.keys(references('integration')), ['shadcn', 'fixture'])
  assert.notEqual(references('dev').shadcn.url, references('preview').shadcn.url)
  const shadcn = { id: 'shadcn', ...references('preview').shadcn }
  assert.throws(() => references('preview', [shadcn, shadcn]), /doppelte Referenz: shadcn/)
  assert.throws(() => references('preview', [{ ...shadcn, url: 'example.invalid' }]), /URL: shadcn/)
  assert.throws(() => references('unknown'), /Umgebung/)
  assert.throws(() => references('release', []), /Keine freigegebenen/)
  for (const url of [
    shadcn.url,
    'https://localhost:6006',
    'https://example.org/draft',
    'https://127.0.0.1',
    'https://user:password@example.org',
    'https://example.org/?token=secret',
    'https://example.org/fixture',
  ]) {
    assert.throws(() => references('release', [{ ...shadcn, url }]), /Storybook-Ziel: shadcn/)
  }
})
