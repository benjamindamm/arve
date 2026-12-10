import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import pg from 'pg'
import {bootstrap,connect} from './bootstrap-handbook'
import {writeBootstrapEditorialDrafts} from './lib/bootstrap-editorial-update'
const uri=process.env.BOOTSTRAP_TEST_DATABASE_URI??process.env.DATABASE_URI;assert(uri,'Explicit isolated test database required')
const schema='handbook_bootstrap_editorial_'+Date.now()+'_'+process.pid
const snapshot=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
const original=structuredClone(snapshot),seed=snapshot.systems.find((s:any)=>s.system.slug==='bootstrap')
for(const page of original.systems.find((s:any)=>s.system.slug==='bootstrap').pages)page.title='Vorher: '+page.title
let payload:any
const sql=new pg.Client({connectionString:uri});await sql.connect()
try{
 payload=await connect(uri,schema,true)
 await bootstrap(payload,original,true,{systems:['bootstrap']})
 const first=seed.pages[0]
 const current=(await payload.find({collection:'pages',where:{slug:{equals:first.slug}},limit:1,depth:0})).docs[0]
 const before=await payload.findVersions({collection:'pages',pagination:false,depth:0})
 const broken=structuredClone(seed);broken.pages[1].homeTemplate={page:{primary:'missing-target'}}
 await assert.rejects(writeBootstrapEditorialDrafts(payload,broken),/Unknown start-page target/)
 assert.equal((await payload.findByID({collection:'pages',id:current.id,draft:true})).title,'Vorher: '+first.title)
 assert.equal((await payload.findVersions({collection:'pages',pagination:false,depth:0})).totalDocs,before.totalDocs,'Failed update must leave no partial versions')
 const result=await writeBootstrapEditorialDrafts(payload,seed)
 assert.equal(result.pages,seed.pages.length)
 for(const source of seed.pages){
  const draft=(await payload.find({collection:'pages',where:{slug:{equals:source.slug}},draft:true,depth:0,limit:1})).docs[0]
  const published=await payload.findByID({collection:'pages',id:draft.id,draft:false,depth:0})
  assert.equal(draft.title,source.title);assert.equal(draft.editorialStatus,'review');assert.equal(draft.publication?.reviewedHash,null)
  assert.equal(published.title,'Vorher: '+source.title)
 }
 console.log(JSON.stringify({status:'PASS',pages:seed.pages.length,draftOnly:true,publicContentPreserved:true,failedUpdateRolledBack:true,versionsPreserved:true}))
}finally{
 if(payload)await payload.destroy()
 try{await sql.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`)}finally{await sql.end()}
}
process.exit(0)
