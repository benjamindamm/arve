import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {exportSystem} from './lib/export-system'
import {prepareTemplate,importTemplate} from './lib/system-template'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_portability_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Portable A',slug:'portable-a'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const home=await p.create({collection:'pages',data:{title:'Start',slug:'portable-a-home',designSystem:a.id,pageType:'overview',_status:'published',editorialStatus:'checked',content:[]}})
 await p.update({collection:'design-systems',id:a.id,data:{home:home.id}})
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const snapshot:any=await exportSystem(p,'portable-a','published')
 assert.equal(snapshot.format,3)
 assert.equal(snapshot.systems[0].moduleConfiguration.published,true)
 assert(snapshot.systems[0].moduleConfiguration.revision,'Published revision required')
 assert.deepEqual(snapshot.systems[0].moduleConfiguration.modules,[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}])
 const preparedCopy=prepareTemplate(snapshot,'portable-b','Portable B')
 const report=await importTemplate(p,preparedCopy,true)
 assert.equal(report.status,'draft')
 const b=await p.find({collection:'design-systems',where:{slug:{equals:'portable-b'}},limit:1})
 const imported=await p.find({collection:'system-module-configurations',where:{designSystem:{equals:b.docs[0].id}},draft:true,pagination:false,overrideAccess:true})
 assert.equal(imported.docs.length,1)
 assert.equal(imported.docs[0]._status,'draft')
 assert.equal(imported.docs[0].modules[0].moduleId,'arve.color-specimens')
 assert.equal(imported.docs[0].publication?.publishedAt??null,null,'Import must not fabricate a publication')
 const unknownCopy=structuredClone(snapshot)
 unknownCopy.systems[0].moduleConfiguration.modules=[{moduleId:'com.acme.unknown-examples',moduleVersion:'1.0.0',moduleApiVersion:1,enabled:true}]
 const preparedUnknown=prepareTemplate(unknownCopy,'portable-c','Portable C')
 await importTemplate(p,preparedUnknown,true)
 const c=await p.find({collection:'design-systems',where:{slug:{equals:'portable-c'}},limit:1})
 const importedUnknown=await p.find({collection:'system-module-configurations',where:{designSystem:{equals:c.docs[0].id}},draft:true,pagination:false,overrideAccess:true})
 assert.equal(importedUnknown.docs[0].modules[0].moduleId,'com.acme.unknown-examples','Unavailable bindings stay stored for later resolution')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',format3:true,publishedSection:true,importAsDraft:true,noFabricatedPublication:true,unavailableBindingsPreserved:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
