import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {addLoadingPages} from './add-loading-pages'
import {loadingSeedPage} from './content/loading-pages'
import {validateBootstrap} from './lib/bootstrap-format'
import {validatePageStructure} from '../src/docs/page-structure-validation'
import {loadPackagesFromEnv,resolvePackageBinding} from '../src/modules/package-intake'
const snapshot=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
test('loading reference restores one page, preserves the rest and is reproducible',()=>{
 const previous=structuredClone(snapshot)
 for(const seed of previous.systems)seed.pages=seed.pages.filter((p:any)=>p.slug!==seed.system.slug+'-laden-und-fortschritt')
 const next=addLoadingPages(previous)
 assert.equal(next.systems.reduce((sum:number,s:any)=>sum+s.pages.length,0)-previous.systems.reduce((sum:number,s:any)=>sum+s.pages.length,0),1)
 for(const seed of previous.systems){const result=next.systems.find((s:any)=>s.system.slug===seed.system.slug);assert.deepEqual(result.pages.filter((p:any)=>p.slug!==seed.system.slug+'-laden-und-fortschritt'),seed.pages)}
 assert.deepEqual(next,addLoadingPages(next));assert.deepEqual(next,snapshot)
 validateBootstrap(next)
})
test('the reference uses the loading skill, canonical fields and resolvable isolated examples',async()=>{
 const packages=await loadPackagesFromEnv()
  const page=loadingSeedPage()
  assert.deepEqual(validatePageStructure(page).errors,[])
  assert.equal(page.authoringSkill,'arve-loading-handbook')
  assert.equal(page.parent,'shadcn-patterns');assert.equal(page.pathMode,'chapter')
  assert.equal(page.editorialStatus,'checked')
  const examples=page.content.filter((block:any)=>block.blockType==='extensionExample')
  assert.deepEqual(examples.map((block:any)=>block.props.part),['loading','transfer','service'])
  for (const block of examples) assert.equal(resolvePackageBinding(packages, block).state, 'enabled')
})
