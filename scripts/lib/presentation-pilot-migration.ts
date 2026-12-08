import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import type pg from 'pg'

export async function upgradePresentationPilot(c: pg.Client, {apply = false, schema = 'public'}: {apply?: boolean; schema?: string} = {}) {
  assert(schema === 'public' || /^handbook_bootstrap_[a-z0-9_]+$/.test(schema), 'Only the application or isolated test schema is allowed')
  const ns = '"' + schema + '"'
  await c.query('BEGIN')
  try {
    await c.query('SELECT pg_advisory_xact_lock(198734,1016)')
    const beforePages = await c.query(`SELECT id,slug,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    const beforeVersions = await c.query(`SELECT id,parent_id,latest,updated_at FROM ${ns}._pages_v ORDER BY id`)
    let sql = await readFile(new URL('../migrations/20261209-presentation-pilot.sql', import.meta.url), 'utf8')
    if (schema !== 'public') sql = sql.replaceAll('public.', ns + '.')
    await c.query(sql)
    const afterPages = await c.query(`SELECT id,slug,_status,updated_at FROM ${ns}.pages ORDER BY id`)
    const afterVersions = await c.query(`SELECT id,parent_id,latest,updated_at FROM ${ns}._pages_v ORDER BY id`)
    assert.deepEqual(afterPages.rows, beforePages.rows, 'Pages changed during schema upgrade')
    assert.deepEqual(afterVersions.rows, beforeVersions.rows, 'Page versions changed during schema upgrade')
    await c.query(apply ? 'COMMIT' : 'ROLLBACK')
    return {mode: apply ? 'applied' : 'preview-rolled-back', pagesPreserved: beforePages.rowCount, versionsPreserved: beforeVersions.rowCount}
  } catch (error) {
    await c.query('ROLLBACK')
    throw error
  }
}
