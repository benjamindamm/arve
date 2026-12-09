import assert from 'node:assert/strict'
import type pg from 'pg'
import {layoutArrangements,layoutRegionRoles} from '../../src/docs/layout-specimen-data'
export async function upgradeLayoutSpecimens(client:pg.Client,{schema='public',apply=false}:{schema?:string;apply?:boolean}={}){
  assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Invalid target schema')
  const ns=`"${schema}"`
  await client.query('BEGIN')
  try{
    await client.query('SELECT pg_advisory_xact_lock(198734,1009)')
    const pages=(await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows
    const versions=(await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows
    for(const [table,parent,version]of [['pages_blocks_layout_specimen','pages',false],['_pages_v_blocks_layout_specimen','_pages_v',true]] as const){
      const rows=table+'_regions',arrangement='enum_'+table+'_arrangement',role='enum_'+rows+'_role'
      for(const [type,values]of [[arrangement,layoutArrangements],[role,layoutRegionRoles]] as const){
        const exists=await client.query('SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname=$1 AND t.typname=$2',[schema,type])
        if(!exists.rowCount)await client.query(`CREATE TYPE ${ns}."${type}" AS ENUM (${values.map(v=>`'${v}'`).join(',')})`)
      }
      await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${table}" (
        _order integer NOT NULL,_parent_id integer NOT NULL,_path text NOT NULL,
        id ${version?'serial':'varchar'} PRIMARY KEY,title varchar,description varchar,
        arrangement ${ns}."${arrangement}",container_max_rem numeric,gap_rem numeric,
        show_narrow boolean DEFAULT true,breakpoint_rem numeric,narrow_gap_rem numeric,
        main_min_rem numeric,sidebar_rem numeric,single_max_rem numeric,"columns" numeric,narrow_columns numeric,
        behavior varchar,source varchar,${version?'_uuid varchar,':''}block_id varchar,section_key varchar,block_name varchar,
        CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${parent}"(id) ON DELETE CASCADE)`)
      await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${rows}" (
        _order integer NOT NULL,_parent_id ${version?'integer':'varchar'} NOT NULL,
        id ${version?'serial':'varchar'} PRIMARY KEY,role ${ns}."${role}",label varchar,content varchar,action_label varchar${version?',_uuid varchar':''},
        CONSTRAINT "${rows}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${table}"(id) ON DELETE CASCADE)`)
      for(const t of [table,rows])for(const field of t===table?['_order','_parent_id','_path']:['_order','_parent_id'])await client.query(`CREATE INDEX IF NOT EXISTS "${t+'_'+field.slice(1)+'_idx'}" ON ${ns}."${t}"("${field}")`)
    }
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows,pages)
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows,versions)
    await client.query(apply?'COMMIT':'ROLLBACK')
    return {mode:apply?'applied':'preview-rolled-back',tables:4,pagesPreserved:pages.length,versionsPreserved:versions.length}
  }catch(error){await client.query('ROLLBACK');throw error}
}
