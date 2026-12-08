import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import type pg from 'pg'

export async function upgradeSystemModuleConfigurations(c:pg.Client,{apply=false,schema='public'}:{apply?:boolean;schema?:string}={}){
  assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Only the application or isolated test schema is allowed')
  const ns='"'+schema+'"'
  await c.query('BEGIN')
  try{
    await c.query('SELECT pg_advisory_xact_lock(198734,1008)')
    const before=await c.query(`SELECT id,title,slug,design_system_id,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    let sql=await readFile(new URL('../migrations/20261208-system-module-configurations.sql',import.meta.url),'utf8')
    if(schema!=='public')sql=sql.replaceAll('public.',ns+'.')
    await c.query(sql)
    const after=await c.query(`SELECT id,title,slug,design_system_id,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    assert.deepEqual(after.rows,before.rows,'Content or editorial state changed during schema upgrade')
    await c.query(apply?'COMMIT':'ROLLBACK')
    return {mode:apply?'applied':'preview-rolled-back',pagesPreserved:before.rowCount}
  }catch(e){await c.query('ROLLBACK');throw e}
}
