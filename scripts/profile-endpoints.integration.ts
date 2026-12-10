import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {profileApplyEndpoint, profileOptionsEndpoint, profilePreviewEndpoint} from '../src/admin/profile-endpoints'
import {arveRegistry} from '../src/modules/native'
import {loadProfiles} from '../src/modules/profile-loader'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_profile_endpoints_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Endpoint A',slug:'endpoint-a'}})
 const author=await p.create({collection:'users',data:{email:'author@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'author'}]}})
 const reader=await p.create({collection:'users',data:{email:'reader@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'reader'}]}})
 const request=async(user:any,path:string)=>{const req=await createLocalReq({user:actor(user)},p);(req as any).url=new URL('http://localhost/api'+path);return req}
 const call=async(endpoint:any,user:any,path:string)=>endpoint.handler(await request(user,path))
 const profile=(await loadProfiles('profiles'))[0]
 const options=await (await call(profileOptionsEndpoint,author,`/profiles/options?system=${a.id}`)).json()
 assert(options.profiles.some((entry:any)=>entry.id===profile.id&&entry.version===profile.version))
 assert.deepEqual([...options.blocks].sort(),arveRegistry.contentBlocks().map(block=>block.slug).sort())
 const preview=await (await call(profilePreviewEndpoint,author,`/profiles/preview?system=${a.id}&id=${profile.id}&version=${profile.version}`)).json()
 assert.equal(preview.preview.counts.new,profile.chapters.length)
 await assert.rejects(call(profileApplyEndpoint,author,`/profiles/apply?system=${a.id}&id=${profile.id}&version=${profile.version}`),/Bestätigung/)
 const applied=await (await call(profileApplyEndpoint,author,`/profiles/apply?system=${a.id}&id=${profile.id}&version=${profile.version}&confirm=1`)).json()
 assert.equal(applied.created.length,profile.chapters.length)
 const after=await (await call(profilePreviewEndpoint,author,`/profiles/preview?system=${a.id}&id=${profile.id}&version=${profile.version}`)).json()
 assert.equal(after.preview.counts.existing,profile.chapters.length)
 await assert.rejects(call(profileOptionsEndpoint,reader,`/profiles/options?system=${a.id}`),/Keine Schreibrechte/)
 await assert.rejects(call(profilePreviewEndpoint,author,`/profiles/preview?system=${a.id}&id=missing&version=1.0.0`),/nicht gefunden/)
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',options:true,preview:true,confirmation:true,apply:true,idempotentPreview:true,roleCheck:true,unknownProfile:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
