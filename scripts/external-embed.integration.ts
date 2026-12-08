import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_external_embed_'+Date.now()+'_'+process.pid
let p:any
const block=(overrides:Record<string,unknown>={})=>({blockType:'externalEmbed',url:'https://storybook.example/story',title:'Story',height:480,alternativeText:'Lesbare Alternative',...overrides})
try{
 p=await connect(uri,schema,true)
 const system=await p.create({collection:'design-systems',data:{name:'Embeds',slug:'embeds'},overrideAccess:true})
 await p.create({collection:'extension-origins',data:{origin:'https://storybook.example',label:'Storybook'},overrideAccess:true})
 const page=await p.create({collection:'pages',data:{title:'Embed',slug:'embed',designSystem:system.id,pageType:'foundation',content:[block()]},overrideAccess:true})
 assert.equal(page.content[0].url,'https://storybook.example/story')
 await assert.rejects(()=>p.create({collection:'pages',data:{title:'Bad',slug:'bad',designSystem:system.id,pageType:'foundation',content:[block({url:'https://other.example/story'})]},overrideAccess:true}),/nicht freigegeben/)
 await p.create({collection:'extension-origin-blocks',data:{origin:'https://storybook.example',reason:'Test'},overrideAccess:true})
 await assert.rejects(()=>p.create({collection:'pages',data:{title:'Blocked',slug:'blocked',designSystem:system.id,pageType:'foundation',content:[block()]},overrideAccess:true}),/gesperrt/)
 await p.update({collection:'pages',id:page.id,data:{title:'Embed aktualisiert'},overrideAccess:true})
 console.log(JSON.stringify({status:'PASS',scope:'isolated Postgres schema',allowedSaved:true,disallowedRejected:true,blockedRejected:true,unchangedEditable:true}))
}finally{
 if(p)await p.destroy()
 const c=new pg.Client({connectionString:uri});await c.connect();try{await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE')}finally{await c.end()}
}
process.exit(0)
