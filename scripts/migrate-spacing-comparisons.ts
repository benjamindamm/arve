import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import pg from 'pg'
assert(process.env.DATABASE_URI, 'DATABASE_URI required')
const client = new pg.Client({ connectionString: process.env.DATABASE_URI })
const apply = process.argv.includes('--apply')
await client.connect()
try {
  await client.query('BEGIN')
  await client.query('SELECT pg_advisory_xact_lock(198734, 1214)')
  await client.query(
    await readFile(
      new URL('./migrations/20261213-spacing-comparisons.sql', import.meta.url),
      'utf8',
    ),
  )
  await client.query(apply ? 'COMMIT' : 'ROLLBACK')
  console.log(
    apply ? 'Abstandsvergleiche eingerichtet' : 'Probelauf zurückgerollt',
  )
} catch (e) {
  await client.query('ROLLBACK')
  throw e
} finally {
  await client.end()
}
