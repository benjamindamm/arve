import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { arveRegistry } from '../modules/native'
import { SpacingComparison } from './spacing-comparison'
import {
  spacingIssue,
  measure,
  type Relations,
  type Inset,
} from './spacing-comparison-data'
const base = {
  revision: '1.0.0',
  referencePx: 20,
  title: 'Vergleich',
  items: [
    { topic: 'Eins', label: 'A', value: 'B', longHelp: 'Langer Text' },
    { topic: 'Zwei', label: 'C', value: 'D' },
  ],
}
const rel: Relations = {
  ...base,
  blockType: 'spacingRelations',
  modes: [
    {
      label: 'Eng',
      relatedRem: 0.25,
      itemRem: 0.5,
      topicRem: 1,
      paddingRem: 0.75,
    },
    { label: 'Weit', relatedRem: 0.5, itemRem: 1, topicRem: 2, paddingRem: 1 },
  ],
}
const inset: Inset = {
  ...base,
  blockType: 'spacingInset',
  outerRem: 1.5,
  modes: [
    { label: 'Eng', paddingRem: 0.2 },
    { label: 'Weit', paddingRem: 1.8 },
  ],
}
test('Native spacing projections keep custom measurements and samples', () => {
  for (const data of [rel, inset]) {
    assert.equal(spacingIssue(data), undefined)
    assert.equal(
      arveRegistry.blockOwner(data.blockType),
      'arve.spacing-comparisons',
    )
    assert.match(arveRegistry.semanticText(data) ?? '', /Weit/)
    const html = renderToStaticMarkup(createElement(SpacingComparison, data))
    assert.doesNotMatch(html, /iframe/)
    assert.match(html, /20 px pro rem/)
  }
  assert.match(arveRegistry.semanticText(rel) ?? '', /Langer Text/)
  assert.equal(measure(0.25, 20), '5 px')
})
test('Invalid spacing rows and indistinguishable variants are rejected', () => {
  assert(spacingIssue({ ...rel, revision: '0.1.0' }))
  assert(
    spacingIssue({
      ...rel,
      items: rel.items.map((v) => ({ ...v, topic: '' })),
    }),
  )
  assert(
    spacingIssue({
      ...rel,
      modes: rel.modes.map((m) => ({ ...m, topicRem: -1 })),
    }),
  )
  assert(spacingIssue({ ...inset, outerRem: Infinity }))
  assert(
    spacingIssue({
      ...inset,
      modes: inset.modes.map((m) => ({ ...m, paddingRem: 1 })),
    }),
  )
})
test('Spacing comparisons show all modes and measurements without view selectors', () => {
  for (const data of [rel, inset]) {
    const html = renderToStaticMarkup(createElement(SpacingComparison, data))
    assert.doesNotMatch(html, /<(button|input|select)\b|role="tab"/)
    assert.equal(html.match(/<figure>/g)?.length, data.modes.length)
    for (const mode of data.modes)
      assert(html.includes('<figcaption>' + mode.label + '</figcaption>'))
  }
  const html = renderToStaticMarkup(createElement(SpacingComparison, rel))
  assert.equal(html.match(/class="sc-topic"/g)?.length, 4)
  assert.equal(html.match(/class="sc-value"/g)?.length, 4)
  assert.match(html, /<span>5 px<\/span>/)
  assert.match(html, /<span>40 px<\/span>/)
})
