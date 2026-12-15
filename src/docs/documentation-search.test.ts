import assert from 'node:assert/strict'
import { test } from 'node:test'
import { searchDocuments, type SearchDocument } from './documentation-search'

const fixture: SearchDocument[] = [
  { entry: { slug: 'button', title: 'Button', path: '/systems/shadcn/components/button', kind: 'component' }, sections: [{ text: 'Eine Aktion auslösen.' }] },
  { entry: { slug: 'buttons-in-context', title: 'Navigation', path: '/navigation', kind: 'section' }, sections: [{ text: 'Button Button Button Button Button. Allgemeine Beispiele.' }] },
  { entry: { slug: 'trace', title: 'Trace', path: '/trace', kind: 'component' }, sections: [{ text: 'Abstimmung in der Werkstatt; Kaufmuster sind nicht geprüft.' }] },
  { entry: { slug: 'patterns', title: 'Patternkatalog', path: '/patterns', kind: 'section' }, sections: [{ id: 'UX-001', text: 'UX-001: Suchergebnisse während der Eingabe filtern.' }, { id: 'UX-010', text: 'Details anzeigen.' }] },
]

test('word boundaries, punctuation and deliberate German spellings; repeated boilerplate cannot outrank titles', () => {
  for (const query of ['Schaltfläche', 'SCHALTFLAECHEN!', 'Schaltfläche'.normalize('NFD'), '(Button)']) {
    assert.equal(searchDocuments(fixture, 'shadcn', query).results[0]?.entry.slug, 'button')
  }
  assert.equal(searchDocuments(fixture, 'shadcn', 'buttonx').total, 0)
  assert.equal(searchDocuments(fixture, 'shadcn', 'kauf').total, 0)
  assert.equal(searchDocuments(fixture, 'shadcn', 'abstimm').total, 0)
  assert.equal(searchDocuments(fixture, 'shadcn', 'und mit der').total, 0)
})

test('pattern IDs retain exact identity and return source evidence', () => {
  for (const query of ['UX-001', '(ux-001).', 'UX 001', 'UX–001']) {
    const result = searchDocuments(fixture, 'shadcn', query).results[0]
    assert.deepEqual(result.matchedIds, ['UX-001'])
    assert.ok(result.snippet.includes('Suchergebnisse'))
    assert.equal(result.reference.tool, 'get_documentation_page')
  }
  assert.equal(searchDocuments(fixture, 'shadcn', 'UX-01').total, 0)
  assert.equal(searchDocuments(fixture, 'shadcn', 'UX-999 Suche').total, 0)
})

test('partial fallback reports unknown domain terms and respects bounded deterministic pagination', () => {
  const result = searchDocuments(fixture, 'shadcn', 'Krypto-Kauf mit Schaltfläche', 1)
  assert.equal(result.mode, 'partial')
  assert.deepEqual(result.unmatchedTerms, ['krypto', 'kauf'])
  assert.match(result.message ?? '', /not evidence of domain-specific/)
  assert.equal(result.results.length, 1)
  assert.equal(result.results[0].matchMode, 'partial')
  assert.equal(searchDocuments(fixture, 'shadcn', 'Button', 1000).limit, 30)
  assert.equal(searchDocuments(fixture, 'shadcn', 'Button', 1, 1).results[0].entry.slug, 'buttons-in-context')
  assert.deepEqual(searchDocuments([...fixture].reverse(), 'shadcn', 'Button'), searchDocuments(fixture, 'shadcn', 'Button'))
})

test('editorial task labels do not leak from unrelated boilerplate, negations or neighbouring patterns', () => {
  const docs: SearchDocument[] = [
    { entry: { slug: 'review', title: 'Review', path: '/review', kind: 'section' }, sections: [{ text: 'Keine Kostenberechnung geprüft. Auswirkungen bleiben unbekannt.' }] },
    { entry: { slug: 'catalogue', title: 'Other candidate', path: '/catalogue', kind: 'section' }, sections: [{ id: 'UX-022', text: 'In ein Portal wechseln.' }] },
  ]
  for (const query of ['Gesamtbetrag', 'Zusammenfassung', 'Konsequenzen', 'Kauf']) assert.equal(searchDocuments(docs, 'shadcn', query).total, 0)
})
