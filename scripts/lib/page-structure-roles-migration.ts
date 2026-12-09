import assert from 'node:assert/strict'
import type pg from 'pg'

/** Adds hierarchy and authoring-skill columns. Existing pages and versions stay unchanged. */
export async function upgradePageStructureRoles(client: pg.Client, {schema = 'public', apply = false}: {schema?: string; apply?: boolean} = {}) {
  assert(schema === 'public' || /^handbook_bootstrap_[a-z0-9_]+$/.test(schema))
  const ns = '"' + schema + '"'
  await client.query('BEGIN')
  try {
    await client.query('SELECT pg_advisory_xact_lock(198734, 1015)')
    const before = (await client.query(`SELECT COUNT(*) FROM ${ns}.pages`)).rows[0].count
    for (const [table, prefix] of [[`${ns}.pages`, ''], [`${ns}._pages_v`, 'version_']] as const) {
      for (const field of ['structure_role', 'chapter_role', 'path_mode', 'authoring_skill_mode', 'authoring_skill']) {
        await client.query(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS "${prefix}${field}" character varying`)
      }
    }
    const after = (await client.query(`SELECT COUNT(*) FROM ${ns}.pages`)).rows[0].count
    assert.equal(after, before)
    await client.query(apply ? 'COMMIT' : 'ROLLBACK')
    return {mode: apply ? 'applied' : 'preview-rolled-back', pagesPreserved: before}
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  }
}
