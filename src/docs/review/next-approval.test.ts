import assert from 'node:assert/strict'
import { test } from 'node:test'
import { nextApproval, pickApproval } from './next-approval'
import type { Session } from './data'

const systems = new Map([
  [1, 'Eins'],
  [2, 'Zwei'],
])
const draft = (id: number, designSystem = 1) => ({
  id,
  designSystem,
  title: 'Seite ' + id,
  _status: 'draft' as const,
  editorialStatus: 'review' as const,
})
test('prefers the current system, keeps dashboard order and counts all pending decisions', () => {
  assert.deepEqual(pickApproval([draft(9, 2), draft(5), draft(2)], systems, 1, 1), {
    id: 5,
    title: 'Seite 5',
    system: 'Eins',
    remaining: 3,
  })
  assert.equal(pickApproval([draft(9, 2)], systems, 1, 1)?.system, 'Zwei')
})
test('excludes the current page, restricted systems and stale or resolved revisions', () => {
  assert.equal(
    pickApproval(
      [
        draft(1),
        draft(2, 3),
        { ...draft(3), _status: 'published' },
        { ...draft(4), editorialStatus: 'checked' },
        { ...draft(5), editorialStatus: 'clarify' },
        { ...draft(6), editorialStatus: 'draft' },
      ],
      systems,
      1,
      1,
    ),
    null,
  )
})
test('only human publishers can load a queue, with normal access checks for every read', async () => {
  const user = {
    collection: 'users',
    accountKind: 'human',
    memberships: [
      { role: 'publisher', designSystem: 1 },
      { role: 'author', designSystem: 2 },
    ],
  }
  const session = {
    user,
    payload: {
      findByID: async ({ overrideAccess }: any) => {
        assert.equal(overrideAccess, false)
        return { designSystem: 1 }
      },
      find: async ({ overrideAccess, collection, where }: any) => {
        assert.equal(overrideAccess, false)
        if (collection === 'design-systems')
          return {
            docs: [
              { id: 1, name: 'Eins' },
              { id: 2, name: 'Zwei' },
            ],
          }
        assert.deepEqual(where.designSystem.in, [1])
        return { docs: [draft(9, 2), draft(3)] }
      },
    },
  } as unknown as Session
  assert.deepEqual(await nextApproval(session, 1), { id: 3, title: 'Seite 3', system: 'Eins', remaining: 1 })
  user.memberships[0].role = 'author'
  assert.equal(await nextApproval(session, 1), undefined)
  user.accountKind = 'agent'
  assert.equal(await nextApproval(session, 1), undefined)
})
