import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement, type ComponentProps } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { DecisionStudy, supportsDecision } from './decision-studies'

type Study = ComponentProps<typeof DecisionStudy>
const rows: Study['steps'] = [
  { key: 'head', title: 'Tag', description: 'Stück', next: 'Frist', tone: 'normal' },
  { key: 'one', title: 'Mo', description: '40', next: '1', tone: 'normal' },
  { key: 'two', title: 'Di', description: '42', next: '2', tone: 'normal' },
  { key: 'five', title: 'Fr', description: '33', next: '5', tone: 'attention' },
]
function render(blockName: string, steps = rows) {
  assert.ok(supportsDecision(blockName))
  return renderToStaticMarkup(
    createElement(DecisionStudy, {
      blockType: 'workflowStudy',
      blockName,
      title: 'Auswertung',
      summary: 'Aktuelle Woche',
      caption: 'Messwerte',
      source: 'Probe',
      steps,
    }),
  )
}
test('time is proportional and a missing interval does not get a connecting segment', () => {
  const chart = render('timeline-gap')
  assert.equal(chart.match(/class="ds-point"/g)?.length, 3)
  assert.match(chart, /left:28%/)
  assert.equal(chart.match(/stroke-width="2"/g)?.length, 1)
  assert.match(chart, /<th scope="row">Fr<\/th><td>33<\/td>/)
  assert.equal(render('timeline-width').match(/class="ds-point"/g)?.length, 6)
})
test('invalid data keeps readable values and never produces a fictitious point', () => {
  const html = render('timeline-table', [rows[0], rows[1], { ...rows[2], description: 'Unbekannt' }])
  assert.doesNotMatch(html, /NaN|<svg/)
  assert.match(html, /Unbekannt/)
})
test('cards and rows share one dataset and need no view controls', () => {
  const html = render('cards-table')
  assert.equal(html.match(/>Mo</g)?.length, 2)
  assert.doesNotMatch(html, /button|role="tab"/)
  assert.match(html, /<th scope="col">Frist/)
})
test('colour remains attached to each item after filtering and reordering', () => {
  const html = render(
    'legend-order',
    rows.slice(1).map((s, i) => ({ ...s, next: ['#112233', '#abcdef', 'bogus'][i] })),
  )
  assert.equal(html.match(/#112233/g)?.length, 2)
  assert.equal(html.match(/Fr · 33/g)?.length, 1)
  assert.doesNotMatch(html, /bogus/)
  assert.ok(html.lastIndexOf('#abcdef') < html.lastIndexOf('#112233'))
})
test('single values and unknown data never suggest a trend', () => {
  const snapshot = { tone: 'normal' as const, key: 'snapshot', title: 'Stand', next: '80 Stück', description: '15. Mai' }
  const line = { tone: 'normal' as const, key: 'line', title: 'AccountHistoryChart', description: 'Mehrere Messungen' }
  const interval = { tone: 'normal' as const, key: 'interval', title: 'Spanne', description: 'Vier Beobachtungen' }
  const html = render('chart-choice', [snapshot, line, interval])
  assert.match(html, /Account<wbr\/?>History<wbr\/?>Chart/)
  assert.match(html, /class="ds-snapshot">80 Stück<\/span>/)
  assert.equal(html.match(/<svg/g)?.length, 2)
  assert.doesNotMatch(render('chart-choice', [{ ...snapshot, next: null }, ...rows]), /<svg|ds-snapshot/)
  assert.match(render('chart-choice', [{ ...snapshot, next: null }]), /15. Mai/)
})
test('variants are independent of system names and fall back to the default workflow', () => {
  for (const name of [
    'area-dates',
    'value-pairs',
    'result-history',
    'status-pairs',
    'flex-spacing',
    'chart-choice',
  ]) {
    assert.match(render(name), /Aktuelle Woche/)
  }
  assert.equal(supportsDecision('unknown'), false)
})
test('filtering keeps the full scale, even when the highest value disappears',()=>{
  const entries=rows.slice(1).map((r,i)=>({...r,description:['10','12','20'][i],next:'#224466'}))
  const html=render('legend-order',entries)
  assert.equal(html.match(/width:50%/g)?.length,2)
  assert.equal(html.match(/width:100%/g)?.length,1)
  assert.doesNotMatch(render('legend-order',[...entries,{...rows[0],description:'Titel'}]),/ds-swatch-bar/)
  assert.doesNotMatch(render('legend-order',[{...rows[0],description:'0'}]),/NaN|ds-swatch-bar/)
  assert.match(render('timeline-gap'),/<table aria-label="Auswertung">/)
})
