import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {ComponentSpecimen} from './component-specimen'
import {componentSpecimenIssue,componentSpecimenText,type ComponentSpecimenData} from './component-specimen-data'
import {pageSections} from './mcp-model'
export const specimen:ComponentSpecimenData={blockType:'componentSpecimen',title:'Eigene Feldzustände',kind:'input',axis:'states',recipe:{minHeightRem:2.75,paddingXRem:.75,paddingYRem:.5,radiusRem:.375,fontSizeRem:1,maxWidthRem:36,ringWidthPx:3,ringOffsetPx:2,background:'#FFFFFF',foreground:'#24342F',border:'#66786F',focus:'#6336B3',error:'#A82F32',hoverBorder:'#24342F'},samples:[{title:'Fehler mit Fokus',variant:'Standard',state:'invalid-focus',label:'Ausstattung',value:'',error:'Bitte benennen.'},{title:'Nicht verfügbar',variant:'Standard',state:'disabled',label:'Ausstattung',reason:'Erst einen Antragstyp wählen.'}]}
test('axes, semantics and unsafe styling are validated before publication/import',()=>{
 assert.equal(componentSpecimenIssue(specimen),undefined)
 for(const change of [{axis:'variants'},{recipe:{...specimen.recipe,focus:'red;position:fixed'}},{recipe:{...specimen.recipe,minHeightRem:NaN}},{samples:[{...specimen.samples[0],error:''}]},{samples:[{...specimen.samples[1],reason:''}]},{kind:'button',samples:[{...specimen.samples[0],state:'readonly'}]},{samples:[specimen.samples[0],{...specimen.samples[1],variant:'Andere'}]},{samples:[{...specimen.samples[0],paddingXRem:1}]}])assert(componentSpecimenIssue({...specimen,...change}))
 assert.equal(componentSpecimenIssue({...specimen,axis:'variants',samples:[{...specimen.samples[0],state:'rest'},{...specimen.samples[0],state:'rest',variant:'Kompakt',minHeightRem:2}]}),undefined)
})
test('forced states are inert, accessible equivalents retain error/reason, and focus coexists with error',()=>{
 const html=renderToStaticMarkup(createElement(ComponentSpecimen,specimen))
 assert.match(html,/inert="" aria-hidden="true"/);assert.match(html,/cprobe-invalid cprobe-focus/);assert.match(html,/--cprobe-ringWidthPx:3px/);assert.match(html,/Bitte benennen/);assert.match(html,/Erst einen Antragstyp/);assert.match(html,/disabled=""/)
})
test('progressive MCP keeps values and collapsed states without asserting framework availability',()=>{
 const b={...specimen,samples:[...specimen.samples,...specimen.samples,...specimen.samples]}
 const html=renderToStaticMarkup(createElement(ComponentSpecimen,b));assert.match(html,/Weitere 2 Proben/)
 const text=componentSpecimenText(b);assert.equal(pageSections({content:[b]})[0].text,text)
 for(const expected of ['#6336B3','minHeightRem: 2.75','Fehler mit Fokus','Nicht verfügbar','kein Nachweis einer Bibliotheksimplementierung'])assert(text.includes(expected))
})
