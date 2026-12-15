import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import pg from 'pg'
import {bootstrap,connect} from './bootstrap-handbook'
import {writeLoadingPageDrafts} from './lib/loading-page-drafts'
const uri=process.env.BOOTSTRAP_TEST_DATABASE_URI;assert(uri,'Explicit isolated test database required')
const schema='handbook_bootstrap_loading_'+Date.now()+'_'+process.pid
const source=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
// Simulate a project before the new page and its chapter card existed.
const seed=source.systems.find((item:any)=>item.system.slug==='shadcn')
seed.pages=seed.pages.filter((page:any)=>page.slug!=='shadcn-laden-und-fortschritt')
const chapter=seed.pages.find((page:any)=>page.slug==='shadcn-patterns')
chapter.content=chapter.content.filter((block:any)=>block.pageSlug!=='shadcn-laden-und-fortschritt')
const sql=new pg.Client({connectionString:uri});await sql.connect()
let payload:any
try{
 payload=await connect(uri,schema,true)
 await bootstrap(payload,source,true)
 const before=await payload.count({collection:'pages'})
 const result=await writeLoadingPageDrafts(payload)
 assert.equal(result.pages.length,1);assert.equal(result.published,false)
 assert.equal((await payload.count({collection:'pages'})).totalDocs,before.totalDocs+1)
 for(const page of result.pages){const doc=await payload.findByID({collection:'pages',id:page.id,draft:true,depth:0});assert.equal(doc._status,'draft');assert.equal(doc.editorialStatus,'review');assert.equal(doc.authoringSkill,'arve-loading-handbook');assert.equal(doc.pathMode,'chapter');assert.equal((await payload.find({collection:'pages',where:{and:[{id:{equals:doc.id}},{_status:{equals:'published'}}]},depth:0})).docs.length,0)}
 const second=await writeLoadingPageDrafts(payload)
 assert.deepEqual(second.pages.map((p:any)=>p.id),result.pages.map((p:any)=>p.id))
 assert.equal((await payload.count({collection:'pages'})).totalDocs,before.totalDocs+1)
 console.log(JSON.stringify({status:'PASS',pages:1,draftsOnly:true,repeatKeepsIDs:true,existingPages:before.totalDocs}))
}finally{await payload?.destroy();await sql.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await sql.end()}

process.exit(0)
