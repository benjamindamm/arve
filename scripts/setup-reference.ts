/** First-run reference setup. Existing shadcn content is never changed. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import pg from 'pg'
import { bootstrap, connect } from './bootstrap-handbook'
import {BootstrapFormatError,readBootstrapFile} from './lib/bootstrap-format'
import {normalizeSnapshot} from '../src/docs/snapshot-format'
import {singleSystem} from './lib/bootstrap-format'
import {applySchemaBaseline} from './lib/schema-baseline'
import {importInitialContent} from './lib/initial-content'
import {resolveReferenceSystems} from './lib/reference-selection'
async function main() {
  // File and relation validation always happen before the first database access.
  const custom=process.env.ARVE_BOOTSTRAP_FILE?await readBootstrapFile(process.env.ARVE_BOOTSTRAP_FILE):undefined
  const snapshot=normalizeSnapshot(JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8')))
  const available=snapshot.systems.map((seed:any)=>seed.system.slug)
  const selected=resolveReferenceSystems(process.env.ARVE_REFERENCE_SYSTEMS,process.env.ARVE_BOOTSTRAP_REFERENCE,available)
  const reference=selected.length>0
  assert(!(reference&&custom&&selected.includes(singleSystem(custom.snapshot).system.slug)),'Custom import duplicates a selected reference system; deselect it with ARVE_REFERENCE_SYSTEMS.')
  const uri = process.env.DATABASE_URI; assert(uri,'DATABASE_URI required')
  const client = new pg.Client({connectionString:uri}); await client.connect()
  let payload: any
  try {
    // All setup processes use the same advisory lock, including first schema creation.
    await client.query('SELECT pg_advisory_lock(198734, 1001)')
    const tables = await client.query("SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname !~ '^pg_' AND n.nspname <> 'information_schema' AND c.relkind IN ('r','p','v','m','S','f') LIMIT 1")
    if(tables.rowCount === 0) await applySchemaBaseline(uri)
    payload = await connect(uri,undefined,false)
    if(reference){
      let tombstones = new Set<string>()
      try{
        const rows = await payload.find({collection:'seed-tombstones',pagination:false,depth:0})
        tombstones = new Set(rows.docs.map((doc:any)=>doc.systemSlug))
      }catch{}
      const seeds = snapshot.systems.filter((seed:any)=>selected.includes(seed.system.slug))
      const removed = seeds.filter((seed:any)=>tombstones.has(seed.system.slug)).map((seed:any)=>seed.system.slug)
      const remaining = seeds.filter((seed:any)=>!tombstones.has(seed.system.slug))
      const filtered = remaining.length ? {...snapshot,systems:remaining} : null
      if(!filtered) console.log(JSON.stringify({reference:'skipped',selected,deleted:removed}))
      else{
        const result = await bootstrap(payload,filtered,true,{skipExisting:true})
        console.log(JSON.stringify({reference:'handbook',selected,...result,deleted:removed}))
      }
    }
    if(custom)console.log(JSON.stringify({bootstrapFile:true,...await importInitialContent(payload,client,custom)}))
    if(!reference&&!custom)console.log('Reference setup disabled; empty schema prepared.')
  } finally {
    if(payload) await payload.destroy()
    await client.query('SELECT pg_advisory_unlock(198734, 1001)')
    await client.end()
  }
}
main().then(()=>process.exit(0)).catch(error=>{console.error(error instanceof assert.AssertionError||error instanceof BootstrapFormatError ? error.message : 'Initial setup failed. Check bootstrap file, database availability and schema; connection details suppressed.');process.exit(1)})
