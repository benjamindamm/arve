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

test('Width comparison shares one form and spacing rule across both widths', () => {
  for (const [referencePx, mode] of [
    [16, rel.modes[1]],
    [20, rel.modes[0]],
  ] as const) {
    const data: Relations = {
      ...rel,
      referencePx,
      revision: '1.1.0',
      modes: [mode],
    }
    assert.equal(spacingIssue(data), undefined)
    const html = renderToStaticMarkup(createElement(SpacingComparison, data))
    assert.match(html, /sc-narrow/)
    assert.match(html, /sc-wide/)
    assert.doesNotMatch(html, /<(iframe|button|input|select)\b|role="tab"/)
    assert.equal(html.match(/class="sc-example"/g)?.length, 2)
    assert.equal(html.match(/Langer Text/g)?.length, 2)
    assert.ok(html.includes(measure(mode.topicRem, referencePx)))
    assert.match(arveRegistry.semanticText(data) ?? '', /Freiraum/)
    assert.ok(spacingIssue({ ...data, modes: rel.modes }))
    assert.ok(spacingIssue({ ...data, revision: '1.0.0' }))
    assert.ok(spacingIssue({ ...data, modes: [] }))
  }
  assert.ok(spacingIssue({ ...inset, revision: '1.1.0' }))
})

test('stack comparison preserves the same row spacing and reserves the rest below the group',()=>{
  for(const label of ['Ertrag','Termin']){
    const data:Inset={...inset,blockName:'stack-space',items:[{label,value:'12. Mai'},{label:'B',value:'13. Mai'}],modes:[{label:'Offen',paddingRem:0},{label:'Abgesetzt',paddingRem:1}]}
    const html=renderToStaticMarkup(createElement(SpacingComparison,data))
    assert.equal(html.split(label).length,3)
    assert.equal(html.split('class="sc-spare"').length,3)
    assert.match(html, /--sc-inset:1rem/)
    assert.match(html, /Miss den Innenabstand oben und unten/)
    assert.doesNotMatch(html, /class="sc-box" style="padding:/)
    assert.equal(html.split('data-outline="true"').length,2)
    const targets=[...html.matchAll(/class="sc-jump" href="#([^"]+)"/g)].map(([,id])=>id)
    assert.equal(new Set(targets).size,2)
    for (const mode of data.modes) assert.ok(html.includes('aria-label="Direkt zu «B» · '+mode.label+'"'))
    for (const id of targets) assert.ok(html.includes('<h3 id="'+id+'" tabindex="-1">B</h3>'))
    assert.equal(html.split('height:'+data.outerRem+'rem').length,3)
    assert.doesNotMatch(html,/<button|role="tab"/)
  }
})
