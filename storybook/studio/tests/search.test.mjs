import test from 'node:test'
import assert from 'node:assert/strict'
import { readHandbook } from '../../scripts/content.mjs'
import { findSections, searchPage } from '../../portal/search.js'

const questions = [
  ['Wie bestätige ich das Löschen?', 'alert-dialog'],
  ['Womit löse ich eine Aktion aus?', 'button'],
  ['Wie zeige ich einen Ladezustand?', 'laden-und-fortschritt'],
  ['Wie finde ich das passende Icon?', 'icons'],
  ['Wie prüfe ich den Kontrast von Farben?', 'farben'],
  ['Wie filtere ich Suchergebnisse?', 'suchen-filtern'],
  ['Welche Abstände brauchen Formulare?', 'abstaende'],
  ['Wie validiere ich Formulare?', 'formulare-validierung'],
  ['Wie wähle ich die Schriftgrösse?', 'typografie'],
  ['Wann brauche ich einen Tooltip?', 'tooltip'],
]
test('ten everyday searches, anchored results, system and chapter isolation', () => {
  const items = readHandbook().pages.map((p) => searchPage(p, 'reference'))
  const misses = questions.filter(
    ([q, key]) =>
      !findSections(items, q)
        .slice(0, 3)
        .some((hit) => hit.id === 'shadcn-' + key),
  )
  console.log('Suche', questions.length - misses.length, 'von 10', misses)
  assert(misses.length <= 1)
  const [best] = findSections(items, questions[0][0], {
    chapter: 'Komponenten',
    system: 'reference',
    type: 'component',
  })
  assert.equal(best.id, 'shadcn-alert-dialog')
  assert(best.section && best.snippet)
  assert.equal(findSections(items, 'Button', { system: 'unrelated' }).length, 0)
})

test('catalogue synonyms take the reader to the exact entry, not its introduction', () => {
  const pages = readHandbook().pages.map((p) => searchPage(p, 'reference'))
  for (const [query, expected] of [
    ['Gesamtsumme', 'UX-021'],
    ['UX-021', 'UX-021'],
    ['Nulltreffer', 'search-empty'],
  ]) {
    const [hit] = findSections(pages, query)
    assert.equal(hit.id, 'shadcn-patterns')
    assert.equal(hit.section, expected)
  }
  const [layouts] = findSections(pages, 'Seitenanordnungen', { type: 'overview' })
  assert.equal(layouts.title, 'Seitenanordnungen')
  assert.equal(layouts.section, undefined)
})
