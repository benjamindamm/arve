import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { inventory, checkInventory, files } from './inventory.mjs'
import { mkdtempSync, rmSync, unlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { installTestMedia } from './test-media.mjs'

// Only use an explicitly supplied disposable clone of the synthetic fixture.
// The alterations are in rolled-back transactions on the same psql connection.
const db = process.argv[2]
assert.match(db, /^[a-f0-9]{12,64}$/)
const query = (sql) =>
  execFileSync(
    'docker',
    [
      'exec',
      db,
      'psql',
      '-qXAt',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'postgres',
      '-d',
      'arve_stability_loss',
      '-c',
      sql,
    ],
    { encoding: 'utf8' },
  ).trim()
assert.equal(query("select count(*) from users where email='admin@editor.test'"), '1')
const expected = inventory(query)
for (const table of [
  '_pages_v_blocks_guideline',
  'payload_preferences_rels',
  '_system_module_configurations_v_version_modules',
  '_implementations_v',
  'payload_preferences',
  'review_messages',
  'publication_events',
]) {
  const after = inventory((sql) =>
    sql.includes('pg_tables')
      ? query(sql)
      : query(
          'BEGIN; DELETE FROM "' +
            table +
            '" WHERE ctid=(SELECT ctid FROM "' +
            table +
            '" LIMIT 1); ' +
            sql +
            ';ROLLBACK;',
        ),
  )
  assert.notEqual(after[table], expected[table], table)
  assert.throws(
    () => checkInventory({ [table]: after[table] }, { [table]: expected[table] }),
    new RegExp(table),
  )
}
checkInventory(inventory(query), expected)
const root = mkdtempSync(join(tmpdir(), 'arve-loss-'))
try {
  installTestMedia(root)
  const media = join(root, 'media'),
    before = files(media)
  unlinkSync(join(media, 'alpha.gif'))
  assert.throws(() => checkInventory(files(media), before), /alpha.gif/)
} finally {
  rmSync(root, { recursive: true, force: true })
}
console.log(
  'PASS nested blocks, relationships, module bindings, implementations, preferences, discussion, events and media loss',
)
