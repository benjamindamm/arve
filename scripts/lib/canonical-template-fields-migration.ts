import assert from 'node:assert/strict'
import type pg from 'pg'

/** Adds the canonical template columns. Existing pages and versions stay untouched. */
export async function upgradeCanonicalTemplateFields(client: pg.Client, {schema = 'public', apply = false}: {schema?: string; apply?: boolean} = {}) {
  assert(schema === 'public' || /^handbook_bootstrap_[a-z0-9_]+$/.test(schema))
  const ns = '"' + schema + '"'
  await client.query('BEGIN')
  try {
    await client.query('SELECT pg_advisory_xact_lock(198734, 1014)')
    const before = (await client.query(`SELECT COUNT(*) FROM ${ns}.pages`)).rows[0].count
    for (const table of [`${ns}.pages`, `${ns}._pages_v`]) {
      const version = table.endsWith('_pages_v') ? 'version_' : ''
      for (const field of [
        'overview_purpose', 'overview_start', 'overview_examples', 'overview_boundaries', 'overview_sources', 'overview_notes', 'notes', 'component_example', 'component_variants', 'component_labels', 'component_keyboard', 'component_semantics', 'component_sources',
        'foundation_notes',
        'guide_task', 'guide_example', 'guide_rules', 'guide_states', 'guide_sources', 'guide_notes',
        'layout_notes', 'pattern_notes', 'component_notes',
      ]) {
        await client.query(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS "${version}template_${field}" character varying`)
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
