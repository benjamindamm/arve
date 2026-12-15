import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {publishedModuleState} from '../src/modules/publication-state'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_projection_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Projection A',slug:'projection-a'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const legacy=await publishedModuleState(p,a.id)
 assert.equal(legacy.configurationPublished,false)
 assert.equal(legacy.revision,null)
 assert(legacy.modules.some(module=>module.moduleId==='arve.color-specimens'&&module.state==='enabled'),'Legacy mode keeps installed modules enabled')
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 const draftOnly=await publishedModuleState(p,a.id)
 assert.equal(draftOnly.configurationPublished,false,'A draft configuration must not change the published state')
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const disabled=await publishedModuleState(p,a.id)
 assert.equal(disabled.configurationPublished,true)
 assert(disabled.revision,'Published revision hash is required')
 assert.equal(disabled.modules.find(module=>module.moduleId==='arve.color-specimens')?.state,'disabled')
 await p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const enabled=await publishedModuleState(p,a.id)
 assert.notEqual(enabled.revision,disabled.revision,'A new publication must change the revision')
 assert.equal(enabled.modules.find(module=>module.moduleId==='arve.color-specimens')?.state,'enabled')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',legacyMode:true,draftDoesNotLeak:true,publishedRevision:true,disabledState:true,republicationRevision:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
