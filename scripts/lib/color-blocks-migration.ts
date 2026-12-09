import assert from 'node:assert/strict'
import type pg from 'pg'

/** Add only the two content block families, including their versioned children. */
export async function upgradeColorBlocks(client:pg.Client,{schema='public',apply=false}:{schema?:string;apply?:boolean}={}){
  assert(schema==='public'||/^handbook_bootstrap_[a-z0-9_]+$/.test(schema),'Invalid target schema')
  const ns=`"${schema}"`
  await client.query('BEGIN')
  try{
    await client.query('SELECT pg_advisory_xact_lock(198734,1007)')
    const before=(await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows
    const versions=(await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows
    for(const [prefix,parent,version]of [['pages_blocks_','pages',false],['_pages_v_blocks_','_pages_v',true]] as const){
      for(const [kind,child]of [['color_palette','colors'],['contrast_comparison','pairs']] as const){
        const table=prefix+kind,rows=table+'_'+child
        const previewType='enum_'+rows+'_preview'
        if(child==='pairs'){
          const exists=await client.query('SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname=$1 AND t.typname=$2',[schema,previewType])
          if(!exists.rowCount)await client.query(`CREATE TYPE ${ns}."${previewType}" AS ENUM ('text','action','boundary','focus')`)
        }
        await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${table}" (
          _order integer NOT NULL,_parent_id integer NOT NULL,_path text NOT NULL,
          id ${version?'serial':'varchar'} PRIMARY KEY,title varchar,description varchar,source varchar,
          ${version?'_uuid varchar,':''}block_id varchar,section_key varchar,block_name varchar,
          CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${parent}"(id) ON DELETE CASCADE)`)
        if(kind==='contrast_comparison')await client.query(`ALTER TABLE ${ns}."${table}" ADD COLUMN IF NOT EXISTS initially_visible numeric DEFAULT 4`)
        const fields=child==='colors'?'name varchar,value varchar,token varchar,usage varchar':`label varchar,preview ${ns}."${previewType}" DEFAULT 'text',foreground_name varchar,foreground varchar,background_name varchar,background varchar,sample varchar,target numeric,context varchar`
        await client.query(`CREATE TABLE IF NOT EXISTS ${ns}."${rows}" (
          _order integer NOT NULL,_parent_id ${version?'integer':'varchar'} NOT NULL,
          id ${version?'serial':'varchar'} PRIMARY KEY,${fields}${version?',_uuid varchar':''},
          CONSTRAINT "${rows}_parent_id_fk" FOREIGN KEY (_parent_id) REFERENCES ${ns}."${table}"(id) ON DELETE CASCADE)`)
        for(const t of [table,rows])for(const field of t===table?['_order','_parent_id','_path']:['_order','_parent_id']){
          const index=(t+'_'+field.slice(1)+'_idx').slice(0,63)
          await client.query(`CREATE INDEX IF NOT EXISTS "${index}" ON ${ns}."${t}"("${field}")`)
        }
      }
    }
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}.pages ORDER BY id`)).rows,before)
    assert.deepEqual((await client.query(`SELECT * FROM ${ns}._pages_v ORDER BY id`)).rows,versions)
    await client.query(apply?'COMMIT':'ROLLBACK')
    return {mode:apply?'applied':'preview-rolled-back',tables:8,pagesPreserved:before.length,versionsPreserved:versions.length}
  }catch(error){await client.query('ROLLBACK');throw error}
}
