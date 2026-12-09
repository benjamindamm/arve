import assert from 'node:assert/strict'
import type pg from 'pg'
/** Add specimen blocks and their versioned rows; no editorial data is rewritten. */
export async function upgradeTypeSpacing(client:pg.Client,{schema='public',apply=false}:{schema?:string;apply?:boolean}={}){
  assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Invalid target schema')
  const ns=`"${schema}"`
  await client.query('BEGIN')
  try{
    await client.query('SELECT pg_advisory_xact_lock(198734,1008)')
    const pages=(await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows
    const versions=(await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows
    for(const [prefix,parent,version]of [['pages_blocks_','pages',false],['_pages_v_blocks_','_pages_v',true]] as const){
      for(const [kind,child]of [['typography_specimen','samples'],['spacing_scale','steps'],['spacing_example','groups']] as const){
        const table=prefix+kind,rows=table+'_'+child,modeType='enum_'+table+'_mode'
        let fields='',rowFields=''
        if(kind==='typography_specimen'){
          const exists=await client.query('SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname=$1 AND t.typname=$2',[schema,modeType])
          if(!exists.rowCount)await client.query(`CREATE TYPE ${ns}."${modeType}" AS ENUM ('comparison','composition')`)
          fields=`,font_family varchar,mode ${ns}."${modeType}" DEFAULT 'comparison',gap_rem numeric DEFAULT 1`
          rowFields='role varchar,sample varchar,size_rem numeric,line_height numeric,weight numeric,letter_spacing_em numeric,italic boolean DEFAULT false,max_width_ch numeric,usage varchar'
        }else if(kind==='spacing_scale')rowFields='name varchar,value_rem numeric,token varchar,usage varchar'
        else{
          fields=',padding_rem numeric,label_gap_rem numeric,help_gap_rem numeric,group_gap_rem numeric,outer_gap_rem numeric'
          rowFields='label varchar,value varchar,help varchar'
        }
        await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${table}" (
          _order integer NOT NULL,_parent_id integer NOT NULL,_path text NOT NULL,
          id ${version?'serial':'varchar'} PRIMARY KEY,title varchar,description varchar${fields},source varchar,
          ${version?'_uuid varchar,':''}block_name varchar,block_id varchar,section_key varchar,
          CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${parent}"(id) ON DELETE CASCADE)`)
        await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${rows}" (
          _order integer NOT NULL,_parent_id ${version?'integer':'varchar'} NOT NULL,
          id ${version?'serial':'varchar'} PRIMARY KEY,${rowFields}${version?',_uuid varchar':''},
          CONSTRAINT "${rows}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${table}"(id) ON DELETE CASCADE)`)
        for(const t of [table,rows])for(const field of t===table?['_order','_parent_id','_path']:['_order','_parent_id']){
          await client.query(`CREATE INDEX IF NOT EXISTS "${(t+'_'+field.slice(1)+'_idx').slice(0,63)}" ON ${ns}."${t}"("${field}")`)
        }
      }
    }
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows,pages)
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows,versions)
    await client.query(apply?'COMMIT':'ROLLBACK')
    return {mode:apply?'applied':'preview-rolled-back',tables:12,pagesPreserved:pages.length,versionsPreserved:versions.length}
  }catch(error){await client.query('ROLLBACK');throw error}
}
