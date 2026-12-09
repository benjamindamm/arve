import {componentReleaseOf} from '../src/docs/component-release'
/** One-time, read-only capture; only the public reference systems are allowlisted. */
import {mapHomeTargets} from '../src/docs/system-home-template'
import { getPayload } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { writeFile, mkdir, copyFile, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import config from '../src/payload.config'
const c=await config;c.db={...postgresAdapter({pool:{connectionString:process.env.DATABASE_URI},push:false}),allowIDOnCreate:false,name:'postgres'}
const p=await getPayload({config:c})
const clean=(x:any):any=>Array.isArray(x)?x.map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k,v])=>!['id','createdAt','updatedAt'].includes(k)&&v!=null).map(([k,v])=>[k,clean(v)])):x
const pick=(x:any,keys:string[])=>clean(Object.fromEntries(keys.filter(k=>x[k]!=null).map(k=>[k,x[k]])))
const allowlist=['shadcn','bootstrap']
try{
 await mkdir('scripts/content/handbook-snapshot-media',{recursive:true})
 const mediaIDs=new Map<number,string>()
 const systems=[]
 for(const slug of allowlist){
  const {docs:[system]}=await p.find({collection:'design-systems',where:{slug:{equals:slug}},depth:0,limit:1})
  if(!system){if(slug==='shadcn')throw Error('shadcn missing');continue}
  const {docs:pages}=await p.find({collection:'pages',where:{and:[{designSystem:{equals:system.id}},{_status:{equals:'published'}}]},depth:0,pagination:false,draft:false})
  const ids=new Map(pages.map(d=>[d.id,d.slug]))
  const pageData=pages.map((d:any)=>{const row=pick(d,['title','system','pageType','presentation','searchMetadata','template','homeTemplate','externalLinks','order','summary','editorialStatus','editorialNote','editorialOwner','component','contract','demo','slug','content','_status']);if(d.parent){if(!ids.has(d.parent))throw Error('External parent');row.parent=ids.get(d.parent)}
  if(row.homeTemplate)row.homeTemplate=mapHomeTargets(row.homeTemplate,target=>{if(!ids.has(target))throw Error('Startpage target is not published in this system');return ids.get(target)})
  for(const b of row.content??[])if(b.blockType==='guideline'&&b.image)mediaIDs.set(b.image,ids.get(d.id) as string)
  return row}).sort((a,b)=>a.slug.localeCompare(b.slug))
  const {docs:implementations}=await p.find({collection:'implementations',depth:0,pagination:false,draft:false,where:{and:[{componentPage:{in:[...ids.keys()]}},{_status:{equals:'published'}}]}})
  const revisions=new Set(pages.filter(page=>page.component).map(page=>page.contract?.revision))
  const contractRevision=revisions.size?[...revisions][0]:undefined
  if(revisions.size>1||(contractRevision&&!/^[a-f0-9]{64}$/.test(contractRevision)))throw Error('Snapshot format requires one explicit contract revision per system')
  const impl=implementations.map((d:any)=>({...pick(d,['name','platform','releaseStatus','packageName','packageVersion','owner','contexts','contract','verification','_status']),componentPage:ids.get(d.componentPage)}))
  systems.push({system:{...pick(system,['name','slug','description','theme']),...(componentReleaseOf(system)?{componentRelease:componentReleaseOf(system)}:{}),home:ids.get(system.home as number)},...(contractRevision?{contractRevision}:{}),pages:pageData,implementations:impl})
 }
 const media=[];const copied=new Set<string>()
 for(const id of mediaIDs.keys()){const d=await p.findByID({collection:'media',id,depth:0});const filename=d.filename as string;if(copied.has(filename))continue;copied.add(filename);const bytes=await readFile('media/'+filename);await copyFile('media/'+filename,'scripts/content/handbook-snapshot-media/'+filename);media.push({key:filename,alt:d.alt,mimeType:d.mimeType,sha256:createHash('sha256').update(bytes).digest('hex')});for(const entry of systems)for(const page of entry.pages)for(const b of page.content??[])if(b.blockType==='guideline'&&b.image===id)b.image=filename}
 const snapshot={format:2,sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),capturedAt:new Date().toISOString(),systems,media}
 await writeFile('scripts/content/handbook-snapshot.json',JSON.stringify(snapshot,null,2)+'\n');console.log(JSON.stringify({format:2,systems:systems.map(entry=>({slug:entry.system.slug,pages:entry.pages.length,implementations:entry.implementations.length,contractRevision:entry.contractRevision??null})),media:media.length,sourceCommit:snapshot.sourceCommit}))
}finally{await p.destroy()}
process.exit(0)
