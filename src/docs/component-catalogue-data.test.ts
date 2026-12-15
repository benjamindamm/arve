import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { catalogueHint, labelCatalogue, catalogueMeta, effectiveCatalogueMeta, searchCatalogue } from './component-catalogue-data'
import type { Entry } from './published-documentation'

const snapshot = JSON.parse(readFileSync('scripts/content/handbook-snapshot.json', 'utf8'))
const pages = snapshot.systems.find((seed: any) => seed.system.slug === 'shadcn').pages.filter((page: any) => page.component)
const entries: Entry[] = pages.map((page: any) => ({ slug: page.component, title: page.title, path: '/systems/shadcn/components/' + page.component, kind: 'component', summary: page.summary ?? '', catalogue: page.catalogue }))
test('all 69 documented families remain reachable and assigned to tasks', () => {
  assert.equal(new Set(entries.map(entry => entry.slug)).size, 69)
  assert.equal(searchCatalogue(entries, '').length, 69)
  assert.deepEqual(entries.filter(entry => effectiveCatalogueMeta(entry).group === 'other'), [])
})
test('real German tasks find suitable choices without knowing component names', () => {
  const tasks: [string, string[]][] = [
    ['Land', ['combobox', 'select', 'native-select']],
    ['Datei', ['attachment', 'button', 'input']],
    ['Fehler', ['alert', 'toast', 'field']],
    ['Datum', ['date-picker', 'calendar']],
    ['Auswahl', ['checkbox', 'combobox', 'select']],
    ['Zahlungen', ['data-table', 'table']],
    ['LÄNDER', ['combobox', 'select', 'native-select']],
  ]
  for (const [query, expected] of tasks) {
    const found = searchCatalogue(entries, query).map(entry => entry.slug)
    for (const slug of expected) assert.ok(found.includes(slug), `${query} should find ${slug}`)
  }
  assert.equal(searchCatalogue(entries, 'unfindbarxzy').length, 0)
})
test('matching slugs in other systems never inherit shadcn claims', () => {
  const entry: Entry = { slug: 'combobox', title: 'Combo', path: '/systems/another/components/combobox', kind: 'component', summary: 'Originaltext' }
  assert.equal(catalogueMeta(entry).group, 'other')
  assert.equal(catalogueMeta(entry).description, 'Originaltext')
  assert.equal(searchCatalogue([entry], 'Land').length, 0)
  assert.equal(searchCatalogue([entry], 'Originaltext').length, 1)
  assert.equal(catalogueMeta({ slug: 'future', path: '/systems/shadcn/components/future' }).group, 'other')
})

test('intro link text and category hints stay within the actual catalogue', () => {
  const products: Entry[] = ['alpha','beta'].map(system => ({
    path: '/systems/' + system + '/components/time', title: 'Zeit', slug: 'time', kind: 'component', catalogue: { group: 'choose' },
  }))
  const intro = [{ body: { root: { children: [
    { type: 'link', fields: { url: products[0].path + '#sample' }, children: [{text:'Wähle '}, { children: [{text:'die Uhrzeit'}] }] },
    { type: 'link', fields: { url: 'https://external.invalid'+products[1].path }, children: [{text:'Datum'}] },
  ] } } }]
  const labelled = labelCatalogue(products, intro)
  assert.deepEqual(searchCatalogue(labelled, 'Uhrzeit').map(entry => entry.path), [products[0].path])
  assert.equal(searchCatalogue(labelled, 'Datum').length, 0)
  assert.equal(searchCatalogue(products, 'Uhrzeit').length, 0)
  assert.equal(catalogueHint(labelled, 'choose', 'Ort, Datum, Uhrzeit'), 'Uhrzeit')
  assert.equal(catalogueHint([labelled[1]], 'choose', 'Ort, Datum, Uhrzeit'), 'Zeit')
  assert.equal(catalogueHint(labelled, 'data', 'Uhrzeit'), '')
})
