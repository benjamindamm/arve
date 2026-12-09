import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {upgradeColorBlocks} from './lib/color-blocks-migration'
import {exportSystem} from './lib/export-system'
import {prepareTemplate,importTemplate} from './lib/system-template'
import {pairAssessment} from '../src/docs/color-block-data'
const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_colors_'+Date.now()+'_'+process.pid
const client=new pg.Client({connectionString:uri});await client.connect();let payload:any
try{
  payload=await connect(uri,schema,true)
  const system=await payload.create({collection:'design-systems',data:{name:'Color block checks',slug:'color-checks'}})
  const page=await payload.create({collection:'pages',data:{designSystem:system.id,title:'Existing content',slug:'color-checks-home',pageType:'foundation',content:[],_status:'published'}})
  await payload.update({collection:'design-systems',id:system.id,data:{home:page.id}})
  const original=await payload.findByID({collection:'pages',id:page.id,depth:0})
  const originalVersions=await payload.findVersions({collection:'pages',pagination:false,depth:0})
  for(const prefix of ['pages_blocks_','_pages_v_blocks_']){
    for(const [kind,child]of [['color_palette','colors'],['contrast_comparison','pairs']]){
      await client.query(`DROP TABLE "${schema}"."${prefix+kind+'_'+child}"`)
      await client.query(`DROP TABLE "${schema}"."${prefix+kind}"`)
      if(child==='pairs')await client.query(`DROP TYPE "${schema}"."enum_${prefix+kind+'_'+child}_preview"`)
    }
  }
  await upgradeColorBlocks(client,{schema})
  assert.equal((await client.query('SELECT 1 FROM information_schema.tables WHERE table_schema=$1 AND table_name=$2',[schema,'pages_blocks_color_palette'])).rowCount,0)
  await upgradeColorBlocks(client,{schema,apply:true});await upgradeColorBlocks(client,{schema,apply:true})
  assert.deepEqual(await payload.findByID({collection:'pages',id:page.id,depth:0}),original)
  assert.deepEqual(await payload.findVersions({collection:'pages',pagination:false,depth:0}),originalVersions)
  const pair={label:'Action',preview:'action',foregroundName:'Ink',foreground:'#000000',backgroundName:'Paper',background:'#FFFFFF',target:4.5,sample:'Continue'}
  const content=[{blockType:'colorPalette',title:'Own palette',colors:[{name:'Ink',value:'#123456',token:'text.strong'}]},
    {blockType:'contrastComparison',title:'Own pairs',pairs:[pair,{...pair,label:'Unresolved goal',target:null}]}]
  await payload.update({collection:'pages',id:page.id,draft:false,data:{content,_status:'published'}})
  const stored=await payload.findByID({collection:'pages',id:page.id,depth:0})
  assert.equal(stored.content[0].colors[0].value,'#123456')
  assert.equal(pairAssessment(stored.content[1].pairs[0]).ratio,21)
  assert.equal(pairAssessment(stored.content[1].pairs[1]).meetsTarget,null)
  const altered=structuredClone(stored.content);altered[1].pairs[0].foreground='#FFFFFF'
  await payload.update({collection:'pages',id:page.id,draft:true,data:{content:altered,_status:'draft'}})
  const draft=await payload.findByID({collection:'pages',id:page.id,draft:true,depth:0})
  assert.equal(pairAssessment(draft.content[1].pairs[0]).ratio,1)
  assert.equal((await payload.findByID({collection:'pages',id:page.id,draft:false,depth:0})).content[1].pairs[0].foreground,'#000000')
  const versions=(await payload.findVersions({collection:'pages',pagination:false,depth:0})).docs
  assert(versions.some((v:any)=>v.version.content?.[1]?.pairs?.[0]?.foreground==='#000000'))
  assert(versions.some((v:any)=>v.version.content?.[1]?.pairs?.[0]?.foreground==='#FFFFFF'))
  const exported=await exportSystem(payload,system.id,'latest')
  const template=prepareTemplate(exported,'colors-copy','Copied colors')
  await importTemplate(payload,template,true)
  const copy=(await payload.find({collection:'pages',where:{slug:{equals:template.systems[0].pages[0].slug}},draft:true,depth:0})).docs[0]
  assert.equal(copy.content[0].colors[0].value,'#123456')
  assert.equal(pairAssessment(copy.content[1].pairs[0]).ratio,1)
  await assert.rejects(()=>payload.update({collection:'pages',id:page.id,draft:false,data:{content:[{...content[0],colors:[{name:'Invalid',value:'red'}]}],_status:'published'}}))
  console.log('PASS: additive/idempotent color-block migration, existing pages/versions preserved, own values persisted and versioned, draft/public separation, export/copy round trip and invalid CMS color rejected.')
}finally{if(payload)await payload.destroy();await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);await client.end()}
process.exit(0)
