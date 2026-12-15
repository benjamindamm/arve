import {rejectWrongVersion} from './editorial/version-rollback'
import assert from 'node:assert/strict'
import pg from 'pg'
import {createLocalReq} from 'payload'
import {restoreAsDraft} from '../src/access/restore-draft'
import {connect} from './bootstrap-handbook'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_modules_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{accountKind:'human',email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'System A',slug:'system-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'System B',slug:'system-b'}})
 const makeUser=(email:string,role:string,system=a)=>p.create({collection:'users',data:{accountKind:'human',email:email+'@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:system.id,role}]}})
 const author=await makeUser('author','author'),publisher=await makeUser('publisher','publisher'),publisherB=await makeUser('publisher-b','publisher',b),reader=await makeUser('reader','reader')
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const configFor=(system:any,extra:any={})=>({designSystem:system.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}],...extra})
 await assert.rejects(p.create({collection:'system-module-configurations',data:configFor(b),...call(publisher,{draft:true})}),'Cross-system creation must be rejected')
 await assert.rejects(p.create({collection:'system-module-configurations',data:configFor(a),...call(author,{draft:true})}),'Only publishers may create a configuration')
 const config=await p.create({collection:'system-module-configurations',data:configFor(a),...call(publisher,{draft:true})})
 assert.equal(config._status,'draft')
 await rejectWrongVersion(p,'system-module-configurations',config.id,()=>p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})}))
 await assert.rejects(p.create({collection:'system-module-configurations',data:configFor(a),...call(publisher,{draft:true})}),'At most one configuration per system')
 await assert.rejects(p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.unknown',moduleVersion:'1.0.0',moduleApiVersion:1,enabled:true}]},...call(publisher,{draft:true})}),/nicht installiert/)
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 const published=await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 assert.equal(published.publication.publishedBy,publisher.email)
 await assert.rejects(p.update({collection:'system-module-configurations',id:config.id,data:{_status:'draft'},...call(publisher)}),/zurückgezogen/)
 const draftEdit=await p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 assert.equal(draftEdit.editorialStatus,'draft')
 const live=await p.findByID({collection:'system-module-configurations',id:config.id,draft:false,overrideAccess:false})
 assert.equal(live.modules[0].enabled,true)
 await assert.rejects(p.delete({collection:'system-module-configurations',id:config.id,...call(admin)}))
 await assert.rejects(p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'review'},...call(publisherB,{draft:true})}),'A publisher of another system must not edit this configuration')
 const anonymous=await p.findByID({collection:'system-module-configurations',id:config.id,overrideAccess:false,draft:false}).catch(()=>null)
 assert.equal(anonymous?.id,config.id)
 const anonymousDraft=await p.findByID({collection:'system-module-configurations',id:config.id,overrideAccess:false,draft:true}).catch(()=>null)
 assert(!anonymousDraft||JSON.stringify(anonymousDraft.modules)===JSON.stringify(live.modules),'Draft bindings leaked to anonymous readers')
 const hidden=await p.findByID({collection:'system-module-configurations',id:config.id,...call(publisherB,{draft:true})}).catch(()=>null)
 assert.equal(hidden,null)
 const log=await p.find({collection:'publication-events',where:{documentType:{equals:'system-module-configurations'}},pagination:false,...call(publisher)})
 assert(log.docs.some((event:any)=>event.action==='published'))
 assert(log.docs.every((event:any)=>event.documentTitle==='System A'))
 const versions=await p.findVersions({collection:'system-module-configurations',where:{parent:{equals:config.id}},pagination:false,...call(publisher)})
 const publishedVersion=versions.docs.find((version:any)=>version.version._status==='published')
 assert(publishedVersion,'Published configuration version must exist')
 const restored:any=await restoreAsDraft(await createLocalReq({user:actor(publisher)},p),'system-module-configurations',publishedVersion.id)
 assert.equal(restored.editorialStatus,'draft')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',targetedCreate:true,publisherOnly:true,uniquePerSystem:true,bindingValidation:true,unpublishBlocked:true,deleteBlocked:true,audit:true,restore:true,isolation:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
