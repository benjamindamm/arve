import assert from 'node:assert/strict'
import type pg from 'pg'
import {readFile} from 'node:fs/promises'

export async function upgradeCatalogue(client: pg.Client, {schema = 'public', apply = false}: {schema?: string; apply?: boolean} = {}) {
  assert(schema === 'public' || /^handbook_bootstrap_[a-z0-9_]+$/.test(schema))
  const sql = await readFile('scripts/migrations/20261209-catalogue-categories.sql', 'utf8')
  await client.query('BEGIN')
  try {
    await client.query('SELECT pg_advisory_xact_lock(198734, 1016)')
    const before = (await client.query(`SELECT COUNT(*) FROM "${schema}".pages`)).rows[0].count
    await client.query(sql)
    const after = (await client.query(`SELECT COUNT(*) FROM "${schema}".pages`)).rows[0].count
    assert.equal(after, before)
    await client.query(apply ? 'COMMIT' : 'ROLLBACK')
    return {mode: apply ? 'applied' : 'preview-rolled-back', pagesPreserved: before}
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  }
}
