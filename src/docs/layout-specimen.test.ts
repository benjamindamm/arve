import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {LayoutSpecimen} from './layout-specimen'
import {layoutSpecimenIssue,layoutSpecimenText,hasNarrowLayout,type LayoutSpecimenData} from './layout-specimen-data'
import {pageSections} from './mcp-model'
const b:LayoutSpecimenData={blockType:'layoutSpecimen',title:'Eigene Anordnung',arrangement:'main-sidebar',containerMaxRem:75,gapRem:3,mainMinRem:35,sidebarRem:20,breakpointRem:58,narrowGapRem:2,regions:[{role:'main',label:'Antrag',content:'Bedarf beschreiben',actionLabel:'Senden'},{role:'aside',label:'Ablauf',content:'Prüfung folgt'}]}
test('layout constraints reject contradictory geometry, roles and reading order',()=>{
  assert.equal(layoutSpecimenIssue(b),undefined);assert(hasNarrowLayout(b))
  assert.equal(layoutSpecimenIssue({...b,regions:[{role:'header',label:'Nur ein Titel'},...b.regions]}),undefined)
  assert(layoutSpecimenIssue({...b,regions:[{...b.regions[0],content:undefined},b.regions[1]]}))
  for(const change of [{breakpointRem:57},{containerMaxRem:50},{regions:[...b.regions].reverse()},{regions:[b.regions[1]]},{arrangement:'grid',columns:4.5},{narrowGapRem:null}])assert(layoutSpecimenIssue({...b,...change}))
  assert.equal(layoutSpecimenIssue({...b,showNarrow:false,breakpointRem:null,narrowGapRem:null}),undefined)
})
test('an omitted sidebar produces no placeholder and no redundant narrow comparison',()=>{
  const one={...b,regions:[b.regions[0]]}
  assert(!hasNarrowLayout(one))
  const html=renderToStaticMarkup(createElement(LayoutSpecimen,one))
  assert(!html.includes('layout-region-aside'));assert(!html.includes('Schmale Anordnung'));assert(!html.includes('<button'))
  const full=renderToStaticMarkup(createElement(LayoutSpecimen,b))
  assert.match(full,/52fr/);assert.match(full,/20fr/);assert.match(full,/58 rem/)
  assert.equal((full.match(/Senden/g)??[]).length,2)
})
test('grid has a configurable column count and variable rows; other families stay reusable',()=>{
  const regions=Array.from({length:5},(_,i)=>({role:'card' as const,label:'Eintrag '+i,content:'Eigene Information'}))
  const grid={...b,arrangement:'grid' as const,columns:4,narrowColumns:1,regions}
  assert.equal(layoutSpecimenIssue(grid),undefined)
  const html=renderToStaticMarkup(createElement(LayoutSpecimen,grid))
  assert.match(html,/repeat\(4/);assert.equal((html.match(/layout-region-card/g)??[]).length,10)
  assert.equal(layoutSpecimenIssue({...b,arrangement:'single',singleMaxRem:36,regions:[b.regions[0]]}),undefined)
  assert.equal(layoutSpecimenIssue({...b,arrangement:'sections',regions:[{role:'section',label:'Abschnitt',content:'Text'}]}),undefined)
})
test('progressive reads retain exact dimensions, content, action and scope',()=>{
  const text=layoutSpecimenText(b)
  assert.match(text,/Hauptinhalt mindestens 35 rem/);assert.match(text,/Zusatzinfos 20 rem/);assert.match(text,/Umbruch bei 58 rem/)
  assert.match(text,/Antrag → Ablauf/);assert.match(text,/Vorgesehene Aktion: Senden/);assert.match(text,/keine massstäbliche/)
  assert.equal(pageSections({content:[b]})[0].text,text)
})
