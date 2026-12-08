import assert from 'node:assert/strict'
import pg from 'pg'
const uri=process.env.DATABASE_URI;assert(uri)
const sourceUri=(()=>{const url=new URL(uri);url.pathname='/design_system';return url.toString()})()
const target=new pg.Client({connectionString:uri}),source=new pg.Client({connectionString:sourceUri})
await target.connect();await source.connect()
try{
 const pages=async(client:pg.Client)=> (await client.query("select id,slug,title,page_type,_status from pages where design_system_id=1 order by id")).rows
 assert.deepEqual(await pages(target),await pages(source),'Reference pages, slugs, types and statuses must stay unchanged')
 const systems=async(client:pg.Client)=> (await client.query("select id,slug,name,theme,home_id from design_systems where id=1")).rows
 assert.deepEqual(await systems(target),await systems(source),'Design system settings must stay unchanged')
 const implementations=async(client:pg.Client)=> (await client.query("select i.id,i.name,i.platform,i._status from implementations i join pages p on p.id=i.component_page_id where p.design_system_id=1 order by i.id")).rows
 assert.deepEqual(await implementations(target),await implementations(source),'Implementations must stay unchanged')
 const events=async(client:pg.Client)=> (await client.query("select action,document_i_d,content_hash from publication_events where design_system_id=1 and document_type in ('pages','implementations') order by id")).rows
 assert.deepEqual(await events(target),await events(source),'Published page/implementation approvals must stay unchanged')
 const tables=(await target.query("select t.tablename from pg_tables t where t.schemaname='public' and t.tablename like 'pages_blocks_%' and exists (select 1 from information_schema.columns c where c.table_schema='public' and c.table_name=t.tablename and c.column_name='_path') order by 1")).rows
 for(const {tablename} of tables){
  const count=async(client:pg.Client)=> (await client.query(`select count(*)::int c from "${tablename}" t join pages p on p.id=t._parent_id where p.design_system_id=1`)).rows[0].c
  assert.equal(await count(target),await count(source),`Block data changed in ${tablename}`)
 }
 console.log(JSON.stringify({status:'PASS',scope:'original vs isolated database',pages:(await pages(target)).length,implementations:(await implementations(target)).length,approvalsUnchanged:true,blocksUnchanged:true}))
}finally{await target.end();await source.end()}
process.exit(0)
