import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {loadProfiles} from '../src/modules/profile-loader'
import {applyProfile, previewProfile} from '../src/modules/profile-apply'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_profile_apply_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Profile A',slug:'profile-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'Profile B',slug:'profile-b'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'},{designSystem:b.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const req=await createLocalReq({user:actor(publisher)},p)
 const profile=(await loadProfiles('profiles'))[0]
 const empty=await previewProfile(p,a.id,profile)
 assert.equal(empty.counts.new,profile.chapters.length)
 const applied=await applyProfile(p,a.id,profile,{req,confirmed:true})
 assert.equal(applied.created.length,profile.chapters.length)
 const pages=(await p.find({collection:'pages',where:{designSystem:{equals:a.id}},draft:true,pagination:false,overrideAccess:true})).docs
 assert.equal(pages.length,profile.chapters.length)
 assert(pages.every((page:any)=>page.profileChapterKey&&page._status==='draft'))
 const color=pages.find((page:any)=>page.profileChapterKey==='farben')
 assert(JSON.stringify(color.content).includes('Welche Farbrollen'))
 const repeat=await previewProfile(p,a.id,profile)
 assert.equal(repeat.counts.new,0)
 assert.equal((await applyProfile(p,a.id,profile,{req,confirmed:true})).created.length,0)
 await p.update({collection:'pages',id:color.id,data:{title:'Eigener Farbtitel'},...call(publisher,{draft:true})})
 await applyProfile(p,a.id,profile,{req,confirmed:true})
 assert.equal((await p.findByID({collection:'pages',id:color.id,draft:true,overrideAccess:true})).title,'Eigener Farbtitel')
 const upgraded={...profile,version:'1.1.0',chapters:[...profile.chapters,{key:'neues-kapitel',title:'Neues Kapitel',pageType:'foundation',questions:['Was ist neu?']}]}
 const upgradePreview=await previewProfile(p,a.id,upgraded)
 assert.equal(upgradePreview.counts.existing,profile.chapters.length)
 assert.equal(upgradePreview.counts.new,1)
 assert.equal((await applyProfile(p,a.id,upgraded,{req,confirmed:true})).created.length,1)
 const conflict={...profile,version:'1.2.0',chapters:[...profile.chapters,{key:'konflikt',title:'Konflikt',pageType:'foundation',questions:['Kollision?']}]}
 await p.create({collection:'pages',data:{title:'Manuell',slug:'profile-a-konflikt',designSystem:a.id,pageType:'foundation'},...call(publisher,{draft:true})})
 const conflictPreview=await previewProfile(p,a.id,conflict)
 assert.equal(conflictPreview.counts.conflict,1)
 assert.equal((await applyProfile(p,a.id,conflict,{req,confirmed:true})).created.length,0)
 await assert.rejects(applyProfile(p,a.id,profile,{req,confirmed:false}),/confirmation/)
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:b.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const disabled=await previewProfile(p,b.id,profile)
 assert(disabled.disabledModules.includes('arve.color-specimens'))
 const applyB=await applyProfile(p,b.id,profile,{req,confirmed:true})
 assert.equal(applyB.created.length,profile.chapters.length,'Chapters exist even when a recommended module is disabled')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',preview:true,idempotent:true,noOverwrite:true,upgradeAddsOnlyNew:true,slugConflictSkipped:true,disabledModulesReported:true,explicitConfirmation:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
