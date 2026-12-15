import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_enforcement_'+Date.now()+'_'+process.pid
let p:any
const actor=(u:any)=>({...u,collection:'users'})
try{
 p=await connect(uri,schema,true)
 const admin=await p.create({collection:'users',data:{email:'admin@arve.test',password:'Test-only-password-12345'}})
 const a=await p.create({collection:'design-systems',data:{name:'Enforcement A',slug:'enforcement-a'}})
 const b=await p.create({collection:'design-systems',data:{name:'Enforcement B',slug:'enforcement-b'}})
 const publisher=await p.create({collection:'users',data:{accountKind:'human',email:'publisher@arve.test',password:'Test-only-password-12345',memberships:[{designSystem:a.id,role:'publisher'}]}})
 const call=(user:any,extra:any={})=>({user:actor(user),overrideAccess:false,depth:0,...extra})
 const palette=(title='Tinte')=>({blockType:'colorPalette',title,colors:[{name:'Tinte',value:'#123456',token:'text',usage:'Lesetext'}],source:'Lokal'})
 const page=await p.create({collection:'pages',data:{title:'Farben',pageType:'foundation',slug:'farben',designSystem:a.id,content:[palette()]},...call(publisher,{draft:true})})
 assert(page.content[0].blockId,'Portable block id must be assigned')
 const pageB=await p.create({collection:'pages',data:{title:'Farben B',pageType:'foundation',slug:'farben-b',designSystem:b.id,content:[palette()]},...call(admin,{draft:true})})
 assert(pageB.content[0].blockId)
 const config=await p.create({collection:'system-module-configurations',data:{designSystem:a.id,modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:false}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const current=await p.findByID({collection:'pages',id:page.id,draft:true,...call(publisher)})
 await p.update({collection:'pages',id:page.id,data:{content:current.content},...call(publisher,{draft:true})})
 await p.update({collection:'pages',id:page.id,data:{title:'Farben neu'},...call(publisher,{draft:true})})
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{content:[{...current.content[0],title:'Geändert'}]},...call(publisher,{draft:true})}),/nicht aktiv/)
 await assert.rejects(p.update({collection:'pages',id:page.id,data:{content:[...current.content,palette('Zweite')]},...call(publisher,{draft:true})}),/nicht aktiv/)
 await p.update({collection:'pages',id:page.id,data:{content:[]},...call(publisher,{draft:true})})
 await p.update({collection:'pages',id:page.id,data:{content:[palette('Import')]},context:{arveModuleMigration:true},overrideAccess:true})
 await p.update({collection:'system-module-configurations',id:config.id,data:{modules:[{moduleId:'arve.color-specimens',moduleVersion:'0.3.0',moduleApiVersion:1,enabled:true}]},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{editorialStatus:'checked'},...call(publisher,{draft:true})})
 await p.update({collection:'system-module-configurations',id:config.id,data:{_status:'published'},...call(publisher)})
 const reopened=await p.findByID({collection:'pages',id:page.id,draft:true,...call(publisher)})
 await p.update({collection:'pages',id:page.id,data:{content:[...reopened.content,palette('Wieder erlaubt')]},...call(publisher,{draft:true})})
 await p.update({collection:'pages',id:pageB.id,data:{content:[...pageB.content,palette('Legacy bleibt')]},...call(admin,{draft:true})})
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',portableIds:true,unavailableModuleBlocksNewWrites:true,unchangedBlocksAllowed:true,titleEditsAllowed:true,removalAllowed:true,migrationContext:true,reactivation:true,legacySystemUnaffected:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
