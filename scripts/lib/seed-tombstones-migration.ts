import assert from 'node:assert/strict'
import type pg from 'pg'

/** Tombstones for deliberately deleted reference systems. Existing content is not modified. */
export async function upgradeSeedTombstones(client: pg.Client, {schema = 'public', apply = false}: {schema?: string; apply?: boolean} = {}) {
  assert(schema === 'public' || /^handbook_bootstrap_[a-z0-9_]+$/.test(schema))
  const ns = '"' + schema + '"'
  await client.query('BEGIN')
  try {
    await client.query('SELECT pg_advisory_xact_lock(198734, 1013)')
    const before = (await client.query(`SELECT id, slug, name FROM ${ns}.design_systems ORDER BY id`)).rows
    await client.query(`CREATE TABLE IF NOT EXISTS ${ns}.seed_tombstones(id serial PRIMARY KEY,system_slug varchar NOT NULL,system_name varchar,deleted_at timestamptz(3) NOT NULL,deleted_by varchar,counts jsonb,updated_at timestamptz(3) NOT NULL DEFAULT now(),created_at timestamptz(3) NOT NULL DEFAULT now())`)
    await client.query(`CREATE UNIQUE INDEX IF NOT EXISTS seed_tombstones_system_slug_idx ON ${ns}.seed_tombstones(system_slug)`)
    await client.query(`CREATE INDEX IF NOT EXISTS seed_tombstones_updated_at_idx ON ${ns}.seed_tombstones(updated_at)`)
    await client.query(`CREATE INDEX IF NOT EXISTS seed_tombstones_created_at_idx ON ${ns}.seed_tombstones(created_at)`)
    await client.query(`ALTER TABLE ${ns}.payload_locked_documents_rels ADD COLUMN IF NOT EXISTS seed_tombstones_id integer`)
    const fk = await client.query('SELECT 1 FROM pg_constraint c JOIN pg_namespace n ON n.oid=c.connamespace WHERE n.nspname=$1 AND conname=$2', [schema, 'payload_locked_documents_rels_seed_tombstones_fk'])
    if (!fk.rowCount) await client.query(`ALTER TABLE ${ns}.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_seed_tombstones_fk FOREIGN KEY(seed_tombstones_id) REFERENCES ${ns}.seed_tombstones(id) ON DELETE CASCADE`)
    await client.query(`CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_seed_tombstones_id_idx ON ${ns}.payload_locked_documents_rels(seed_tombstones_id)`)
    assert.deepEqual((await client.query(`SELECT id, slug, name FROM ${ns}.design_systems ORDER BY id`)).rows, before)
    await client.query(apply ? 'COMMIT' : 'ROLLBACK')
    return {mode: apply ? 'applied' : 'preview-rolled-back', systemsPreserved: before.length}
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  }
}
