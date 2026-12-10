import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFile} from 'node:fs/promises'
import {bootstrapEditorialPages,examplePackage} from './content/bootstrap-editorial'
import {reviseBootstrapReference} from './revise-bootstrap-reference'
import {validateBootstrap} from './lib/bootstrap-format'
import {validatePageStructure} from '../src/docs/page-structure-validation'
import {layoutSpecimenIssue} from '../src/docs/layout-specimen-data'
import {componentSpecimenIssue} from '../src/docs/component-specimen-data'
import {loadPackagesFromEnv,resolvePackageBinding} from '../src/modules/package-intake'
const snapshot=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
const seed=snapshot.systems.find((s:any)=>s.system.slug==='bootstrap')
const manifest=JSON.parse(await readFile(`extension-packages/${examplePackage.packageId}/${examplePackage.packageVersion}/manifest.json`,'utf8'))

test('authored reference covers every existing page exactly once and keeps other systems',()=>{
 assert.equal(bootstrapEditorialPages.length,51)
 assert.equal(new Set(bootstrapEditorialPages.map(p=>p.slug)).size,51)
 const before=structuredClone(snapshot),revised=reviseBootstrapReference(snapshot)
 assert.deepEqual(snapshot,before,'Source mutated')
 assert.deepEqual(revised.systems.filter((s:any)=>s.system.slug!=='bootstrap'),snapshot.systems.filter((s:any)=>s.system.slug!=='bootstrap'))
 assert.deepEqual(revised,reviseBootstrapReference(revised),'Rebuild must be idempotent')
 assert.deepEqual(revised,snapshot,'Committed seed drifted from authored pages; run reference:revise-bootstrap -- --apply')
 validateBootstrap(revised)
 for(const original of seed.pages){const page=revised.systems.find((s:any)=>s.system.slug==='bootstrap').pages.find((p:any)=>p.slug===original.slug);for(const key of ['slug','parent','structureRole','chapterRole','pathMode','component','_status'])assert.deepEqual(page[key],original[key])}
})

test('pages carry exact source links, differentiated sections and appropriate skill bindings',()=>{
 for(const page of seed.pages){
  assert.deepEqual(validatePageStructure(page).errors,[],page.slug)
  assert.equal(page.editorialStatus,'review')
  assert.equal(page.template.notes,'')
  assert(page.externalLinks.length>=2,page.slug)
  assert(page.externalLinks.some((l:any)=>l.url.includes('/v5.3.9/')),page.slug)
  if(page.pageType!=='overview'){assert.equal(page.authoringSkillMode,'override');assert.match(page.authoringSkill,/^arve-/)}
  const texts=Object.values(page.template[page.pageType]).filter((s:any)=>typeof s==='string'&&s.trim()) as string[]
  assert.equal(new Set(texts).size,texts.length,`Duplicate sections in ${page.slug}`)
  assert(!/Überarbeitet aus|Beispielorigin|zweites Referenzsystem/.test(JSON.stringify(page.template)),page.slug)
 }
})

test('non-overview pages contain portable visual material in a real section',async()=>{
 const packages=await loadPackagesFromEnv()
 for(const page of seed.pages.filter((p:any)=>p.pageType!=='overview')){
  assert(page.content.length,page.slug)
  for(const block of page.content){
   assert(page.template[page.pageType][block.sectionKey],`Invisible section block: ${page.slug}/${block.sectionKey}`)
   assert.match(block.blockId,/^[a-f0-9-]{36}$/)
   if(block.blockType==='layoutSpecimen')assert.equal(layoutSpecimenIssue(block),undefined,page.slug)
   if(block.blockType==='componentSpecimen')assert.equal(componentSpecimenIssue(block),undefined,page.slug)
   if(block.blockType==='extensionExample'){
    assert.equal(resolvePackageBinding(packages,block).state,'enabled',`Unregistered example: ${page.slug}`)
    const registered=packages.find(p=>p.manifest.id===block.packageId&&p.manifest.version===block.packageVersion)!
    assert(registered.manifest.entries.some((e:any)=>e.id===block.entryId),page.slug)
    assert(block.alternativeText.length>100,`Missing useful alternative: ${page.slug}`)
    if(block.packageId===examplePackage.packageId)await readFile(`examples/bootstrap-handbook-examples/site/entries/${block.entryId}.html`)
    else await readFile('examples/loading-patterns/src/main.tsx')
   }
  }
 }
})

test('counterexamples keep carousel control and field semantics aligned with prose',async()=>{
 const read=(id:string)=>readFile(`examples/bootstrap-handbook-examples/site/entries/${id}.html`,'utf8')
 const carousel=await read('carousel')
 assert(carousel.includes('id="carousel-cycle"'))
 assert(!carousel.includes('data-bs-ride="carousel"'),'No unsolicited autoplay')
 assert((await read('form-control')).includes('aria-invalid="true"'))
 assert((await read('navs-tabs')).includes('role="tabpanel" tabindex="0"'))
 const behavior=await readFile('examples/bootstrap-handbook-examples/site/handbook.js','utf8')
 assert(behavior.includes("event.key === 'Escape'"))
 assert(behavior.includes("motion.addEventListener('change'"))
 assert(behavior.includes('if(busy||uncertain)return'))
 assert(behavior.includes('query=byId(\'search-query\').value.trim()'))
})


test('portable catalogue categories resolve to the same groups in the published read model',async()=>{
 const {snapshotData}=await import('../src/docs/snapshot-data')
 const categories=await snapshotData.catalogueCategories()
 for(const system of await snapshotData.systems()){
  const source=snapshot.systems.find((s:any)=>s.system.slug===system.slug)
  for(const page of await snapshotData.pages(system)){
   const expected=source.pages.find((p:any)=>p.slug===page.slug).catalogue?.category
   if(!expected)continue
   const category=categories.find(c=>c.id===(page as any).catalogue?.category)
   assert.equal(category?.key,expected,system.slug+'/'+page.slug)
  }
 }
})
