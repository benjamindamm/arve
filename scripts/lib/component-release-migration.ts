import assert from 'node:assert/strict'
import type pg from 'pg'
/** Add only system-level target metadata. Page content, approvals and histories are unchanged. */
export async function upgradeComponentRelease(client:pg.Client,{schema='public',apply=false}:{schema?:string;apply?:boolean}={}){
 assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Invalid target schema')
 const ns=`"${schema}"`,table='design_systems_component_release_libraries'
 await client.query('BEGIN')
 try{
  await client.query('SELECT pg_advisory_xact_lock(198734,1006)')
  const before=(await client.query(`SELECT id,updated_at FROM ${ns}.design_systems ORDER BY id`)).rows
  await client.query(`ALTER TABLE ${ns}.design_systems ADD COLUMN IF NOT EXISTS component_release_version varchar`)
  await client.query(`CREATE TABLE IF NOT EXISTS ${ns}.${table} (
   _order integer NOT NULL,_parent_id integer NOT NULL,id varchar PRIMARY KEY,
   library varchar,platform varchar,version varchar,
   CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}.design_systems(id) ON DELETE CASCADE)`)
  await client.query(`CREATE INDEX IF NOT EXISTS "${table}_order_idx" ON ${ns}.${table}(_order)`)
  await client.query(`CREATE INDEX IF NOT EXISTS "${table}_parent_id_idx" ON ${ns}.${table}(_parent_id)`)
  assert.deepEqual((await client.query(`SELECT id,updated_at FROM ${ns}.design_systems ORDER BY id`)).rows,before)
  await client.query(apply?'COMMIT':'ROLLBACK')
  return {mode:apply?'applied':'preview-rolled-back',systemsPreserved:before.length,pageContent:'unchanged'}
 }catch(error){await client.query('ROLLBACK');throw error}
}
