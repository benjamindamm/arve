import assert from 'node:assert/strict'
import type pg from 'pg'
import {specimenKinds,specimenAxes,specimenStates,specimenColors,specimenMeasures} from '../../src/docs/component-specimen-data'
export async function upgradeComponentSpecimens(client:pg.Client,{schema='public',apply=false}:{schema?:string;apply?:boolean}={}){
 assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Invalid target schema')
 const ns=`"${schema}"`,snake=(v:string)=>v.replace(/[A-Z]/g,c=>'_'+c.toLowerCase())
 await client.query('BEGIN')
 try{
  await client.query('SELECT pg_advisory_xact_lock(198734,1010)')
  const pages=(await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows,versions=(await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows
  for(const [table,parent,version]of [['pages_blocks_component_specimen','pages',false],['_pages_v_blocks_component_specimen','_pages_v',true]] as const){
   const rows=table+'_samples'
   for(const [t,k,values]of [[table,'kind',specimenKinds],[table,'axis',specimenAxes],[rows,'state',specimenStates]] as const){const type='enum_'+t+'_'+k;const e=await client.query('SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname=$1 AND t.typname=$2',[schema,type]);if(!e.rowCount)await client.query(`CREATE TYPE ${ns}."${type}" AS ENUM (${values.map(v=>`'${v}'`).join(',')})`)}
   const recipe=[...Object.keys(specimenMeasures).map(k=>'recipe_'+snake(k)+' numeric'),...specimenColors.map(k=>'recipe_'+snake(k)+' varchar')].join(',')
   await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${table}" (_order integer NOT NULL,_parent_id integer NOT NULL,_path text NOT NULL,id ${version?'serial':'varchar'} PRIMARY KEY,title varchar,description varchar,kind ${ns}."enum_${table}_kind",axis ${ns}."enum_${table}_axis",${recipe},source varchar,${version?'_uuid varchar,':''}block_id varchar,section_key varchar,block_name varchar,CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${parent}"(id) ON DELETE CASCADE)`)
   await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${rows}" (_order integer NOT NULL,_parent_id ${version?'integer':'varchar'} NOT NULL,id ${version?'serial':'varchar'} PRIMARY KEY,title varchar,variant varchar,state ${ns}."enum_${rows}_state",label varchar,value varchar,help varchar,error varchar,reason varchar,checked boolean,min_height_rem numeric,padding_x_rem numeric,radius_rem numeric,background varchar,foreground varchar,border varchar${version?',_uuid varchar':''},CONSTRAINT "${rows}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${table}"(id) ON DELETE CASCADE)`)
   for(const t of [table,rows])for(const field of t===table?['_order','_parent_id','_path']:['_order','_parent_id'])await client.query(`CREATE INDEX IF NOT EXISTS "${(t+'_'+field.slice(1)+'_idx').slice(0,63)}" ON ${ns}."${t}"("${field}")`)
  }
  assert.deepEqual((await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows,pages);assert.deepEqual((await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows,versions)
  await client.query(apply?'COMMIT':'ROLLBACK');return {mode:apply?'applied':'preview-rolled-back',tables:4,pagesPreserved:pages.length,versionsPreserved:versions.length}
 }catch(e){await client.query('ROLLBACK');throw e}
}
