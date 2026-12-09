/** First-run reference setup. Existing shadcn content is never changed. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import pg from 'pg'
import { bootstrap, connect } from './bootstrap-handbook'
import {BootstrapFormatError,readBootstrapFile} from './lib/bootstrap-format'
import {applySchemaBaseline} from './lib/schema-baseline'
import {importInitialContent} from './lib/initial-content'
async function main() {
  // File and relation validation always happen before the first database access.
  const custom=process.env.ARVE_BOOTSTRAP_FILE?await readBootstrapFile(process.env.ARVE_BOOTSTRAP_FILE):undefined
  const reference=process.env.ARVE_BOOTSTRAP_REFERENCE !== '0'
  if(!reference&&!custom) { console.log('Reference setup disabled.'); return }
  assert(!(reference&&custom?.snapshot.system.slug==='shadcn'),'Custom shadcn import requires ARVE_BOOTSTRAP_REFERENCE=0.')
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
      const existing = await payload.find({collection:'design-systems',where:{slug:{equals:'shadcn'}},limit:1,depth:0})
      if(existing.docs.length) console.log('shadcn reference already present; existing content preserved.')
      else{
        const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
        const result = await bootstrap(payload,snapshot,true)
        console.log(JSON.stringify({reference:'shadcn',...result}))
      }
    }
    if(custom)console.log(JSON.stringify({bootstrapFile:true,...await importInitialContent(payload,client,custom)}))
  } finally {
    if(payload) await payload.destroy()
    await client.query('SELECT pg_advisory_unlock(198734, 1001)')
    await client.end()
  }
}
main().then(()=>process.exit(0)).catch(error=>{console.error(error instanceof assert.AssertionError||error instanceof BootstrapFormatError ? error.message : 'Initial setup failed. Check bootstrap file, database availability and schema; connection details suppressed.');process.exit(1)})
