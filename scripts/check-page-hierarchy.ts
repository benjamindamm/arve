/** Read-only: every seeded page has a canonical position in its system. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {normalizeSnapshot} from '../src/docs/snapshot-format'
import {hierarchyIssue} from '../src/access/page-hierarchy'

const snapshot = normalizeSnapshot(JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8')))
let pages = 0
for (const seed of snapshot.systems) {
  const bySlug = new Map(seed.pages.map((page: any) => [page.slug, page]))
  assert.equal(seed.pages.filter((page: any) => (page.structureRole ?? 'page') === 'home').length, 1, `${seed.system.slug}: exactly one home`)
  for (const page of seed.pages) {
    const parent = page.parent ? bySlug.get(page.parent) : null
    assert.equal(hierarchyIssue(page, parent as any), null, `${seed.system.slug}/${page.slug}`)
    pages++
  }
}
console.log(JSON.stringify({status: 'PASS', systems: snapshot.systems.length, pages}))
