import {componentReleaseOf} from '../src/docs/component-release'
import {bindImportedReferences} from '../src/contracts/payload/bootstrap-bindings'
/** Public handbook bootstrap. Preview by default; never overwrites differing content. */
import assert from 'node:assert/strict'
import {normalizeSnapshot} from '../src/docs/snapshot-format'
import {authoringSkillRevision} from '../src/docs/authoring-skills'
import {mapHomeTargets} from '../src/docs/system-home-template'
import pg from 'pg'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { getPayload } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { pushDevSchema } from '@payloadcms/drizzle'
import config from '../src/payload.config'

import { shadcnReferenceRevision } from '../src/contracts/current-reference'
export const revision = shadcnReferenceRevision
const conflictFields=['title','system','pageType','slug','_status','parent','summary','structureRole','chapterRole','pathMode','authoringSkillMode','authoringSkill','catalogue','presentation','template']
const pageFields=['title','system','pageType','presentation','searchMetadata','homeTemplate','order','summary','editorialStatus','editorialNote','editorialOwner','demo','slug','content','_status','parent','structureRole','chapterRole','pathMode','authoringSkillMode','authoringSkill']
const implementationFields=['name','platform','releaseStatus','packageName','packageVersion','owner','contexts','contract','verification','_status','componentPage']
export function clean(x:any):any {
 if(Array.isArray(x))return x.map(clean)
 if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).filter(([k])=>!['id','blockId','createdAt','updatedAt'].includes(k)).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,clean(v)]).filter(([,v])=>v!=null&&!(typeof v==='object'&&Object.keys(v).length===0)))
 return x
}
const pick=(d:any,keys:string[])=>clean(Object.fromEntries(keys.map(k=>[k,d[k]])))
const same=(a:any,b:any)=>JSON.stringify(clean(a))===JSON.stringify(clean(b))
const key=(d:any)=>[d.componentPage,d.platform,d.packageName??'',d.name].join('|')
export type SeedSystem={system:any;pages:any[];implementations:any[];contractRevision?:string}

/** Formats 1 and 2 are read through the same normalized shape as format 3. */
export function seedSystems(snapshot:any):SeedSystem[]{
 if(snapshot.format===1){assert.equal(snapshot.system.slug,'shadcn');assert.equal(snapshot.contractRevision,revision)}
 const normalized=normalizeSnapshot(snapshot)
 const slugs=new Set<string>()
 return normalized.systems.map((entry:any)=>{assert(entry.system?.slug,'System slug required');assert(!slugs.has(entry.system.slug),'Duplicate system slug');slugs.add(entry.system.slug);return entry as SeedSystem})
}

export async function bootstrap(payload:any,snapshot:any,apply=false,{systems:only,skipExisting=false}:{systems?:string[];skipExisting?:boolean}={}){
 assert.equal(snapshot.media?.length??0,0,'Media imports require a separately reviewed implementation')
 let tombstones=new Set<string>()
 try{const rows=await payload.find({collection:'seed-tombstones',pagination:false,depth:0});tombstones=new Set(rows.docs.map((doc:any)=>doc.systemSlug))}catch{}
 const seeds=structuredClone(seedSystems(snapshot)).filter(seed=>!only||only.includes(seed.system.slug)).filter(seed=>!tombstones.has(seed.system.slug))
 const globalSlugs=new Set<string>()
 for(const seed of seeds){
 const slugs=new Set(seed.pages.map((p:any)=>p.slug));assert.equal(slugs.size,seed.pages.length)
  for(const slug of slugs){assert(!globalSlugs.has(slug),'Duplicate page slug across systems: '+slug);globalSlugs.add(slug)}
  assert(slugs.has(seed.system.home))
  const statusBySlug=new Map(seed.pages.map((p:any)=>[p.slug,p._status]))
  for(const p of seed.pages){assert(['published','draft'].includes(p._status),'Page status must be published or draft');assert(!p.parent||slugs.has(p.parent));if(p.parent)assert(p._status==='draft'||statusBySlug.get(p.parent)==='published','Published pages need published parents');mapHomeTargets(p.homeTemplate,target=>{assert(slugs.has(target),'External home template target');return target});if(p.contract?.library){assert(seed.contractRevision,'Contracts require an explicit system revision');assert.equal(p.contract.revision,seed.contractRevision)}for(const b of p.content??[]){assert(!(b.blockType==='guideline'&&b.image),'Unsupported media relation');if(b.blockType==='presentationCard')assert(slugs.has(b.pageSlug),'Unknown presentation card target')}}
  for(const i of seed.implementations){assert(slugs.has(i.componentPage));assert.match(i.contract.revision,/^[a-f0-9]{64}$/)}
 }
 if(snapshot.format===3){
  const categoryKeys=new Set<string>();for(const category of snapshot.catalogueCategories??[]){assert(category.key,'Category key required');assert(!categoryKeys.has(category.key),'Duplicate catalogue category key: '+category.key);categoryKeys.add(category.key)}
  const skillIds=new Set<string>();for(const skill of snapshot.authoringSkills??[]){assert(skill.skillId,'Skill id required');assert(!skillIds.has(skill.skillId),'Duplicate authoring skill id: '+skill.skillId);skillIds.add(skill.skillId)}
 }
 const transactionID=await payload.db.beginTransaction();assert(transactionID,'Transactions required')
 const req={transactionID,context:{arveReferenceSeed:true}}
 try{
  const categoryIds=new Map<string,number>()
  if(snapshot.format===3){
   for(const category of snapshot.catalogueCategories??[]){
    const existing=(await payload.find({collection:'catalogue-categories',where:{key:{equals:category.key}},limit:1,depth:0,req})).docs[0]
    if(existing)assert(same({title:existing.title,hint:existing.hint??null,order:existing.order??null},{title:category.title,hint:category.hint??null,order:category.order??null}),'Catalogue category differs from the seed: '+category.key)
    const doc=existing??await payload.create({collection:'catalogue-categories',data:{key:category.key,title:category.title,hint:category.hint,order:category.order},req})
    categoryIds.set(category.key,doc.id)
   }
   for(const skill of snapshot.authoringSkills??[]){
    const existing=(await payload.find({collection:'authoring-skills',where:{skillId:{equals:skill.skillId}},limit:1,depth:0,req})).docs[0]
    const shape=(value:any)=>{const files=(value.files??[]).map((file:any)=>({path:file.path,content:file.content,sha256:file.sha256}));return clean({title:value.title,description:value.description??null,scope:value.scope,baseSkillId:value.baseSkillId??null,revision:value.revision??authoringSkillRevision(files.map((file:any)=>({name:file.path,content:file.content}))),files})}
    if(existing)assert(same(shape(existing),shape(skill)),'Authoring skill differs from the seed: '+skill.skillId)
    else await payload.create({collection:'authoring-skills',data:{...skill,status:skill.status??'published'},req})
   }
  }
  for(const seed of seeds)for(const page of seed.pages)if(page.catalogue?.category&&typeof page.catalogue.category==='string')page.catalogue={...page.catalogue,category:categoryIds.get(page.catalogue.category)??null}
  const results:{system:string;pages:{create:number;unchanged:number};implementations:{create:number;unchanged:number};contractRevision?:string}[]=[]
  for(const seed of seeds)results.push(await seedSystem(payload,seed,apply,req,skipExisting,categoryIds))
  if(apply)await payload.db.commitTransaction(transactionID);else await payload.db.rollbackTransaction(transactionID)
  const total=(field:'pages'|'implementations')=>results.reduce((sum,item)=>sum+item[field].create,0)
  return {mode:apply?'apply':'preview',system:results.length===1?results[0].system:'multiple',pages:{create:total('pages'),unchanged:results.reduce((sum,item)=>sum+item.pages.unchanged,0)},implementations:{create:total('implementations'),unchanged:results.reduce((sum,item)=>sum+item.implementations.unchanged,0)},...(results.length===1&&results[0].contractRevision?{contractRevision:results[0].contractRevision}:{}),systems:results}
 }catch(error){await payload.db.rollbackTransaction(transactionID);throw error}
}

async function seedSystem(payload:any,seed:SeedSystem,apply:boolean,req:any,skipExisting:boolean,categoryIds:Map<string,number>){
 for(const page of seed.pages)if(page.catalogue?.category&&typeof page.catalogue.category==='string')page.catalogue={...page.catalogue,category:categoryIds.get(page.catalogue.category)??null}
 const slugs=new Set(seed.pages.map((p:any)=>p.slug))
 const systems=(await payload.find({collection:'design-systems',where:{slug:{equals:seed.system.slug}},pagination:false,depth:0,req})).docs
 assert(systems.length<=1);let system=systems[0]
 if(system&&skipExisting)return {mode:apply?'apply':'preview',system:'unchanged',pages:{create:0,unchanged:seed.pages.length},implementations:{create:0,unchanged:seed.implementations.length},...(seed.contractRevision?{contractRevision:seed.contractRevision}:{})}
 const all=(await payload.find({collection:'pages',where:{slug:{in:[...slugs]}},pagination:false,depth:0,draft:true,req})).docs
 const bySlug=new Map<string,any>(all.map((p:any)=>[p.slug,p]));const byID=new Map(all.map((p:any)=>[p.id,p.slug]))
 const conflicts:string[]=[]
 for(const wanted of seed.pages){const current=bySlug.get(wanted.slug);if(!current)continue
  if(!system||current.designSystem!==system.id||!same({...pick(current,conflictFields),parent:current.parent?byID.get(current.parent)??'UNRESOLVED':undefined},pick(wanted,conflictFields)))conflicts.push('pages/'+wanted.slug)
  if(wanted._status==='published'){const published=await payload.findByID({collection:'pages',id:current.id,depth:0,draft:false,req})
  if(!same(pick(current,conflictFields),pick(published,conflictFields)))conflicts.push('unpublished changes/'+wanted.slug)}
 }
 if(system&&!same({...pick(system,['name','slug','description','theme','guidance']),...(componentReleaseOf(system)?{componentRelease:componentReleaseOf(system)}:{}),home:system.home?byID.get(system.home)??'UNRESOLVED':undefined},seed.system))conflicts.push('design-systems/'+seed.system.slug)
 const existingImpl=system?(await payload.find({collection:'implementations',where:{componentPage:{in:all.filter((p:any)=>p.designSystem===system.id).map((p:any)=>p.id)}},pagination:false,depth:0,draft:true,req})).docs:[]
 const implByKey=new Map<string,any>();for(const d of existingImpl){const logical={...pick(d,implementationFields),componentPage:byID.get(d.componentPage)};assert(!implByKey.has(key(logical)),'Duplicate implementation key');implByKey.set(key(logical),d)}
 for(const wanted of seed.implementations){const current=implByKey.get(key(wanted));if(!current)continue
  if(!same({...pick(current,implementationFields),componentPage:byID.get(current.componentPage)},wanted))conflicts.push('implementations/'+key(wanted))
  const published=await payload.findByID({collection:'implementations',id:current.id,draft:false,depth:0,req});if(!same(pick(current,implementationFields),pick(published,implementationFields)))conflicts.push('unpublished implementation/'+key(wanted))
 }
 assert.equal(conflicts.length,0,'Existing editorial content differs; no writes: '+conflicts.join(', '))
 const missingPages=seed.pages.filter((p:any)=>!bySlug.has(p.slug));const missingImpl=seed.implementations.filter((i:any)=>!implByKey.has(key(i)))
 const result={mode:apply?'apply':'preview',system:system?'unchanged':'create',pages:{create:missingPages.length,unchanged:seed.pages.length-missingPages.length},implementations:{create:missingImpl.length,unchanged:seed.implementations.length-missingImpl.length},...(seed.contractRevision?{contractRevision:seed.contractRevision}:{})}
 if(apply){
  // The bundled reference includes a separate local server for these five URL embeds.
  // Do not infer trusted hosts from arbitrary imports or re-enable a disabled origin.
  if (!system && seed.system.slug === 'shadcn' && seed.contractRevision === revision) {
    const origin = 'http://127.0.0.1:3031'
    const usesReferenceHost = seed.pages.some(page => page.content?.some((block:any) =>
      block.blockType === 'externalEmbed' && block.url?.startsWith(origin + '/shadcn-form-und-ebenen/')))
    if (usesReferenceHost) {
      const found = await payload.find({collection:'extension-origins',where:{origin:{equals:origin}},limit:1,depth:0,req})
      if (!found.docs.length) await payload.create({collection:'extension-origins',data:{origin,label:'Lokale Referenzbeispiele',enabled:true},req})
    }
  }
  if(!system){const {home,...data}=seed.system;system=await payload.create({collection:'design-systems',data,req})}
  // Phase 1: allocate every page identity before resolving parent/home relationships.
  for(const page of missingPages){const {parent,homeTemplate,...data}=page;bySlug.set(page.slug,await payload.create({collection:'pages',data:{...data,editorialStatus:data.editorialStatus??null,designSystem:system.id},draft:page._status==='draft',req}))}
  // Phase 2: resolve exclusively through this system's logical slug map.
  for(const page of missingPages)if(page.parent)await payload.update({collection:'pages',id:bySlug.get(page.slug).id,data:{parent:bySlug.get(page.parent).id},draft:page._status==='draft',req})
  for(const page of missingPages)if(page.homeTemplate)await payload.update({collection:'pages',id:bySlug.get(page.slug).id,data:{homeTemplate:mapHomeTargets(page.homeTemplate,target=>bySlug.get(target).id)},draft:page._status==='draft',req})
  if(result.system==='create')await payload.update({collection:'design-systems',id:system.id,data:{home:bySlug.get(seed.system.home).id},req})
  await bindImportedReferences(payload,system.id,[...seed.pages,...seed.implementations].map(item=>item.contract),req)
  for(const i of missingImpl)await payload.create({collection:'implementations',data:{...i,componentPage:bySlug.get(i.componentPage).id},draft:false,req})
 }
 return result
}
export async function connect(uri:string,schema?:string,initialize=false,options?:{key?:string}){
 if(initialize){if(schema)assert(/^handbook_bootstrap_[a-z0-9_]+$/.test(schema));const client=new pg.Client({connectionString:uri});await client.connect();try{if(schema){const result=await client.query('SELECT 1 FROM information_schema.schemata WHERE schema_name=$1',[schema]);assert.equal(result.rowCount,0,'Initialization refuses an existing schema')}else{const result=await client.query("SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname !~ '^pg_' AND n.nspname <> 'information_schema' AND c.relkind IN ('r','p','v','m','S','f') LIMIT 1");assert.equal(result.rowCount,0,'Initialization refuses a nonempty database')}}finally{await client.end()}}
 // The default connection mutates the shared config so live providers in the same
 // process see the active database. Explicit keys get their own config and instance.
 const base=await config
 const c=options?.key?{...base,db:{...postgresAdapter({pool:{connectionString:uri},push:false,schemaName:schema}),allowIDOnCreate:false,name:'postgres'}}:base
 if(!options?.key)c.db={...postgresAdapter({pool:{connectionString:uri},push:false,schemaName:schema}),allowIDOnCreate:false,name:'postgres'}
 const payload=await getPayload({config:c,key:options?.key ?? 'default'} as any)
 if(initialize){
  // Payload skips automatic push in production. Explicit initialization is allowed
  // only after the empty database/new isolated schema checks above.
  const previous=process.env.PAYLOAD_FORCE_DRIZZLE_PUSH
  process.env.PAYLOAD_FORCE_DRIZZLE_PUSH='true'
  try{await pushDevSchema(payload.db as Parameters<typeof pushDevSchema>[0])}
  catch(error){await payload.destroy();throw error}
  finally{if(previous===undefined)delete process.env.PAYLOAD_FORCE_DRIZZLE_PUSH;else process.env.PAYLOAD_FORCE_DRIZZLE_PUSH=previous}
 }
 return payload
}
async function main(){
 const {values}=parseArgs({options:{apply:{type:'boolean'},schema:{type:'string'},'initialize-schema':{type:'boolean'},'initialize-empty-database':{type:'boolean'},help:{type:'boolean'}}})
 if(values.help){console.log('BOOTSTRAP_DATABASE_URI=<target> node --env-file=.env --import tsx scripts/bootstrap-handbook.ts [--apply] [--schema <schema>] [--initialize-schema | --initialize-empty-database]\nEmpty database initialization requires --apply and refuses existing user tables. Schema initialization is restricted to a new isolated handbook_bootstrap_* schema and requires --apply. Ordinary preview/apply uses push:false.');return}
 const uri=process.env.BOOTSTRAP_DATABASE_URI;assert(uri,'Explicit BOOTSTRAP_DATABASE_URI required; DATABASE_URI is never selected implicitly')
 if(values['initialize-schema'])assert(values.apply&&/^handbook_bootstrap_[a-z0-9_]+$/.test(values.schema??''),'Initialization requires --apply and isolated handbook_bootstrap_* schema')
 if(values['initialize-empty-database'])assert(values.apply&&!values.schema&&!values['initialize-schema'],'Empty database initialization requires --apply, without --schema')
 const snapshot=JSON.parse(await readFile(resolve('scripts/content/handbook-snapshot.json'),'utf8'))
 const payload=await connect(uri,values.schema,Boolean(values['initialize-schema']||values['initialize-empty-database']));try{console.log(JSON.stringify(await bootstrap(payload,snapshot,values.apply),null,2))}finally{await payload.destroy()}
}
if(process.argv[1]&&resolve(process.argv[1])===resolve('scripts/bootstrap-handbook.ts'))main().then(()=>process.exit(0)).catch(error=>{console.error(error instanceof assert.AssertionError?error.message:'Bootstrap failed; inspect target configuration and schema (connection details suppressed).');process.exit(1)})
