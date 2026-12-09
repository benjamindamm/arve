import handbookSnapshotData from './content/handbook-snapshot.json'
const snapshot: any = handbookSnapshotData
const pageCount = snapshot.format === 2 ? snapshot.systems.reduce((sum: number, entry: any) => sum + entry.pages.length, 0) : snapshot.pages.length
/** First-start behaviour in a disposable database, never the configured application database. */
import assert from 'node:assert/strict'
import pg from 'pg'
import {spawnSync} from 'node:child_process'
const uri=process.env.DATABASE_URI;assert(uri)
const name='handbook_bootstrap_start_'+Date.now()+'_'+process.pid
const target=new URL(uri);target.pathname='/'+name
const client=new pg.Client({connectionString:uri});await client.connect()
try {
 await client.query('CREATE DATABASE "'+name+'"')
 const run=()=>spawnSync(process.execPath,['--import','tsx','scripts/setup-reference.ts'],{env:{...process.env,NODE_ENV:'production',DATABASE_URI:target.toString(),ARVE_BOOTSTRAP_REFERENCE:'1',ARVE_BOOTSTRAP_FILE:''},encoding:'utf8'})
 const first=run();assert.equal(first.status,0,first.stdout+first.stderr);assert.match(first.stdout,new RegExp('"create":'+pageCount))
 const db=new pg.Client({connectionString:target.toString()});await db.connect()
 try {
  await db.query('UPDATE pages SET summary=$1 WHERE slug=$2',['Editorial change survives restart','shadcn-interaktion'])
  const second=run();assert.equal(second.status,0,second.stdout+second.stderr);assert.match(second.stdout,/"system":"unchanged"/)
  const counts=await db.query('SELECT _status, COUNT(*) FROM pages GROUP BY _status'); assert.deepEqual(counts.rows,[{_status:'published',count:String(pageCount)}])
  const edited=await db.query('SELECT summary FROM pages WHERE slug=$1',['shadcn-interaktion']);assert.equal(edited.rows[0]?.summary,'Editorial change survives restart')
 } finally {await db.end()}
 console.log('PASS: production first start installs all reference pages; restart preserves editorial changes.')
} finally {await client.query('DROP DATABASE IF EXISTS "'+name+'" WITH (FORCE)');await client.end()}
