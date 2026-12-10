import assert from 'node:assert/strict'
import pg from 'pg'
import {connect} from './bootstrap-handbook'
import {buildAssetSet} from '../src/contracts/page-assets'
import {upgradeContractAssetSets} from './lib/contract-asset-sets-migration'

const uri=process.env.DATABASE_URI;assert(uri)
const schema='handbook_bootstrap_ownership_'+Date.now()+'_'+process.pid
let payload:any
const sql=new pg.Client({connectionString:uri});await sql.connect()
try {
 payload=await connect(uri,schema,true)
 const system=await payload.create({collection:'design-systems',data:{name:'Ownership',slug:'ownership'}})
 const page=await payload.create({collection:'pages',data:{title:'Source',slug:'ownership-source',designSystem:system.id,pageType:'component',component:'source'},draft:true})
 const file=buildAssetSet([{path:'notes.txt',bytes:Buffer.from('Existing file')}])
 const create=(content:any)=>payload.create({collection:'contract-asset-sets',data:{page:page.id,component:'source',revision:content.revision,files:content.files,status:content.status,fileCount:content.fileCount,totalBytes:content.totalBytes}})
 const owned=await create(file)
 const orphan=await create(buildAssetSet([{path:'other.txt',bytes:Buffer.from('Unassigned legacy file')}]))
 await sql.query(`UPDATE "${schema}".contract_asset_sets SET page_id=NULL WHERE id=$1`,[orphan.id])
 await sql.query(`ALTER TABLE "${schema}".contract_asset_sets DROP COLUMN design_system_id CASCADE`)
 const preview=await upgradeContractAssetSets(sql,{schema})
 assert.equal(preview.mode,'preview-rolled-back');assert.equal(preview.unassignedAssetSets,1)
 assert.equal((await sql.query('SELECT 1 FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 AND column_name=$3',[schema,'contract_asset_sets','design_system_id'])).rowCount,0)
 const result=await upgradeContractAssetSets(sql,{schema,apply:true})
 assert.equal(result.unassignedAssetSets,1)
 const rows=(await sql.query(`SELECT id,design_system_id,revision FROM "${schema}".contract_asset_sets ORDER BY id`)).rows
 assert.equal(rows.find(row=>row.id===owned.id).design_system_id,system.id)
 assert.equal(rows.find(row=>row.id===orphan.id).design_system_id,null)
 assert.equal(rows.find(row=>row.id===owned.id).revision,file.revision)
 await upgradeContractAssetSets(sql,{schema,apply:true})
 assert.deepEqual((await sql.query(`SELECT id,design_system_id,revision FROM "${schema}".contract_asset_sets ORDER BY id`)).rows,rows)
 console.log(JSON.stringify({status:'PASS',previewRollback:true,provenanceBackfill:true,unknownOrphansNotGuessed:true,fileRevisionsPreserved:true,idempotent:true}))
}finally{
 if(payload)await payload.destroy()
 try{await sql.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`)}finally{await sql.end()}
}
process.exit(0)
