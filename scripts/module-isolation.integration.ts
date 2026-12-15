import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {exportSystem} from './lib/export-system'
import {singleSystem} from './lib/bootstrap-format'
import {publishedModuleState} from '../src/modules/publication-state'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_isolation_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Isolation A',slug:'isolation-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'Isolation B',slug:'isolation-b'}})
 const publisherA=await p.create({collection:'users',data:{accountKind:'human',email:'publisher-a@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 for(const system of [a,b]){
  const home=await p.create({collection:'pages',data:{title:'Start '+system.slug,slug:system.slug+'-home',designSystem:system.id,pageType:'overview',_status:'published',editorialStatus:'checked',content:[]}})
  await p.update({collection:'design-systems',id:system.id,data:{home:home.id}})
 }
 const stateB=await publishedModuleState(p,b.id)
 assert.equal(stateB.configurationPublished,false,'System B runs in legacy mode')
 assert.equal(stateB.modules.find(module=>module.moduleId==='arve.color-specimens')?.state,'enabled')
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisherA,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisherA,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisherA)})
 const stateA=await publishedModuleState(p,a.id)
 assert.equal(stateA.configurationPublished,true)
 assert.equal(stateA.modules.find(module=>module.moduleId==='arve.color-specimens')?.state,'disabled')
 assert.equal((await publishedModuleState(p,b.id)).configurationPublished,false,'Configuring A must not touch B')
 assert.equal((await publishedModuleState(p,b.id)).revision,null)
 const exportA=await exportSystem(p,'isolation-a','published')
 const exportB=await exportSystem(p,'isolation-b','published')
 assert.equal(singleSystem(exportA).moduleConfiguration.published,true)
 assert.equal(singleSystem(exportA).moduleConfiguration.modules[0].enabled,false)
 assert.equal(singleSystem(exportB).moduleConfiguration.published,false)
 assert.deepEqual(singleSystem(exportB).moduleConfiguration,{published:false,revision:null,modules:[]})
 await p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]},...call(publisherA,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisherA,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisherA)})
 const changedA=await exportSystem(p,'isolation-a','published')
 assert.notEqual(singleSystem(changedA).moduleConfiguration.revision,singleSystem(exportA).moduleConfiguration.revision,'Publication in A changes A only')
 assert.equal(singleSystem(changedA).moduleConfiguration.modules[0].enabled,true)
 const unchangedB=await exportSystem(p,'isolation-b','published')
 assert.deepEqual(singleSystem(unchangedB).moduleConfiguration,singleSystem(exportB).moduleConfiguration)
 assert.deepEqual(singleSystem(unchangedB).pages,singleSystem(exportB).pages,'Pages in B stay unchanged')
 assert.equal((await publishedModuleState(p,b.id)).configurationPublished,false)
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',perSystemResolution:true,systemIsolation:true,exportIsolation:true,republicationOnlyAffectsA:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
