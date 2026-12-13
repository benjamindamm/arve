import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Pages} from '../collections/Pages'
import {uiContractsPlugin} from '../contracts/payload/plugin'
import {validateBootstrap} from '../../scripts/lib/bootstrap-format'
function named(fields:any[]):any[]{return fields.flatMap(f=>f.type==='tabs'?f.tabs.flatMap((t:any)=>named(t.fields)):!f.name&&f.fields?named(f.fields):[f])}
test('page presentation retains all document keys and keeps text and probes in order',()=>{
 const fields=named(Pages.fields),names=fields.map(f=>f.name)
 for(const name of ['title','summary','designSystem','parent','pageType','slug','order','content','template','homeTemplate','externalLinks','demo','publication','system','editorialStatus','editorialNote','editorialOwner'])assert.equal(names.filter(n=>n===name).length,1,name)
 const tabs=Pages.fields.find(f=>f.type==='tabs');assert(tabs?.type==='tabs')
 assert.deepEqual(tabs.tabs.map(t=>t.label),['Inhalt','Quellen und Beispiele','Einstellungen'])
 assert(named(tabs.tabs[0].fields).some(f=>f.name==='content'))
 const previews=named(tabs.tabs[1].fields).find(f=>f.name==='externalEmbedPreviews')
 assert.equal(previews.type,'ui')
 assert.equal(previews.admin.components.Field,'/src/admin/external-embed-preview#ExternalEmbedPreviews')
 const content=fields.find(f=>f.name==='content');assert.equal(content.blocks.length,21)
 assert(content.blocks.some((b:any)=>b.slug==='extensionExample'))
 assert(content.blocks.some((b:any)=>b.slug==='externalEmbed'))
 assert(content.blocks.find((b:any)=>b.slug==='externalEmbed').fields.some((f:any)=>f.name==='externalEmbedPreview'))
 assert.equal(content.blocks.find((b:any)=>b.slug==='componentSpecimen').admin.group,'Layouts und Komponenten')
})
test('optional connector fields land in sources, without duplicates or moved data paths',async()=>{
 const config=await uiContractsPlugin()({collections:[Pages]} as any)
 const fields=config.collections!.find(c=>c.slug==='pages')!.fields
 const tabs=fields.find(f=>f.type==='tabs');assert(tabs?.type==='tabs')
 const refs=named(tabs.tabs[1].fields).map(f=>f.name)
 assert(!named(Pages.fields).some(f=>f.name==='contract'))
 const again=await uiContractsPlugin()({collections:[Pages]} as any)
 assert.equal(named(again.collections![0].fields).filter(f=>f.name==='contract').length,1)
 assert(refs.includes('contract'));assert(refs.includes('contractPicker'));assert(refs.indexOf('contract')<refs.indexOf('demo'))
})
test('existing reference import survives unnamed editor wrappers unchanged',()=>{
 const raw=JSON.parse(readFileSync('scripts/content/handbook-snapshot.json','utf8'))
 const shadcn=[2,3].includes(raw.format)?raw.systems.find((entry:any)=>entry.system.slug==='shadcn'):{system:raw.system,pages:raw.pages,implementations:raw.implementations,contractRevision:raw.contractRevision}
 const source={format:1,sourceCommit:raw.sourceCommit,capturedAt:raw.capturedAt,contractRevision:shadcn.contractRevision,system:shadcn.system,pages:shadcn.pages,implementations:shadcn.implementations,media:raw.media}
 const value=validateBootstrap(source) as any
 assert.equal(value.pages.length,shadcn.pages.length)
 assert(value.pages.some((p:any)=>p.content?.length))
})

test('executable examples are scoped to a system and preserve old assignments',async()=>{
 const {demoOptions}=await import('../docs/demo-registry')
 assert.equal(demoOptions('shadcn').length,4)
 assert.deepEqual(demoOptions('werkraum'),[])
 assert.deepEqual(demoOptions(undefined),[])
 const legacy=demoOptions('werkraum','spartan-input')
 assert.equal(legacy.length,1);assert.equal(legacy[0].value,'spartan-input');assert.equal(legacy[0].isDisabled,true)
 assert.equal(demoOptions('shadcn','spartan-input').length,4)
})
test('approval control does not replace clarification notes or owner fields',()=>{
 const fields=named(Pages.fields)
 assert.equal(fields.find(f=>f.name==='editorialStatus').admin.components.Field,'/src/admin/editorial-status-field#EditorialStatusField')
 assert.equal(fields.find(f=>f.name==='editorialNote').type,'textarea')
 assert.equal(fields.find(f=>f.name==='editorialOwner').type,'text')
 assert.equal(fields.find(f=>f.name==='editorialNote').admin.components?.Field,undefined)
 assert.equal(fields.find(f=>f.name==='editorialOwner').admin.components?.Field,undefined)
})
