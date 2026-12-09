import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import pg from 'pg'

/**
 * Apply the committed baseline to an empty database.
 * The seed and every later schema extension stay additive; existing data is never touched.
 */export async function applySchemaBaseline(uri: string) {
  const sql = await readFile(resolve('scripts/schema/baseline.sql'), 'utf8')
  const client = new pg.Client({connectionString: uri})
  await client.connect()
  try {
    const tables = await client.query("SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname !~ '^pg_' AND n.nspname <> 'information_schema' AND c.relkind IN ('r','p','v','m','S','f') LIMIT 1")
    assert.equal(tables.rowCount, 0, 'Schema baseline requires an empty database')
    await client.query(sql)
    const marker = await client.query("SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='pages' AND column_name='search_metadata'")
    assert.equal(marker.rowCount, 1, 'Schema baseline is outdated; regenerate it before starting.')
  } finally {
    await client.end()
  }
}
