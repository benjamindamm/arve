import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement, type ComponentProps} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {WorkflowDecision} from './workflow-decisions'

const study:ComponentProps<typeof WorkflowDecision>={
  blockType:'workflowStudy',blockName:'field-errors',title:'Position bearbeiten',
  summary:'Prüfe die Angaben.',caption:'Fokusprobe',source:'Beispieldaten',
  steps:[
    {key:'quantity',title:'Stückzahl',description:'Gib eine ganze Zahl ein.',next:'3,5',tone:'attention'},
    {key:'currency',title:'Währung',description:'Gib die Währung an.',tone:'attention'}
  ]
}
test('each error link targets its own labelled field and correction, even with multiple studies',()=>{
  const html=renderToStaticMarkup(createElement('main',null,createElement(WorkflowDecision,study),createElement(WorkflowDecision,study)))
  const ids=Array.from(html.matchAll(/href="#([^"]+)"/g),match=>match[1])
  assert.equal(ids.length,4)
  assert.equal(new Set(ids).size,4)
  for(const [i,id] of ids.entries()){
    const step=study.steps[i%2]
    assert(html.includes(`<label for="${id}">${step.title}</label>`))
    assert(html.includes(`<input id="${id}"`))
    assert(html.includes(`aria-describedby="${id}-error"`))
    assert(html.includes(`<span id="${id}-error">${step.description}</span>`))
  }
  assert.match(html,/value="3,5"/)
  assert.equal(html.match(/aria-invalid="true"/g)?.length,4)
})
test('exit states stay visible together with row and column headings',()=>{
  const html=renderToStaticMarkup(createElement(WorkflowDecision,{...study,blockName:'exit-states',steps:[
    {key:'local',title:'Geändert',description:'Nur lokal',next:'Verwerfen bestätigen',tone:'attention'},
    {key:'saved',title:'Gesichert',description:'Im Entwurf',next:'Zurück',tone:'success'}
  ]}))
  assert.equal(html.match(/scope="col"/g)?.length,3)
  assert.equal(html.match(/scope="row"/g)?.length,2)
  assert.match(html,/Geändert.*Nur lokal.*Verwerfen bestätigen.*Gesichert.*Im Entwurf.*Zurück/)
  assert.doesNotMatch(html,/<button|<select|<details/)
})
