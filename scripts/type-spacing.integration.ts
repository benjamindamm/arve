import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {upgradeTypeSpacing} from './lib/type-spacing-migration'
import {exportSystem} from './lib/export-system'
import {prepareTemplate,importTemplate} from './lib/system-template'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_type_space_'+Date.now()+'_'+process.pid
const client=new pg.Client({connectionString:uri});await client.connect();let p:any
try{
  p=await connect(uri,schema,true)
  const system=await p.create({collection:'design-systems',data:{slug:'type-checks',name:'Specimen checks'}})
  const page=await p.create({collection:'pages',data:{designSystem:system.id,title:'Original',slug:'type-checks-home',pageType:'foundation',content:[],_status:'published'}})
  await p.update({collection:'design-systems',id:system.id,data:{home:page.id}})
  const original=await p.findByID({collection:'pages',id:page.id,depth:0})
  const history=await p.findVersions({collection:'pages',pagination:false,depth:0})
  for(const prefix of ['pages_blocks_','_pages_v_blocks_'])for(const [kind,child]of [['typography_specimen','samples'],['spacing_scale','steps'],['spacing_example','groups']]){
    await client.query(`DROP TABLE "${schema}"."${prefix+kind+'_'+child}"`)
    await client.query(`DROP TABLE "${schema}"."${prefix+kind}"`)
    if(kind==='typography_specimen')await client.query(`DROP TYPE "${schema}"."enum_${prefix+kind}_mode"`)
  }
  await upgradeTypeSpacing(client,{schema})
  assert.equal((await client.query('SELECT 1 FROM information_schema.tables WHERE table_schema=$1 AND table_name=$2',[schema,'pages_blocks_typography_specimen'])).rowCount,0)
  await upgradeTypeSpacing(client,{schema,apply:true});await upgradeTypeSpacing(client,{schema,apply:true})
  assert.deepEqual(await p.findByID({collection:'pages',id:page.id,depth:0}),original)
  assert.deepEqual(await p.findVersions({collection:'pages',pagination:false,depth:0}),history)
  const blocks=[{blockType:'typographySpecimen',title:'Type',fontFamily:'system-ui, sans-serif',mode:'composition',gapRem:.5,samples:[{role:'Title',sample:'Local specimen',sizeRem:1.75,lineHeight:1.25,weight:600,letterSpacingEm:.025,maxWidthCh:65}]},
    {blockType:'spacingScale',title:'Scale',steps:[{name:'Close',valueRem:.25,token:'space.close'}]},
    {blockType:'spacingExample',title:'Grouping',paddingRem:1,labelGapRem:.5,helpGapRem:.25,groupGapRem:1.5,outerGapRem:2,groups:[{label:'First',value:'One',help:'Own help'},{label:'Second',value:'Two'}]}]
  await p.update({collection:'pages',id:page.id,draft:false,data:{content:blocks,_status:'published'}})
  const published=await p.findByID({collection:'pages',id:page.id,draft:false,depth:0})
  assert.equal(published.content[0].samples[0].letterSpacingEm,.025)
  assert.equal(published.content[1].steps[0].valueRem,.25)
  assert.equal(published.content[2].groups[0].help,'Own help')
  const edited=structuredClone(published.content);edited[0].samples[0].sizeRem=2;edited[2].paddingRem=1.5
  await p.update({collection:'pages',id:page.id,draft:true,data:{content:edited,_status:'draft'}})
  assert.equal((await p.findByID({collection:'pages',id:page.id,draft:false,depth:0})).content[0].samples[0].sizeRem,1.75)
  const versions=(await p.findVersions({collection:'pages',pagination:false,depth:0})).docs
  assert(versions.some((v:any)=>v.version.content?.[0]?.samples?.[0]?.sizeRem===1.75))
  assert(versions.some((v:any)=>v.version.content?.[0]?.samples?.[0]?.sizeRem===2))
  const exported=await exportSystem(p,system.id,'latest')
  const copy=prepareTemplate(exported,'specimen-copy','Copied specimens');await importTemplate(p,copy,true)
  const copied=(await p.find({collection:'pages',where:{slug:{equals:copy.systems[0].pages[0].slug}},draft:true,depth:0})).docs[0]
  assert.equal(copied.content[0].samples[0].sizeRem,2);assert.equal(copied.content[2].paddingRem,1.5)
  for(const alter of [
    (b:any[])=>{b[0].fontFamily='url(https://example.org/font)'},
    (b:any[])=>{b[0].samples[0].weight=2000},
    (b:any[])=>{b[2].groupGapRem=-1},
  ]){const invalid=structuredClone(blocks);alter(invalid);await assert.rejects(()=>p.update({collection:'pages',id:page.id,draft:false,data:{content:invalid,_status:'published'}}))}
  console.log('PASS: additive/idempotent specimen migration, pages/history retained, custom typography/spacing persisted, draft isolation, versioned rows, export/copy and invalid publication rejection.')
}finally{if(p)await p.destroy();await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await client.end()}
process.exit(0)
