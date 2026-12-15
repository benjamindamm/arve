import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {connect} from './bootstrap-handbook'
import {connectorOptions} from '../src/contracts/payload/bindings'
import {shadcnReferenceRevision} from '../src/contracts/current-reference'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_contract_module_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Contract A',slug:'contract-a'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 await p.create({collection:'contract-bindings',data:{designSystem:a.id,library:'shadcn',defaultRevision:shadcnReferenceRevision}})
 const ref={library:'shadcn',component:'button',revision:shadcnReferenceRevision}
 const page=await p.create({collection:'pages',data:{title:'Button',slug:'contract-a-button',designSystem:a.id,pageType:'component',component:'button',contract:ref},...call(publisher,{draft:true})})
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.ui-contracts',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{contract:{...ref,component:'input'}},...call(publisher,{draft:true})}),/nicht aktiv/)
 await p.update({collection:'pages',id:page.id,data:{title:'Button neu'},...call(publisher,{draft:true})})
 await p.update({collection:'pages',id:page.id,data:{contract:{library:null,component:null,revision:null}},...call(publisher,{draft:true})})
 const inactiveReq=await createLocalReq({user:actor(publisher)},p)
 ;(inactiveReq as any).url=new URL('http://localhost/api/contract-connector/options?system='+a.id)
 const inactive=await (await connectorOptions.handler(inactiveReq)).json()
 assert.equal(inactive.inactive,true)
 assert.equal(inactive.exports.length,0)
 await assert.rejects(p.create({collection:'contract-bindings',data:{designSystem:a.id,library:'shadcn',defaultRevision:shadcnReferenceRevision},...call(publisher)}),/nicht aktiv/)
 await p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.ui-contracts',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 await p.update({collection:'pages',id:page.id,data:{contract:ref},...call(publisher,{draft:true})})
 const activeReq=await createLocalReq({user:actor(publisher)},p)
 ;(activeReq as any).url=new URL('http://localhost/api/contract-connector/options?system='+a.id)
 const active=await (await connectorOptions.handler(activeReq)).json()
 assert.equal(active.inactive,false)
 assert(active.exports.length>0,'Enabling the module restores connector options')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',optionalPerSystem:true,existingPinsReadable:true,unchangedEditsAllowed:true,removalAllowed:true,optionsInactive:true,reactivation:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
