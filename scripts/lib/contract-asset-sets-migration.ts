import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import type pg from 'pg'

export async function upgradeContractAssetSets(c:pg.Client,{apply=false,schema='public'}:{apply?:boolean;schema?:string}={}){
  assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Only the application or isolated test schema is allowed')
  const ns='"'+schema+'"'
  await c.query('BEGIN')
  try{
    await c.query('SELECT pg_advisory_xact_lock(198734,1013)')
    const before=await c.query(`SELECT id,slug,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    const beforeVersions=await c.query(`SELECT count(*)::integer AS count, max(updated_at) AS last FROM ${ns}._pages_v`)
    let sql=await readFile(new URL('../migrations/20261208-contract-asset-sets.sql',import.meta.url),'utf8')
    sql += '\n' + await readFile(new URL('../migrations/20261210-contract-asset-ownership.sql',import.meta.url),'utf8')
    if(schema!=='public')sql=sql.replaceAll('public.',ns+'.')
    await c.query(sql)
    const after=await c.query(`SELECT id,slug,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    const afterVersions=await c.query(`SELECT count(*)::integer AS count, max(updated_at) AS last FROM ${ns}._pages_v`)
    assert.deepEqual(after.rows,before.rows,'Content or editorial state changed during schema upgrade')
    assert.deepEqual(afterVersions.rows,beforeVersions.rows,'Page versions changed during schema upgrade')
    const unassigned=await c.query(`SELECT count(*)::integer AS count FROM ${ns}.contract_asset_sets WHERE design_system_id IS NULL`)
    await c.query(apply?'COMMIT':'ROLLBACK')
    return {mode:apply?'applied':'preview-rolled-back',unassignedAssetSets:unassigned.rows[0].count,pagesPreserved:before.rowCount,versionsPreserved:beforeVersions.rows[0]?.count??0}
  }catch(e){await c.query('ROLLBACK');throw e}
}
