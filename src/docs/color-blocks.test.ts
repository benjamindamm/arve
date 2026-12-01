import {test} from 'node:test'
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
