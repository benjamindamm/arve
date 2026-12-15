import pg from 'pg'
import { readFile } from 'node:fs/promises'
const db = new pg.Client({ connectionString: process.env.DATABASE_URI })
const apply = process.argv.includes('--apply')
await db.connect()
try {
  await db.query('BEGIN')
  await db.query(
    await readFile(new URL('./migrations/20261213-editorial-evidence.sql', import.meta.url), 'utf8'),
  )
  const { rows } = await db.query(
    "SELECT count(*) AS unclassified FROM users WHERE account_kind IS NULL OR account_kind NOT IN ('agent','human')",
  )
  await db.query(apply ? 'COMMIT' : 'ROLLBACK')
  console.log({ applied: apply, ...rows[0] })
} finally {
  await db.end()
}
