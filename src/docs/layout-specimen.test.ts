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
test('both layouts show the same regions, content and actions without a names-only fallback',()=>{
  const html=renderToStaticMarkup(createElement(LayoutSpecimen,b))
  const views=Array.from(html.matchAll(/<figure\b.*?<\/figure>/gs),m=>m[0])
  assert.equal(views.length,2)
  for(const view of views){
    assert.doesNotMatch(view,/layout-mobile-caption/)
    for(const region of b.regions){
      for(const value of [region.label,region.content,region.actionLabel]){
        if(value)assert(view.includes(value))
      }
    }
  }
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

test('collection comparison uses one dataset for both lists, the table and the selected detail',()=>{
  const sample:LayoutSpecimenData={
    blockType:'layoutSpecimen',blockName:'collection-comparison',arrangement:'sections',
    title:'Positionen finden',containerMaxRem:60,gapRem:1,regions:[
      {role:'header',label:'Position',content:'Kategorie'},
      {role:'section',label:'Nord',content:'Aktien'},
      {role:'section',label:'Süd',content:'Anleihen'},
      {role:'footer',label:'Süd',content:'Laufzeit bis 2028'}
    ]
  }
  assert.equal(layoutSpecimenIssue(sample),undefined)
  const render=(data:LayoutSpecimenData)=>renderToStaticMarkup(createElement(LayoutSpecimen,data))
  const html=render(sample)
  assert.equal(html.match(/>Nord</g)?.length,3)
  assert.equal(html.match(/>Süd</g)?.length,4)
  assert.match(html,/aria-current="true">Süd/)
  assert.match(html,/<th scope="col">Kategorie/)
  assert.doesNotMatch(html,/button|<select|<input/)
  assert.match(layoutSpecimenText(sample),/Süd.*Anleihen/)
  assert.match(layoutSpecimenText(sample),/Laufzeit bis 2028/)
  const other=render({...sample,blockName:'ordinary-sections'})
  assert.doesNotMatch(other,/collection-comparison/)
  const missing=render({...sample,regions:sample.regions.map(r=>r.role==='footer'?{...r,label:'West'}:r)})
  assert.doesNotMatch(missing,/aria-current/)
  assert.match(missing,/Laufzeit bis 2028/)
})

test('optional navigation rail measures usable space and stacks the same content on narrow screens',()=>{
  for(const [name,title] of [['Depot','Wert'],['Projekte','Status']]){
    const frame:LayoutSpecimenData={...b,blockName:'navigation-frame',containerMaxRem:58,sidebarRem:14,gapRem:1.5,mainMinRem:27,breakpointRem:42.5,regions:[
      {role:'navigation',label:name,content:'Übersicht und Details'},
      {role:'main',label:title,content:'Stand 12. Mai'}
    ]}
    assert.equal(layoutSpecimenIssue(frame),undefined)
    const html=renderToStaticMarkup(createElement(LayoutSpecimen,frame))
    assert.match(html,/Navigation seitlich/)
    assert.match(html,/Bei voller Breite übrig/)
    assert.match(html,/14fr.+42.5fr/)
    assert.equal((html.match(/Übersicht und Details/g)??[]).length,2)
    assert.equal((html.match(/Stand 12. Mai/g)??[]).length,2)
    assert.match(layoutSpecimenText(frame),/Bei voller Breite bleiben 42,5 rem/)
    assert.match(layoutSpecimenText(frame),/Navigation vor dem Hauptinhalt/)
    for(const change of [{breakpointRem:42},{sidebarRem:null},{regions:[...frame.regions,b.regions[1]]},{regions:[frame.regions[1]]}]){
      assert(layoutSpecimenIssue({...frame,...change}))
    }
    assert(!hasNarrowLayout({...frame,blockName:'normal'}))
    assert(!hasNarrowLayout({...frame,showNarrow:false}))
  }
})

test('a grid compares only the weight of its first card, including the last incomplete row',()=>{
  for(const name of ['Depot','Projekt']){
    const d:LayoutSpecimenData={blockType:'layoutSpecimen',blockName:'grid-priorities',title:'Rang',arrangement:'grid',columns:3,containerMaxRem:46,gapRem:1,showNarrow:false,regions:Array.from({length:5},(_,k)=>({role:'card',label:name+' '+k,content:'Mai',actionLabel:'Detail '+k}))}
    assert.equal(layoutSpecimenIssue(d),undefined)
    const html=renderToStaticMarkup(createElement(LayoutSpecimen,d))
    assert.equal((html.match(/<li>/g)??[]).length,10)
    assert.equal(html.split(name+' 4').length,3)
    assert.doesNotMatch(html,/button|<select|role="tab"/)
    assert.match(layoutSpecimenText(d),/zwei Spalten/)
    assert.doesNotMatch(renderToStaticMarkup(createElement(LayoutSpecimen,{...d,blockName:null})),/data-priority/)
  }
})

test('a sketch at the exact breakpoint does not suggest an upper limit for the product',()=>{
  const at={...b,containerMaxRem:58}
  const html=renderToStaticMarkup(createElement(LayoutSpecimen,at))
  assert.match(html,/Breite der Skizze/)
  assert.doesNotMatch(html,/Container maximal/)
  assert.match(layoutSpecimenText(at),/Breite der Skizze 58 rem/)
  assert.match(layoutSpecimenText(b),/Maximaler Container 75 rem/)
})
