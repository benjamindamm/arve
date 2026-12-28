import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync, symlinkSync } from 'node:fs'
import { z } from 'zod'
import { configModel, literals, project, projectSchema, readConfig } from '../src/project.mjs'
import { locate } from '../src/paths.mjs'

const metadata = { schemaVersion: 1, project: 'atelier' }
const content = { id: 'atlas', title: 'Atlas', content: 'docs/book' }
const library = { id: 'ui', url: 'http://127.0.0.1:8124' }
const config = (...systems) => ({ ...metadata, systems })
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'arve-projekt-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'docs/book'), { recursive: true })
  writeFileSync(join(root, 'package.json'), '{}')
  const file = join(root, 'arve.config.ts')
  writeFileSync(file, 'export default ' + JSON.stringify(config(content)))
  return { file, root }
}

test('Handbuch, Bibliothek und beide zusammen verwenden denselben Leser', (t) => {
  const loc = fixture(t)
  for (const system of [
    content,
    { id: 'atlas', title: 'A', storybook: library },
    { ...content, storybook: library },
  ]) {
    const model = configModel(config(system), loc)
    assert.equal(model.out, join(loc.root, 'dist/arve'))
    assert.equal(model.systems[0].studio, 'off')
  }
  assert.equal(z.toJSONSchema(projectSchema).additionalProperties, false)
  const design = readFileSync(
    join(import.meta.dirname, '../../../openspec/changes/package-arve-cli/design.md'),
    'utf8',
  )
  const example = literals(design.split('```ts')[1].split('```')[0])
  assert.equal(configModel(example, loc, { allowNew: true }).basePath, '/handbuch/')
  assert.equal(literals('export default {n: [-1,false,"a"]}').n[0], -1)
})
test('Nur Literale, keine Ausführung und keine unbekannten Felder', (t) => {
  const loc = fixture(t)
  for (const text of [
    'export default (()=>{globalThis.effect=true})()',
    'import x from "./xx"; export default {}',
    'export default {a:1,a:2}',
    'export default {__proto__:1}',
    'export default {get a(){return 1}}',
    'export default {...x}',
    'export default {x:`foo`}',
    'export default new Date()',
    'export default {x};',
  ]) {
    assert.throws(() => literals(text), /Zeile/)
  }
  assert.equal(globalThis.effect, undefined)
  for (const [value, pattern] of [
    [{ ...config(content), schemaVersion: 3 }, /schemaVersion/],
    [{ ...config(content), unknown: 'TOKEN' }, /unknown/],
    [config({ ...content, wild: true }), /systems/],
    [config({ ...content, storybook: { ...library, dir: 'build' } }), /systems/],
    [config({ ...content, storybook: { ...library, id: 'atlas' } }), /doppelt/],
    [config(content, content), /doppelt/],
    [config({ id: 'ui', title: 'A', storybook: library, studio: 'files' }), /systems/],
    [config({ ...content, storybook: { ...library, url: 'https://key:pw@domain.net' } }), /HTTPS/],
    [config({ ...content, storybook: { ...library, url: 'https:domain.net' } }), /HTTPS/],
    [{ ...config(content), basePath: '/rc/../' }, /basePath/],
  ])
    assert.throws(() => configModel(value, loc), pattern)
})
test('Projektgrenze, explizite Auswahl und Marke sind unabhängig vom aktuellen Ordner', (t) => {
  const { file, root } = fixture(t)
  const child = join(root, 'docs/book')
  assert.deepEqual(readConfig(locate(undefined, child)), project(file))
  writeFileSync(join(child, 'package.json'), '{}')
  assert.throws(() => locate(undefined, child), /Keine arve/)
  mkdirSync(join(root, 'profile'))
  writeFileSync(join(root, 'profile/icon.svg'), '<svg/>')
  writeFileSync(join(root, 'profile/brand.json'), '{"logo":"icon.svg","name":"Polar"}')
  const alternate = join(root, 'profile/another.ts')
  writeFileSync(
    alternate,
    'export default ' +
      JSON.stringify({ ...config({ ...content, content: '../docs/book' }), brandFile: 'brand.json' }),
  )
  const m = project(alternate)
  assert.equal(m.base, join(root, 'profile'))
  assert.equal(m.brand.brand.name, 'Polar')
  assert.equal(m.systems[0].content, child)
  assert.equal(m.brand.assets.size, 1)
})
test('Keine Kollisionen mit Quellen, Marke oder umgeleiteten Ausgabepfaden', (t) => {
  const loc = fixture(t)
  symlinkSync(join(loc.root, 'docs'), join(loc.root, 'alias'))
  for (const outDir of [
    '.',
    '..',
    'docs',
    'docs/book/dist',
    'alias/new/path',
    'node_modules/x',
    '.git/temp',
    'arve.config.ts',
    '/tmp/absolut',
  ]) {
    assert.throws(() => configModel({ ...config(content), outDir }, loc))
  }
  for (const dir of ['docs/book', 'docs/book/child', 'docs', 'alias/buch']) {
    assert.throws(() =>
      configModel(config(content, { ...content, id: 'zwei', content: dir }), loc, { allowNew: true }),
    )
  }
  writeFileSync(join(loc.root, 'brand.json'), '{"name":"Arve","logo":"alias/mark.svg"}')
  assert.throws(() => configModel({ ...config(content), brandFile: 'brand.json' }, loc), /brandFile/)
})
test('Ein gewählter lokaler Einstieg wird bei der Einrichtung gegen Docs geprüft', (t) => {
  const loc = fixture(t)
  const dir = join(loc.root, 'built')
  mkdirSync(dir)
  for (const key of ['index.html', 'iframe.html']) writeFileSync(join(dir, key), 'ok')
  const model = config({ ...content, storybook: { id: 'ui', dir: 'built', start: 'intro--docs' } })
  writeFileSync(
    join(dir, 'index.json'),
    JSON.stringify({
      entries: { 'intro--story': { id: 'intro--story', name: 'Start', title: 'Intro', type: 'story' } },
    }),
  )
  assert.throws(() => configModel(model, loc, { strictStart: true }), /start/)
  assert.equal(configModel(model, loc).systems[0].storybook.dir, dir)
})
