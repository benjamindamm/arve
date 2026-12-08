import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolvePresentationCards} from './presentation-cards'

const pages = [
  {id: 1, slug: 'alpha-farben', title: 'Farbe', component: null, parent: null, order: 1},
  {id: 2, slug: 'alpha-typografie', title: 'Typografie', component: null, parent: null, order: 2},
]
const cards = [
  {blockType: 'presentationCard', title: 'Farbe', pageSlug: 'alpha-farben', preview: 'palette'},
  {blockType: 'presentationCard', title: 'Typografie', pageSlug: 'alpha-typografie', preview: 'typography'},
  {blockType: 'text', body: {}},
]

test('cards resolve against the pages of their own system only', () => {
  const alpha = resolvePresentationCards(cards, pages, 'alpha')
  assert.deepEqual(alpha.map(card => card.href), ['/systems/alpha/farben', '/systems/alpha/typografie'])
  const betaPages = [{id: 9, slug: 'alpha-farben', title: 'Farbe B', component: null, parent: null, order: 1}]
  const beta = resolvePresentationCards(cards, betaPages, 'beta')
  assert.deepEqual(beta.map(card => card.title), ['Farbe'])
  assert.equal(beta.length, 1, 'a slug absent from the target system is not resolved')
})

test('block order controls card order and missing targets are omitted', () => {
  const reversed = [...cards].reverse()
  assert.deepEqual(resolvePresentationCards(reversed, pages, 'alpha').map(card => card.title), ['Typografie', 'Farbe'])
  assert.equal(resolvePresentationCards([{blockType: 'presentationCard', pageSlug: 'missing', preview: 'palette'}], pages, 'alpha').length, 0)
  assert.deepEqual(resolvePresentationCards(null, pages, 'alpha'), [])
})


import {validatePresentationBinding, validatePresentationCards} from '../modules/presentation-binding'

test('presentation bindings require a registered version and a supported page type', async () => {
  const data = {presentation: {key: 'arve.foundations-overview', version: '1.0.0'}, pageType: 'overview'}
  await validatePresentationBinding({data} as any)
  await assert.rejects(() => validatePresentationBinding({data: {presentation: {key: 'arve.foundations-overview', version: '9.9.9'}, pageType: 'overview'}} as any), /Unbekannte Darstellung/)
  await assert.rejects(() => validatePresentationBinding({data: {presentation: {key: 'arve.foundations-overview', version: '1.0.0'}, pageType: 'component'}} as any), /unterstützt den Seitentyp/)
})

test('authenticated saves reject cards that point to unknown pages; trusted seeds skip the page query', async () => {
  const payload = {find: async () => ({docs: pages})}
  const req = {user: {id: 1}, payload}
  await validatePresentationCards({data: {designSystem: 1, content: [cards[0]]}, req} as any)
  await assert.rejects(() => validatePresentationCards({data: {designSystem: 1, content: [{blockType: 'presentationCard', pageSlug: 'missing'}]}, req} as any), /unbekannte Seite/)
  await validatePresentationCards({data: {designSystem: 1, content: [{blockType: 'presentationCard', pageSlug: 'missing'}]}, req: {payload}} as any)
})
