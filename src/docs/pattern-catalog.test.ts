import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {filterPatterns,patternCatalog} from './pattern-catalog'
const seed=JSON.parse(readFileSync('scripts/content/handbook-snapshot.json','utf8'))
const page=seed.systems.flatMap((system:any)=>system.pages).find((page:any)=>page.presentation?.key==='arve.pattern-catalog')
const entries=patternCatalog(page.content)
test('catalogue keeps every published observation, its exact steps, and its boundaries',()=>{
  const blocks=page.content.filter((block:any)=>block.blockType==='workflowStudy')
  assert.equal(entries.length,28)
  assert.equal(new Set(entries.map(entry=>entry.id)).size,28)
  for(const entry of entries){
    const source=blocks.find((block:any)=>block.blockName===entry.id)
    assert.deepEqual(entry.steps,source.steps)
    assert.equal(entry.observations,source.source)
    assert.equal(entry.status,'candidate')
  }
})
test('search combines terms and category without promoting research notes into rules',()=>{
  assert.equal(filterPatterns(entries,'UX-001')[0].id,'UX-001')
  assert.ok(filterPatterns(entries,'auswahlen').length>0)
  assert.ok(filterPatterns(entries,'filter finden').every(entry=>entry.category==='Finden'))
  for(const category of new Set(entries.map(entry=>entry.category)))assert.deepEqual(filterPatterns(entries,'',category),entries.filter(entry=>entry.category===category))
  assert.deepEqual(filterPatterns(entries,'fremder-unbekannter-begriff'),[])
  assert.deepEqual(filterPatterns(entries,''),entries)
  assert.deepEqual(filterPatterns(entries,entries[0].observations),[])
})
