/** Integration: only a newly named isolated schema is initialized and mutated. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {bootstrap, connect} from './bootstrap-handbook'
import {deleteDesignSystem} from '../src/access/system-deletion'

const schema = 'handbook_bootstrap_delete_' + Date.now() + '_' + process.pid
const uri = process.env.BOOTSTRAP_TEST_DATABASE_URI ?? process.env.DATABASE_URI
assert(uri, 'BOOTSTRAP_TEST_DATABASE_URI is required')
const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
let payload: any
try {
  payload = await connect(uri, schema, true)
  const seeded = await bootstrap(payload, snapshot, true)
  const totalPages = [2,3].includes(snapshot.format) ? snapshot.systems.reduce((sum: number, entry: any) => sum + entry.pages.length, 0) : snapshot.pages.length
  assert.equal(seeded.pages.create, totalPages)
  const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'shadcn'}}, pagination: false, depth: 0})).docs[0]
  // The reference snapshot ships one published system; the untouchable neighbour is created here on purpose.
  const remainingSystem = await payload.create({collection: 'design-systems', data: {slug: 'unrelated-system', name: 'Unrelated system'}})
  const remainingPage = await payload.create({collection: 'pages', depth: 0, data: {slug: 'unrelated-page', title: 'Unrelated page', designSystem: remainingSystem.id, pageType: 'guide', _status: 'published'}, draft: false})
  const user = await payload.create({collection: 'users', data: {email: `delete-${process.pid}@example.test`, password: 'integration-only-123', isAdministrator: true, memberships: [{designSystem: system.id, role: 'publisher'}]}})
  const scoped = async (collection: string) => (await payload.find({collection: collection as any, where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).totalDocs
  const before = {
    pages: await scoped('pages'),
    implementations: (await payload.find({collection: 'implementations', pagination: false, depth: 0})).totalDocs,
    bindings: await scoped('contract-bindings'),
    events: await scoped('publication-events'),
    otherPages: (await payload.find({collection: 'pages', pagination: false, depth: 0, draft: true})).totalDocs - await scoped('pages'),
    systems: (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).totalDocs,
  }
  const admin = {id: user.id, collection: 'users', email: user.email, isAdministrator: true}
  const run = async (confirm: string) => {
    const transactionID = await payload.db.beginTransaction()
    try {
      const result = await deleteDesignSystem(payload, system.id, {req: {transactionID, user: admin} as any, actor: user.email, confirm})
      await payload.db.commitTransaction(transactionID)
      return result
    } catch (error) {
      await payload.db.rollbackTransaction(transactionID)
      throw error
    }
  }
  await assert.rejects(() => run('wrong'), /Bestätigung/)
  await assert.rejects(() => deleteDesignSystem(payload, system.id, {req: {user: {id: 99, collection: 'users', isAdministrator: false}} as any, actor: 'author', confirm: 'shadcn'}), /Administratoren/)
  assert.equal((await payload.find({collection: 'pages', pagination: false, depth: 0, draft: true})).totalDocs, before.pages + before.otherPages)
  const result = await run('shadcn')
  assert.equal(result.counts.pages, before.pages)
  assert.equal(result.counts.implementations, before.implementations)
  assert.equal(result.counts.contractBindings, before.bindings)
  assert.equal(result.counts.publicationEvents, before.events)
  assert.equal(result.counts.memberships, 1)
  assert.equal((await payload.find({collection: 'design-systems', pagination: false, depth: 0})).totalDocs, before.systems - 1, 'Other systems remain')
  assert.deepEqual(await payload.findByID({collection: 'pages', id: remainingPage.id, depth: 0}), remainingPage)
  assert.equal((await payload.find({collection: 'pages', pagination: false, depth: 0, draft: true})).totalDocs, before.otherPages, 'Only pages of other systems remain')
  for (const collection of ['implementations', 'contract-bindings', 'publication-events']) {
    assert.equal((await payload.find({collection: collection as any, pagination: false, depth: 0, draft: true})).totalDocs, 0, collection + ' must be empty')
  }
  const after = await payload.findByID({collection: 'users', id: user.id, depth: 0})
  assert.equal((after.memberships ?? []).length, 0, 'Membership of the deleted system is removed')
  const tombstone = (await payload.find({collection: 'seed-tombstones', pagination: false, depth: 0})).docs[0]
  assert.equal(tombstone.systemSlug, 'shadcn')
  assert.equal(tombstone.counts.pages, before.pages)

  // The first start must not recreate a deleted reference system.
  await bootstrap(payload, snapshot, true, {skipExisting: true})
  assert.equal((await payload.find({collection: 'design-systems', pagination: false, depth: 0})).totalDocs, before.systems - 1, 'Deleted system is not recreated')
  assert.equal((await payload.find({collection: 'seed-tombstones', pagination: false, depth: 0})).totalDocs, 1, 'Tombstone remains')
  assert.equal((await payload.find({collection: 'pages', pagination: false, depth: 0, draft: true})).totalDocs, before.otherPages)

  // Only an explicit restore removes the tombstone and recreates the content.
  await payload.delete({collection: 'seed-tombstones', id: tombstone.id, overrideAccess: true})
  const restored = await bootstrap(payload, snapshot, true)
  const shadcnPages = [2,3].includes(snapshot.format) ? snapshot.systems.find((entry: any) => entry.system.slug === 'shadcn').pages.length : snapshot.pages.length
  assert.equal(restored.pages.create, shadcnPages)
  const restoredSystem = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'shadcn'}}, pagination: false, depth: 0})).docs[0]
  const restoredHome = await payload.findByID({collection: 'pages', id: restoredSystem.home, depth: 0})
  const shadcnSeed = [2,3].includes(snapshot.format) ? snapshot.systems.find((entry: any) => entry.system.slug === 'shadcn') : snapshot
  assert.equal(restoredHome.slug, shadcnSeed.system.home)
  console.log(JSON.stringify({result: 'PASS', schema, checks: ['confirmation required', 'transactional cascade', 'membership removal', 'tombstone blocks reseed', 'explicit restore']}))
} finally {
  if (payload) await payload.destroy()
}
process.exit(0)
