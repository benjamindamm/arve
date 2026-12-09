/** Authenticated endpoint policy and actual download-to-empty-database round trip. */
import assert from 'node:assert/strict'
import pg from 'pg'
import {mkdtemp,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {downloadSystemJSON} from '../src/admin/system-export'

const uri=process.env.DATABASE_URI;assert(uri)
const admin=new pg.Client({connectionString:uri});await admin.connect()
const prefix='handbook_bootstrap_admin_export_'+Date.now()+'_'+process.pid
const targetURI=new URL(uri);targetURI.pathname='/'+prefix+'_restore'
const dir=await mkdtemp(join(tmpdir(),'arve-admin-download-'))
let payload:any
try{
  await admin.query('CREATE DATABASE "'+prefix+'_restore"')
  payload=await connect(uri,prefix,true)
  const administrator=await payload.create({collection:'users',data:{email:'admin@arve.test',password:'Integration-only-123456'}})
  const a=await payload.create({collection:'design-systems',data:{slug:'admin-download',name:'Admin download'}})
  const b=await payload.create({collection:'design-systems',data:{slug:'other-project',name:'Other project'}})
  const home=await payload.create({collection:'pages',data:{designSystem:a.id,slug:'admin-download-home',title:'Start',pageType:'overview',content:[],_status:'published'},draft:false})
  const child=await payload.create({collection:'pages',data:{designSystem:a.id,slug:'admin-download-content',title:'Nicht veröffentlicht',pageType:'foundation',parent:home.id,summary:'Private draft marker',content:[],_status:'draft'},draft:true})
  await payload.update({collection:'design-systems',id:a.id,data:{home:home.id}})
  const foreign=await payload.create({collection:'pages',data:{designSystem:b.id,slug:'foreign-home',title:'Foreign secret marker',pageType:'overview',content:[],_status:'draft'},draft:true})
  await payload.update({collection:'design-systems',id:b.id,data:{home:foreign.id}})
  const user=(role:string,system=a)=>({collection:'users',id:99,isAdministrator:false,memberships:[{designSystem:system.id,role}]})
  const request=async(actor:any,id:number|string=a.id,state='latest')=>{
    const req=await createLocalReq({user:actor,urlSuffix:`/api/design-systems/${id}/export?state=${state}`},payload)
    req.routeParams={id:String(id)}
    return downloadSystemJSON(req)
  }
  const before=(await payload.find({collection:'pages',draft:true,pagination:false,depth:0,sort:'id'})).docs
  const versions=(await payload.findVersions({collection:'pages',pagination:false,depth:0,sort:'id'})).docs
  assert.equal((await request(null)).status,401)
  assert.equal((await request(user('reader'))).status,403)
  assert.equal((await request(user('reader'),a.id,'published')).status,403)
  assert.equal((await request(user('author',b))).status,403)
  assert.equal((await request(user('author'),a.id,'invented')).status,400)
  assert.equal((await request(user('author'),'../users')).status,400)
  assert.equal((await request({...administrator,collection:'users'},999999)).status,404)
  assert.equal((await request(user('publisher'))).status,200)
  assert.equal((await request({...administrator,collection:'users'},b.id)).status,200)
  const response=await request(user('author'))
  assert.equal(response.status,200)
  assert.equal(response.headers.get('Content-Disposition'),'attachment; filename="admin-download.json"')
  assert.match(response.headers.get('Cache-Control')!,/private.*no-store/)
  assert.match(response.headers.get('Content-Type')!,/application\/json/)
  assert.equal(response.headers.get('X-Content-Type-Options'),'nosniff')
  const bytes=await response.text();assert(bytes.includes('Private draft marker'));assert(!bytes.includes('Foreign secret marker'))
  const file=join(dir,'download.json');await writeFile(file,bytes)
  const {readBootstrapFile,singleSystem}=await import('./lib/bootstrap-format')
  const parsed=await readBootstrapFile(file);const parsedSeed=singleSystem(parsed.snapshot);assert.equal(parsedSeed.pages.length,2)
  assert.equal(parsedSeed.pages.find((p:any)=>p.slug===child.slug).parent,home.slug)
  const published=await request(user('author'),a.id,'published');assert.equal(published.status,200)
  assert.equal((await published.json()).systems[0].pages.length,1)
  const restored=spawnSync(process.execPath,['--import','tsx','scripts/setup-reference.ts'],{encoding:'utf8',timeout:60000,env:{...process.env,NODE_ENV:'production',DATABASE_URI:targetURI.toString(),ARVE_BOOTSTRAP_REFERENCE:'0',ARVE_BOOTSTRAP_FILE:file}})
  assert.equal(restored.status,0,restored.stdout+restored.stderr)
  const db=new pg.Client({connectionString:targetURI.toString()});await db.connect()
  try{const rows=(await db.query('SELECT slug,_status FROM pages')).rows;assert.equal(rows.length,2);assert(rows.every(p=>p._status==='draft'))}finally{await db.end()}
  assert.deepEqual((await payload.find({collection:'pages',draft:true,pagination:false,depth:0,sort:'id'})).docs,before)
  assert.deepEqual((await payload.findVersions({collection:'pages',pagination:false,depth:0,sort:'id'})).docs,versions)
  console.log('PASS: admin JSON attachment, author/publisher/admin permissions, anonymous/reader/cross-system denial, published-only selection, validator and empty-database restore, unchanged source and versions.')
}finally{
  if(payload)await payload.destroy()
  await admin.query('DROP SCHEMA IF EXISTS "'+prefix+'" CASCADE')
  await admin.query('DROP DATABASE IF EXISTS "'+prefix+'_restore" WITH (FORCE)')
  await admin.end();await rm(dir,{recursive:true,force:true})
}
process.exit(0)
