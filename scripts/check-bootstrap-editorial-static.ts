/** Read the generated HTML, not serialized React payloads: all authored page
 * sections must actually be present in the portal, even behind catalogue details. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {parse} from 'parse5'
import {snapshotData} from '../src/docs/snapshot-data'
import {pagePath} from '../src/docs/systems'
import {readTemplate} from '../src/docs/page-templates'

function textOf(node:any):string{
 if(['script','style','template'].includes(node.tagName))return ''
 if(node.nodeName==='#text')return node.value
 return (node.childNodes??[]).map(textOf).join(' ')
}
function mainOf(node:any):any{
 if(node.tagName==='main')return node
 for(const child of node.childNodes??[]){const main=mainOf(child);if(main)return main}
}
const normalize=(text:string)=>text.replace(/\s+/g,' ').trim()
const root=path.resolve('.runtime/static-site/out')
const systems=await snapshotData.systems()
let pagesChecked=0,sectionsChecked=0,cataloguesChecked=0,examplesChecked=0
for(const system of systems){
 const pages=await snapshotData.pages(system)
 for(const page of pages){
  const catalogue=page.presentation?.key==='arve.component-catalogue'
  if(system.slug!=='bootstrap'&&!catalogue&&page.authoringSkill!=='arve-loading-handbook')continue
  const href=page.id===system.home?`/systems/${system.slug}`:pagePath(system.slug,page,pages)
  const html=await readFile(path.join(root,href,'index.html'),'utf8')
  const main=mainOf(parse(html));assert(main,href)
  const text=normalize(textOf(main))
  if(system.slug==='bootstrap'||page.authoringSkill==='arve-loading-handbook'){
   const frames:{src:string;sandbox:string}[]=[]
   const collect=(node:any)=>{if(node.tagName==='iframe')frames.push({src:node.attrs?.find((a:any)=>a.name==='src')?.value??'',sandbox:node.attrs?.find((a:any)=>a.name==='sandbox')?.value??''});for(const child of node.childNodes??[])collect(child)}
   collect(main)
   for(const block of page.content??[])if(block.blockType==='extensionExample'){
    assert.equal((block as any).exampleState,'enabled',href+' unavailable bundled example')
    assert(frames.some(({src})=>src.includes(`/examples/${block.packageId}/${block.packageVersion}/`)&&new URL(src,'https://static.invalid').searchParams.get('entry')===block.entryId),href+' missing actual example frame')
    assert(frames.find(({src})=>new URL(src,'https://static.invalid').searchParams.get('entry')===block.entryId)?.sandbox.split(/\s+/).includes('allow-forms'),href+' local form handlers blocked by sandbox')
    examplesChecked++
   }
  }
  if(page.id===system.home){assert(text.includes(normalize(page.homeTemplate?.intro??'')),href+' intro');assert(text.includes(normalize(page.homeTemplate?.heading??'')),href+' heading')}
  else for(const section of readTemplate(page.pageType,page.template)){assert(text.includes(normalize(section.text)),href+' missing rendered section '+section.key);sectionsChecked++}
  if(catalogue&&system.slug==='bootstrap'){for(const label of ['Werte auswählen','Eingaben & Aktionen','Daten darstellen','Rückmeldung geben','Orientieren & öffnen'])assert(text.includes(label),href+' missing task group '+label);assert(!text.includes('Weitere Komponenten'),href+' all shipped components must have a known group')}
  if(catalogue){assert(text.includes('Was möchtest du gestalten?'),href+' catalogue search');assert(text.includes('Hinweise zu Einsatz und Quellen'),href+' retained guidance');cataloguesChecked++}
  pagesChecked++
 }
}
assert(pagesChecked>=51)
assert.equal(cataloguesChecked,2,'Validate the shared catalogue with both shipped systems')
assert.equal(examplesChecked,42)
console.log(JSON.stringify({status:'PASS',pages:pagesChecked,sections:sectionsChecked,catalogues:cataloguesChecked,examples:examplesChecked,check:'rendered HTML without React script payloads'}))
