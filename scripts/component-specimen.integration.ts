import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {upgradeComponentSpecimens} from './lib/component-specimen-migration'
import {exportSystem} from './lib/export-system'
import {prepareTemplate,importTemplate} from './lib/system-template'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_component_'+Date.now()+'_'+process.pid
const c=new pg.Client({connectionString:uri});await c.connect();let p:any
try{
 p=await connect(uri,schema,true)
 const system=await p.create({collection:'design-systems',data:{slug:'layout-checks',name:'Layout checks'}})
 const page=await p.create({collection:'pages',data:{designSystem:system.id,slug:'layout-checks-home',title:'Existing',pageType:'layout',content:[],_status:'published'}})
 await p.update({collection:'design-systems',id:system.id,data:{home:page.id}})
 const before=await p.findByID({collection:'pages',id:page.id,depth:0}),history=await p.findVersions({collection:'pages',pagination:false,depth:0})
 for(const table of ['pages_blocks_component_specimen','_pages_v_blocks_component_specimen']){
  await c.query(`DROP TABLE "${schema}"."${table}_samples"`);await c.query(`DROP TABLE "${schema}"."${table}"`)
  for(const type of ['enum_'+table+'_kind','enum_'+table+'_axis','enum_'+table+'_samples_state'])await c.query(`DROP TYPE "${schema}"."${type}"`)
 }
 await upgradeComponentSpecimens(c,{schema})
 assert.equal((await c.query('SELECT 1 FROM information_schema.tables WHERE table_schema=$1 AND table_name=$2',[schema,'pages_blocks_component_specimen'])).rowCount,0)
 await upgradeComponentSpecimens(c,{schema,apply:true});await upgradeComponentSpecimens(c,{schema,apply:true})
 assert.deepEqual(await p.findByID({collection:'pages',id:page.id,depth:0}),before)
 assert.deepEqual(await p.findVersions({collection:'pages',pagination:false,depth:0}),history)
 const block={blockType:'componentSpecimen',title:'Own field',kind:'input',axis:'states',recipe:{minHeightRem:2.75,paddingXRem:.75,paddingYRem:.5,radiusRem:.375,fontSizeRem:1,maxWidthRem:36,ringWidthPx:3,ringOffsetPx:2,background:'#FFFFFF',foreground:'#24342F',border:'#66786F',focus:'#6336B3',error:'#A82F32',hoverBorder:'#24342F'},samples:[{title:'Error',variant:'Regular',state:'invalid-focus',label:'Name',error:'Enter a name.'},{title:'Unavailable',variant:'Regular',state:'disabled',label:'Name',reason:'Select a type first.'}]}
 await p.update({collection:'pages',id:page.id,draft:false,data:{content:[block],_status:'published'}})
 const saved=await p.findByID({collection:'pages',id:page.id,depth:0})
 assert.equal(saved.content[0].samples[0].error,'Enter a name.')
 const edited=structuredClone(saved.content);edited[0].recipe.ringWidthPx=4
 await p.update({collection:'pages',id:page.id,draft:true,data:{content:edited,_status:'draft'}})
 assert.equal((await p.findByID({collection:'pages',id:page.id,draft:false,depth:0})).content[0].recipe.ringWidthPx,3)
 const versions=(await p.findVersions({collection:'pages',pagination:false,depth:0})).docs
 assert(versions.some((v:any)=>v.version.content?.[0]?.recipe?.ringWidthPx===3));assert(versions.some((v:any)=>v.version.content?.[0]?.recipe?.ringWidthPx===4))
 const exported=await exportSystem(p,system.id,'latest')
 const copy=prepareTemplate(exported,'layout-copy','Own copy');await importTemplate(p,copy,true)
 const copied=(await p.find({collection:'pages',where:{slug:{equals:copy.systems[0].pages[0].slug}},draft:true,depth:0})).docs[0]
 assert.equal(copied.content[0].recipe.ringWidthPx,4);assert.equal(copied.content[0].samples[0].error,'Enter a name.')
 await assert.rejects(()=>p.update({collection:'pages',id:page.id,draft:false,data:{content:[{...block,axis:'variants'}],_status:'published'}}))
 const noBody=structuredClone(block);noBody.samples[1].reason=''
 await assert.rejects(()=>p.update({collection:'pages',id:page.id,draft:false,data:{content:[noBody],_status:'published'}}))
 console.log('PASS: additive/idempotent component upgrade, original pages/history retained, specimen recipes and states persisted/versioned, draft isolation, export/copy and contradictory publication rejected.')
}finally{if(p)await p.destroy();await c.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await c.end()}
process.exit(0)
