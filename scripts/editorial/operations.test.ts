import test from 'node:test'
import assert from 'node:assert/strict'
import { saveDraft, placeDraft, restoreDraft, verifyWrite, appendEvent } from '../../src/editorial/operations'
import { decidePage } from '../../src/editorial/decisions'
import { contentHash } from '../../src/editorial/publication'
import { decisionAuthority } from '../../src/editorial/evidence'
import { hasSystemRole } from '../../src/editorial/roles'

test('an independent store rejects stale placement and saves a merged draft', async () => {
  const record = { updatedAt: '21', title: 'Current', _status: 'draft' }
  const input = { title: 'Local', _status: 'published' }
  const store = {
    read: async () => record,
    save: async (data: Record<string, unknown>) => Object.assign(record, data),
  }
  for (const operation of [() => saveDraft(store, '20', input), () => placeDraft(store, '20', 3, 20)]) {
    await assert.rejects(operation(), { status: 409 })
    assert.equal(record.title, 'Current')
    assert.equal(input.title, 'Local')
  }
  await saveDraft(store, '21', { ...input, title: record.title + ' + ' + input.title })
  assert.equal(record.title, 'Current + Local')
  assert.equal(record._status, 'draft')
  await placeDraft(store, '21', 3, 20)
  const restored = await restoreDraft({ id: 4 }, 10, async (id, draft) => ({ id, draft }))
  assert.deepEqual(restored, { id: 10, draft: true })
  await assert.rejects(
    restoreDraft(null, 10, async () => assert.fail()),
    { status: 403 },
  )
})
test('decision only commits a matching approval and version', async () => {
  const page = {
    id: 1,
    title: 'New',
    _status: 'draft',
    updatedAt: 'now',
    designSystem: 2,
    editorialStatus: 'draft',
  }
  let commits = 0
  const store = {
    async transaction(id: number, perform: Function) {
      const copy = { ...page }
      await perform({
        read: async () => ({ stamp: 'current', page: copy }),
        save: async (data: object) =>
          Object.assign(copy, data, { publication: { reviewedHash: contentHash('pages', copy) } }),
      })
      Object.assign(page, copy)
      commits++
    },
  }
  await assert.rejects(decidePage(store, 1, { action: 'publish', stamp: 'old', note: '' }), { status: 409 })
  assert.equal(commits, 0)
  await decidePage(store, 1, { action: 'publish', stamp: 'current', note: '' })
  assert.equal(page._status, 'published')
  const result = await verifyWrite(
    { latest: async () => [{ parent: 1, id: 99, version: { ...page, designSystem: { id: 2 } } }] },
    'pages',
    page,
  )
  const events: unknown[] = []
  await appendEvent(
    { append: async (e) => events.push(e) },
    { versionID: result.versionID, contentHash: contentHash('pages', result.stored) },
  )
  assert.equal(events.length, 1)
})
test('human approval cannot be inherited through an agent publisher membership', () => {
  const agent = {
    collection: 'users',
    id: 1,
    accountKind: 'agent',
    memberships: [{ designSystem: 2, role: 'publisher', assignment: 'Task' }],
  }
  assert.equal(hasSystemRole(agent, 2, 'publisher'), false)
  assert.equal(hasSystemRole(agent, 2, 'author'), true)
  assert.throws(() => decisionAuthority(agent, 2, 1, false), { status: 403 })
  assert.throws(() => decisionAuthority({ ...agent, accountKind: 'unknown' }, 2, 1, false), { status: 403 })
})

test('version checks compare populated catalogue categories by ID and retain the rest of the catalogue', async () => {
  const version = { _status: 'draft', updatedAt: 'now', catalogue: { category: 1, description: 'Example' } }
  const store = { latest: async () => [{ id: 7, parent: 3, version }] }
  const check = (id: number, description = 'Example') =>
    verifyWrite(store, 'pages', { ...version, id: 3, catalogue: { category: { id, key: 'choose' }, description } })
  assert.equal((await check(1)).versionID, 7)
  await assert.rejects(check(2))
  await assert.rejects(check(1, 'Changed'))
})
