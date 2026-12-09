/** Read-only: every seeded page follows the canonical structure of its page type. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {normalizeSnapshot} from '../src/docs/snapshot-format'
import {validatePageStructure} from '../src/docs/page-structure-validation'

const snapshot = normalizeSnapshot(JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8')))
let pages = 0
for (const seed of snapshot.systems) {
  for (const page of seed.pages) {
    const review = validatePageStructure(page)
    assert.deepEqual(review.errors, [], `${seed.system.slug}/${page.slug}: ${review.errors.join(' ')}`)
    pages++
  }
}
console.log(JSON.stringify({status: 'PASS', systems: snapshot.systems.length, pages}))
