/** Rebuild only the authored Bootstrap reference; never connects to a database.
 * Preview: node --import tsx scripts/revise-bootstrap-reference.ts
 * Apply:   node --import tsx scripts/revise-bootstrap-reference.ts --apply */
import assert from 'node:assert/strict'
import {readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {bootstrapEditorialPages} from './content/bootstrap-editorial'
import {pageStructures} from '../src/docs/page-structure'
import {validatePageStructure} from '../src/docs/page-structure-validation'
import {validateBootstrap} from './lib/bootstrap-format'

export function reviseBootstrapReference(snapshot:any){
 const result=structuredClone(snapshot)
 const seed=result.systems.find((s:any)=>s.system.slug==='bootstrap')
 assert(seed,'Bootstrap reference missing')
 assert.deepEqual(seed.pages.map((p:any)=>p.slug).sort(),bootstrapEditorialPages.map(p=>p.slug).sort(),'Authored pages must cover the exact existing sitemap')
 const authored=new Map(bootstrapEditorialPages.map(p=>[p.slug,p]))
 seed.system.description='Responsive Weboberflächen mit Bootstrap 5.3.9: Grundlagen, Komponenten, Layoutrezepte und UX-Patterns.'
 seed.pages=seed.pages.map((original:any)=>{
  const next=authored.get(original.slug)!
  assert.equal(next.pageType,original.pageType,`Page type changed: ${original.slug}`)
  const template:any={notes:''}
  for(const group of pageStructures)template[group.key]=Object.fromEntries(group.sections.map(s=>[s.key,(next.template[group.key] as any)?.[s.key]??'']))
  const page={...original,...(next.homeTemplate?{homeTemplate:next.homeTemplate}:{}),title:next.title,summary:next.summary,...(original.catalogue?{catalogue:{...original.catalogue,description:next.summary}}:{}),template,content:next.content,externalLinks:next.externalLinks,editorialStatus:'review',editorialNote:'',...(next.skill?{authoringSkillMode:'override',authoringSkill:next.skill}:{})}
  assert.deepEqual(validatePageStructure(page).errors,[],`Invalid structure: ${page.slug}`)
  return page
 })
 validateBootstrap(result)
 return result
}
if(process.argv[1]&&resolve(process.argv[1])===resolve('scripts/revise-bootstrap-reference.ts')){
 const filename='scripts/content/handbook-snapshot.json'
 const source=JSON.parse(await readFile(filename,'utf8'))
 const revised=reviseBootstrapReference(source)
 const apply=process.argv.includes('--apply')
 if(apply){
  await writeFile(filename,JSON.stringify(revised,null,2)+'\n')
  for(const [name,type] of Object.entries({foundations:'foundation',components:'component',patterns:'pattern',layouts:'layout',overviews:'overview'})){
   const pages=bootstrapEditorialPages.filter(p=>p.pageType===type).map(({slug,template})=>({slug,template}))
   await writeFile(`scripts/content/bootstrap-rework-${name}-output.json`,JSON.stringify({system:'bootstrap',pages},null,2)+'\n')
  }
 }
 console.log(JSON.stringify({mode:apply?'applied':'preview',pages:bootstrapEditorialPages.length,otherSystemsPreserved:true,editorialStatus:'review',blocks:bootstrapEditorialPages.reduce((n,p)=>n+p.content.length,0)}))
}
