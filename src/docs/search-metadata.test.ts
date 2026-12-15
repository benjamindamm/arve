import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalizeSearchMetadata} from './search-metadata'
import {validateSearchMetadata} from '../modules/search-metadata-binding'
import {searchTargetIndex} from './systems'

test('stored and relative references select the same published guidance, within their own system', async () => {
  for (const system of ['alpha', 'two-words']) {
    const page = {system, slug: system + '-layout', content: [{blockName: 'order'}]}
    const targets = searchTargetIndex([page])
    assert.equal(targets.get('layout'), targets.get(page.slug))
    assert.equal(targets.get('foreign-layout'), undefined)
    const exact = {system, slug: 'layout', content: []}
    assert.equal(searchTargetIndex([page, exact]).get('layout'), exact)
    assert.equal(searchTargetIndex([{slug: page.slug}], system).get('layout')?.slug, page.slug)
    const payload = {find: async () => ({docs: [page]})}
    const save = (target: string, section: string) => validateSearchMetadata({
      data: {designSystem: 4, content: [{blockName: 'task'}], searchMetadata: {
        patterns: [{patternId: 'task', relations: [{target, section, scope: 'rule', why: 'Reihenfolge prüfen.'}]}],
      }},
      req: {user: {id: 2}, payload},
    } as any)
    await save('layout', 'order')
    await save(page.slug, 'order')
    await assert.rejects(() => save('layout', 'missing'), /Abschnitt missing/)
    await assert.rejects(() => save('foreign-layout', 'order'), /nicht veröffentlicht/)
  }
})

test('search metadata is bounded and rejects unknown fields', () => {
  const metadata = normalizeSearchMetadata({synonyms: ['Kosten', 'Folgen'], guidance: [{section: 'ms-rules', synonyms: ['Kosten'], why: 'Entscheidungsrelevanter Hauptinhalt.', scope: 'rule'}], patterns: [{patternId: 'UX-021', synonyms: ['Summe'], relations: [{target: 'main-sidebar', section: 'ms-rules', why: 'Gehört zum Hauptinhalt.', scope: 'rule'}]}]})
  assert.equal(metadata.synonyms?.length, 2)
  assert.equal(metadata.guidance?.[0].section, 'ms-rules')
  assert.equal(metadata.patterns?.[0].relations?.[0].target, 'main-sidebar')
  assert.throws(() => normalizeSearchMetadata({unknown: true}), /Unbekanntes Feld/)
  assert.throws(() => normalizeSearchMetadata({synonyms: ['x'.repeat(81)]}), /1–80/)
  assert.throws(() => normalizeSearchMetadata({guidance: [{section: 'bad section', synonyms: [], why: 'x', scope: 'rule'}]}), /Abschnitts-Kennung/)
  assert.throws(() => normalizeSearchMetadata({guidance: [{section: 'ms-rules', synonyms: [], why: 'x', scope: 'other'}]}), /Geltungsbereich/)
  assert.throws(() => normalizeSearchMetadata({relations: [{target: 'main-sidebar', why: 'x', scope: 'rule', extra: 1}]}), /unbekanntes Feld/)
})

test('authenticated saves validate targets and sections; trusted seeds skip lookups', async () => {
  const payload = {find: async () => ({docs: [{slug: 'main-sidebar', content: [{blockName: 'ms-rules'}]}]})}
  const req = {user: {id: 1}, payload}
  await validateSearchMetadata({data: {designSystem: 1, content: [{blockName: 'ms-rules'}], searchMetadata: {guidance: [{section: 'ms-rules', synonyms: [], why: 'x', scope: 'rule'}], relations: [{target: 'main-sidebar', section: 'ms-rules', why: 'x', scope: 'rule'}]}}, req} as any)
  await assert.rejects(() => validateSearchMetadata({data: {designSystem: 1, content: [{blockName: 'ms-rules'}], searchMetadata: {relations: [{target: 'missing', why: 'x', scope: 'rule'}]}}, req} as any), /nicht veröffentlicht/)
  await assert.rejects(() => validateSearchMetadata({data: {designSystem: 1, content: [{blockName: 'ms-rules'}], searchMetadata: {relations: [{target: 'main-sidebar', section: 'missing', why: 'x', scope: 'rule'}]}}, req} as any), /Abschnitt missing/)
  await assert.rejects(() => validateSearchMetadata({data: {designSystem: 1, content: [{blockName: 'other'}], searchMetadata: {guidance: [{section: 'ms-rules', synonyms: [], why: 'x', scope: 'rule'}]}}, req} as any), /fehlt auf dieser Seite/)
  await validateSearchMetadata({data: {designSystem: 1, content: [], searchMetadata: {relations: [{target: 'missing', why: 'x', scope: 'rule'}]}}, req: {payload}} as any)
})
