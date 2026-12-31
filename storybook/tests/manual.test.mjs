import { skillDocuments } from '../scripts/manual-skills.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readHandbook } from '../scripts/content.mjs'
import { readManual } from '../scripts/manual.mjs'
import { manualEntries, search } from '../portal/index.js'
import { references } from '../host/references.mjs'

test('Arve has its own Markdown pages, addresses and search results outside Composition', () => {
  const manual = manualEntries(readManual())
  assert.equal(manual[0].path, '/handbuch')
  assert.equal(new Set(manual.map((p) => p.path)).size, manual.length)
  assert.ok(manual.every((p) => p.pageScope === 'global' && !p.ref))
  assert.equal(search(manual, 'Tastenkürzel')[0].path, '/handbuch/einstieg')
  assert.equal(search(manual, 'autoren-skills')[0].path, '/handbuch/autoren-skills')
  assert.ok(search(manual, 'Agenten').some((item) => item.path === '/handbuch/autoren-skills'))
  assert.deepEqual(Object.keys(references('portal')), ['shadcn'])
  assert.deepEqual(Object.keys(references('portalTest')), ['shadcn', 'fixture'])
})

test('Searching for a former title opens its current chapter at the matching section', () => {
  const manual = manualEntries(readManual())
  for (const chapter of manual) {
    for (const alias of chapter.aliases ?? []) {
      const [hit] = search(manual, alias.title)
      assert.equal(hit.path, chapter.path, alias.title)
      assert.equal(hit.manualAnchor, alias.anchor, alias.title)
      assert.equal(hit.heading, alias.title)
    }
  }
})

test('Invalid metadata or missing chapters fail the portal build', () => {
  const dir = mkdtempSync(join(tmpdir(), 'arve-manual-'))
  try {
    const file = join(dir, 'index.md')
    const source =
      '---\ntitle: Arve\nsummary: Start\npageScope: global\npageType: overview\norder: 0\n---\n[Weiter](missing.md)'
    writeFileSync(file, source)
    assert.throws(() => readManual(dir), /Unbekannter Link/)
    writeFileSync(file, source.replace('global', 'system'))
    assert.throws(() => readManual(dir), /Metadaten/)
  } finally {
    rmSync(dir, { recursive: true })
  }
})

test('Product help and system guides retain their paths and ten handbook examples', () => {
  const redirects = new Map()
  const pages = readManual(undefined, redirects)
  const system = readHandbook()
  const moved = system.pages.filter((p) => [...redirects.values()].includes(p.id))
  assert.equal(moved.length, 9)
  assert.equal(pages.filter(p => !p.skillId).length, 6)
  const aliases = pages.flatMap(p => p.aliases ?? [])
  assert.equal(new Set(aliases.map(a => a.path)).size, 23)
  assert.ok(aliases.every(a => !pages.some(p => p.path === a.path)))
  const exercises = pages.flatMap((p) => [...p.body.matchAll(/^```arve-demo\n([a-z]+)/gm)].map((m) => m[1]))
  for (const page of moved) for (const s of page.sections)
    for (const match of (s.text ?? '').matchAll(/^```arve-demo\n([a-z]+)/gm)) exercises.push(match[1])
  assert.deepEqual(exercises.sort(), [
    'architecture',
    'builder',
    'colors',
    'discovery',
    'form',
    'locations',
    'pilot',
    'projects',
    'removal',
    'review',
  ])
  for (const p of pages) {
    assert.doesNotMatch(p.body, /\b(Payload|CMS)\b/)
    if (p.parentFile)
      assert.ok(
        pages.some((parent) => parent.file === p.parentFile && Object.values(parent.links).includes(p.path)),
        p.file,
      )
  }
  assert.equal(redirects.get('/handbuch/wissen/systemzustaende'), 'shadcn-systemzustaende')
  assert(!pages.some((p) => redirects.has(p.path)))
})

test('manual groups the bundled authoring skills by task with readable source documents', () => {
  const pages = readManual()
  const files = skillDocuments()
  const directory = pages.find(p => p.file === 'autoren-skills.md')
  assert.equal(pages.filter(p => p.parentFile === 'index.md').length, 5)
  const skills = pages.filter(p => p.skillId)
  assert.deepEqual(skills.map(p => p.skillId + '/SKILL.md').sort(), Object.keys(files).filter(f => f.endsWith('/SKILL.md')).sort())
  for (const p of skills) {
    assert.equal(p.parentFile, directory.file)
    assert.equal(directory.links[p.file], p.path)
    assert(files[p.skillId + '/SKILL.md'].body.length)
  }
  assert.match(files['arve-color-handbook/references/cms-color-blocks.md'].body, /themeComparison/)
  for (const doc of Object.values(files)) for (const target of Object.values(doc.links)) assert(files[target])
})

test('Only the overview and its five sections are pages, old guides resolve to headings', () => {
  const chapters = readManual().filter(p => !p.skillId)
  assert.deepEqual(chapters.map(p => p.file), [
    'index.md', 'einstieg.md', 'redaktion.md', 'autoren-skills.md', 'freigabe.md', 'wissen/index.md',
  ])
  const [,entry,architecture,catalog,review,operations] = chapters
  assert.match(entry.body, /arve-flow[\s\S]*Autoren-Skills/)
  assert.match(entry.body, /Fundstelle[\s\S]*Widersprüche/)
  assert.ok(entry.aliases.some(a => a.path === '/handbuch/quellen'))
  assert.match(catalog.body, /arve-demo\nbuilder/)
  assert.equal(catalog.links['skills/arve-design-system-builder.md'], '/handbuch/skills/arve-design-system-builder')
  assert.match(architecture.body, /arve-demo\narchitecture/)
  assert.equal(architecture.links['freigabe.md#ohne-anmeldung-ausprobieren'], review.path)
  assert.equal(entry.links['wissen/index.md#ein-handbuch-einbinden'], operations.path)
  assert.doesNotMatch(entry.body, /Arve erkunden|navigation\.yaml/)
})
