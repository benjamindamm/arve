import {test} from 'node:test'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {ContrastComparison} from './color-blocks'
import assert from 'node:assert/strict'
import {pairAssessment,colorBlockText,type ContrastPair} from './color-block-data'
import {pageSections} from './mcp-model'
const pair:ContrastPair={label:'Normaler Text',preview:'text',foregroundName:'Text',foreground:'#000000',backgroundName:'Fläche',background:'#FFFFFF',target:4.5}
test('contrast blocks use current colors and unrounded ratios; no target means no pass',()=>{
  assert.equal(pairAssessment(pair).ratio,21)
  assert.equal(pairAssessment({...pair,foreground:'#777777',target:4.48}).meetsTarget,false)
  assert.equal(pairAssessment({...pair,target:null}).meetsTarget,null)
  assert.equal(pairAssessment({...pair,foreground:'var(--text)'}).ratio,null)
  assert.equal(pairAssessment({...pair,foreground:'#FFFFFF'}).meetsTarget,false)
})
test('progressive reads retain own colors, use, target, calculated result and limits',()=>{
  const block={blockType:'contrastComparison' as const,title:'Eigene Paare',pairs:[{...pair,context:'Nur opaker Text auf dieser Fläche'}],source:'Lokaler Entwurf'}
  const text=colorBlockText(block)
  assert.match(text,/#000000/);assert.match(text,/21,00:1/);assert.match(text,/4,5:1/);assert.match(text,/Ziel erreicht/);assert.match(text,/Nur opaker Text/)
  assert.equal(pageSections({content:[block]})[0].text,text)
  assert.match(colorBlockText({...block,pairs:[{...pair,target:null}]}),/Ziel noch offen/)
  const palette={blockType:'colorPalette' as const,title:'Eigene Palette',colors:[{name:'Tinte',value:'#123456',token:'text.strong',usage:'Lesetext'}]}
  assert.match(pageSections({content:[palette]})[0].text,/Tinte · #123456 · text.strong · Lesetext/)
})

import {gradientEndpoints} from './color-block-data'
test('the gradient uses only explicitly paired endpoints, with the same foreground and text',()=>{
  for (const [foreground,start,end,sample] of [['#171717','#ffffff','#262626','Name'],['#002331','#33ee66','#123123','Kurs']]) {
    const left={...pair,foreground,sample,background:start},right={...left,background:end}
    const valid={blockName:'contrast-gradient',pairs:[left,right]}
    assert.deepEqual(gradientEndpoints(valid),{start,end,foreground,sample})
    assert.equal(gradientEndpoints({...valid,blockName:null}),undefined)
    for(const altered of [{foreground:'#444444'},{sample:'Titel'},{preview:'boundary' as const},{background:'red'}]){
      assert.equal(gradientEndpoints({...valid,pairs:[left,{...right,...altered}]}),undefined)
    }
    assert.equal(gradientEndpoints({...valid,pairs:[left]}),undefined)
  }
})

test('a named information contour works across palettes without a symbol font or leaking its marker', () => {
  for(const [foreground,background] of [['#223344','#FAFAFA'],['#EEEEDD','#203040']]){
    const icon:ContrastPair={...pair,label:'Hinweis',foreground,background,preview:'boundary',sample:':info:',target:3}
    const block={blockType:'contrastComparison' as const,title:'Eigene Paare',pairs:[icon]}
    const html=renderToStaticMarkup(createElement(ContrastComparison,block))
    assert.match(html,/<svg[^>]+stroke="currentColor"/)
    assert.ok(html.includes('color:'+foreground+';background-color:'+background))
    assert.match(html,/<dt>Symbol<\/dt>/)
    assert.match(html,/Information im Kreis/)
    assert.match(colorBlockText(block),/Hinweis · Symbol · .*Information im Kreis/)
    assert.doesNotMatch(html+colorBlockText(block),/:info:/)
    for(const unmarked of [{...icon,sample:null},{...pair,sample:':info:'}]){
      const fallback=renderToStaticMarkup(createElement(ContrastComparison,{...block,pairs:[unmarked]}))
      assert.doesNotMatch(fallback,/<svg|Information im Kreis/)
      assert.ok(fallback.includes(unmarked.sample??'contrast-pair-boundary'))
    }
  }
})
