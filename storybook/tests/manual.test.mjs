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
  assert.equal(search(manual, 'Tastenkürzel')[0].path, '/handbuch/navigation')
  assert.equal(search(manual, 'autoren-skills')[0].path, '/handbuch/autoren-skills')
  assert.ok(search(manual, 'autoren-skills').some((item) => item.path === '/handbuch/agenten'))
  assert.deepEqual(Object.keys(references('portal')), ['shadcn'])
  assert.deepEqual(Object.keys(references('portalTest')), ['shadcn', 'fixture'])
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

test('Product help and system guides retain their paths and seven interactive exercises', () => {
  const redirects = new Map()
  const pages = readManual(undefined, redirects)
  const system = readHandbook()
  const moved = system.pages.filter((p) => [...redirects.values()].includes(p.id))
  assert.equal(moved.length, 9)
  const guides = pages.filter((p) => p.file.startsWith('wissen/') && p.pageType === 'guide')
  assert.equal(guides.length, 5)
  assert.equal(pages.filter((p) => p.parentFile === 'wissen/index.md').length, 2)
  const exercises = pages.flatMap((p) => [...p.body.matchAll(/^```arve-demo\n([a-z]+)/gm)].map((m) => m[1]))
  for (const page of moved) for (const s of page.sections)
    for (const match of s.text.matchAll(/^```arve-demo\n([a-z]+)/gm)) exercises.push(match[1])
  assert.deepEqual(exercises.sort(), [
    'colors',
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
