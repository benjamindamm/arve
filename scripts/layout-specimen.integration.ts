import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {upgradeLayoutSpecimens} from './lib/layout-specimen-migration'
import {exportSystem} from './lib/export-system'
import {prepareTemplate,importTemplate} from './lib/system-template'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_layout_'+Date.now()+'_'+process.pid
const c=new pg.Client({connectionString:uri});await c.connect();let p:any
try{
 p=await connect(uri,schema,true)
 const system=await p.create({collection:'design-systems',data:{slug:'layout-checks',name:'Layout checks'}})
 const page=await p.create({collection:'pages',data:{designSystem:system.id,slug:'layout-checks-home',title:'Existing',pageType:'layout',content:[],_status:'published'}})
 await p.update({collection:'design-systems',id:system.id,data:{home:page.id}})
 const before=await p.findByID({collection:'pages',id:page.id,depth:0}),history=await p.findVersions({collection:'pages',pagination:false,depth:0})
 for(const table of ['pages_blocks_layout_specimen','_pages_v_blocks_layout_specimen']){
  await c.query(`DROP TABLE "${schema}"."${table}_regions"`);await c.query(`DROP TABLE "${schema}"."${table}"`)
  for(const type of ['enum_'+table+'_arrangement','enum_'+table+'_regions_role'])await c.query(`DROP TYPE "${schema}"."${type}"`)
 }
 await upgradeLayoutSpecimens(c,{schema})
 assert.equal((await c.query('SELECT 1 FROM information_schema.tables WHERE table_schema=$1 AND table_name=$2',[schema,'pages_blocks_layout_specimen'])).rowCount,0)
 await upgradeLayoutSpecimens(c,{schema,apply:true});await upgradeLayoutSpecimens(c,{schema,apply:true})
 assert.deepEqual(await p.findByID({collection:'pages',id:page.id,depth:0}),before)
 assert.deepEqual(await p.findVersions({collection:'pages',pagination:false,depth:0}),history)
 const block={blockType:'layoutSpecimen',title:'Own layout',arrangement:'main-sidebar',containerMaxRem:75,gapRem:3,mainMinRem:35,sidebarRem:20,breakpointRem:58,narrowGapRem:2,regions:[{role:'header',label:'Object',content:'Own heading'},{role:'main',label:'Task',content:'Own task',actionLabel:'Continue'},{role:'aside',label:'Context',content:'Own context'}]}
 await p.update({collection:'pages',id:page.id,draft:false,data:{content:[block],_status:'published'}})
 const saved=await p.findByID({collection:'pages',id:page.id,depth:0})
 assert.equal(saved.content[0].regions[2].content,'Own context')
 const edited=structuredClone(saved.content);edited[0].breakpointRem=60
 await p.update({collection:'pages',id:page.id,draft:true,data:{content:edited,_status:'draft'}})
 assert.equal((await p.findByID({collection:'pages',id:page.id,draft:false,depth:0})).content[0].breakpointRem,58)
 const versions=(await p.findVersions({collection:'pages',pagination:false,depth:0})).docs
 assert(versions.some((v:any)=>v.version.content?.[0]?.breakpointRem===58));assert(versions.some((v:any)=>v.version.content?.[0]?.breakpointRem===60))
 const exported=await exportSystem(p,system.id,'latest')
 const copy=prepareTemplate(exported,'layout-copy','Own copy');await importTemplate(p,copy,true)
 const copied=(await p.find({collection:'pages',where:{slug:{equals:copy.systems[0].pages[0].slug}},draft:true,depth:0})).docs[0]
 assert.equal(copied.content[0].breakpointRem,60);assert.equal(copied.content[0].regions[1].actionLabel,'Continue')
 await assert.rejects(()=>p.update({collection:'pages',id:page.id,draft:false,data:{content:[{...block,breakpointRem:57}],_status:'published'}}))
 const noBody=structuredClone(block);noBody.regions[1].content=''
 await assert.rejects(()=>p.update({collection:'pages',id:page.id,draft:false,data:{content:[noBody],_status:'published'}}))
 console.log('PASS: additive/idempotent layout upgrade, original pages/history retained, region data and geometry persisted/versioned, draft isolation, export/copy and contradictory publication rejected.')
}finally{if(p)await p.destroy();await c.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await c.end()}
process.exit(0)
