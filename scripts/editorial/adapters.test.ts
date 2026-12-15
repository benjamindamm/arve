import test from 'node:test'
import assert from 'node:assert/strict'
import { lockSystemPages } from '../../src/access/transaction-lock'
import { recordPublicationEvent } from '../../src/access/publication'

test('a changed adapter cannot silently skip the lock', async () => {
  for (const db of [{}, { sessions: { '1': { db: {} } } }]) {
    await assert.rejects(
      lockSystemPages({ transactionID: 1, payload: { db } } as any, 7, 2),
      /Datenbanktransaktion/,
    )
  }
  const params: number[][] = []
  await lockSystemPages(
    {
      transactionID: 1,
      payload: {
        db: {
          sessions: {
            1: {
              db: {
                execute: async (q: any) =>
                  params.push(q.queryChunks.filter((c: any) => typeof c === 'number')),
              },
            },
          },
        },
      },
    } as any,
    7,
    6,
    2,
    6,
  )
  assert.deepEqual(params, [
    [198739, 1],
    [198738, 7],
    [198735, 2],
    [198735, 6],
  ])
})
test('missing, ambiguous or stale versions stop the event write', async () => {
  const doc = { id: 3, updatedAt: 'current', _status: 'draft' }
  const row = { id: 4, version: doc }
  for (const docs of [[], [row, row], [{ ...row, version: { ...doc, updatedAt: 'old' } }]]) {
    const req = {
      user: { id: 1 },
      payload: { findVersions: async () => ({ docs }), create: () => assert.fail('unexpected audit write') },
    }
    await assert.rejects(
      async () => recordPublicationEvent({ req, doc, context: {}, collection: { slug: 'pages' } } as any),
      /Versionsnachweis/,
    )
  }
})

test('matching timestamps must not hide mismatched parent or content', async () => {
  for (const slug of ['pages', 'implementations', 'system-module-configurations']) {
    const doc = {
      id: 12,
      designSystem: 7,
      updatedAt: 'today',
      _status: 'draft',
      name: 'A',
      title: 'A',
      modules: [],
    }
    for (const row of [
      { id: 40, parent: 13, version: doc },
      { id: 41, parent: 12, version: { ...doc, title: 'B', name: 'B', modules: [{ enabled: true }] } },
    ]) {
      let written = false
      const req = {
        user: { id: 1 },
        payload: {
          findVersions: async () => ({ docs: [row] }),
          create: async () => {
            written = true
          },
        },
      }
      await assert.rejects(
        async () =>
          recordPublicationEvent({ doc, req, collection: { slug }, operation: 'update', context: {} } as any),
        /Versionsnachweis/,
      )
      assert.equal(written, false)
    }
  }
})
