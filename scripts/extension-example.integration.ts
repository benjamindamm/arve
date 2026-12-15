import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {exportSystem} from './lib/export-system'
import {singleSystem} from './lib/bootstrap-format'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_extension_example_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Example A',slug:'example-a'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const example={blockType:'extensionExample',packageId:'com.acme.reference-examples',packageVersion:'1.4.2',entryId:'date-picker',propsSchemaVersion:1,props:{label:'Termin'},alternativeTitle:'Date Picker',alternativeText:'Textalternative zum Beispiel'}
 const home=await p.create({collection:'pages',data:{title:'Start',slug:'example-a-home',designSystem:a.id,pageType:'overview',_status:'published',editorialStatus:'checked',content:[example]}})
 await p.update({collection:'design-systems',id:a.id,data:{home:home.id}})
 const snapshot:any=await exportSystem(p,'example-a','published')
 assert.equal(snapshot.format,3)
 const exported=singleSystem(snapshot).pages.find((page:any)=>page.slug==='example-a-home')
 assert.equal(exported.content[0].blockType,'extensionExample')
 assert.deepEqual(exported.content[0].props,{label:'Termin'})
 await assert.rejects(p.create({collection:'pages',data:{title:'Bad props',slug:'bad-props',designSystem:a.id,content:[{...example,props:{label:'x'.repeat(81)}}]},...call(publisher,{draft:true})}),/80/)
 await assert.rejects(p.create({collection:'pages',data:{title:'Missing package',slug:'missing-package',designSystem:a.id,content:[{...example,packageId:'com.unknown.pkg'}]},...call(publisher,{draft:true})}),/nicht verfügbar/)
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.external-examples',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const current=await p.findByID({collection:'pages',id:home.id,draft:true,...call(publisher)})
 await assert.rejects(p.update({collection:'pages',id:home.id,data:{content:[...current.content,{...example,entryId:'date-picker'}]},...call(publisher,{draft:true})}),/nicht aktiv/)
 await p.update({collection:'pages',id:home.id,data:{title:'Start neu'},...call(publisher,{draft:true})})
 const unchanged=await p.update({collection:'pages',id:home.id,data:{content:current.content},...call(publisher,{draft:true})})
 assert.equal(unchanged.title,'Start neu')
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',exportV3:true,propsValidated:true,unavailableRejected:true,moduleDisableBlocksNewExamples:true,unchangedAllowed:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
