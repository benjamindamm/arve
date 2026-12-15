import { test } from 'node:test'
import assert from 'node:assert/strict'
import { currentReview, sessionReview, type Session } from '../../src/docs/review/data'
import type { PayloadRequest } from 'payload'

test('detail, list and transactional reads agree without reauthentication or preferences in the decision', async () => {
  const req = { transactionID: 42 } as PayloadRequest
  const system = { id: 7, slug: 'example', name: 'Example', updatedAt: 'today' }
  const page = {
    id: 12,
    slug: 'guide',
    title: 'Guide',
    designSystem: 7,
    updatedAt: 'today',
    _status: 'published',
  }
  const draft = {
    ...page,
    _status: 'draft',
    content: [{ blockType: 'presentationCard', pageSlug: 'target' }],
  }
  const target = { ...page, id: 13, slug: 'target' }
  const calls: any[] = []
  const payload = {
    config: { routes: { admin: '/admin' } },
    findByID(options: any) {
      calls.push(options)
      return draft
    },
    find(options: any) {
      calls.push(options)
      if (options.collection === 'design-systems') return { docs: [system] }
      if (options.collection === 'pages') {
        const docs = options.draft ? [draft, target] : [page, target]
        const filter = options.where?.id
        const slug = options.where?.slug?.equals
        return {
          docs: docs.filter((p) =>
            (!slug || p.slug === slug) && (!filter || filter.equals === p.id || filter.in?.includes(p.id)),
          ),
        }
      }
      return { docs: [] }
    },
  }
  const session = { payload, user: { id: 1 } } as unknown as Session
  const list = await sessionReview(session)
  const detail = (await sessionReview(session, 12)).detail!
  assert.equal(list.rows.find((r) => r.id === 12)?.stamp, detail.row.stamp)
  calls.length = 0
  assert.equal((await currentReview(session, 12, req))?.stamp, detail.row.stamp)
  assert(calls.every((c) => c.req === req && c.collection !== 'payload-preferences'))
  assert(
    calls
      .filter((c) => c.collection === 'pages' && !c.select)
      .every((c) => c.where.id || (c.where.slug?.equals && c.limit === 1)),
  )
  target.slug = 'changed-target'
  const updated = await currentReview(session, 12, req)
  assert.notEqual(updated?.stamp, detail.row.stamp)
  assert.equal(updated?.stamp, (await sessionReview(session, 12)).detail?.row.stamp)
})

test('changing the module used by this page invalidates the review without a page edit', async () => {
  const page = {
    id: 12,
    designSystem: 7,
    slug: 'guide',
    title: 'Guide',
    _status: 'draft',
    updatedAt: 'today',
    content: [{ id: '1', blockType: 'colorPalette', title: 'Example', colors: [] }],
  }
  let enabled = true
  const payload = {
    findByID: async () => page,
    find: async (o: any) => ({
      docs:
        o.collection === 'pages'
          ? o.draft
            ? [page]
            : []
          : o.collection === 'design-systems'
            ? [{ id: 7, name: 'Example', slug: 'example', updatedAt: 'today' }]
            : o.collection === 'system-module-configurations'
              ? [
                  {
                    publication: { contentHash: String(enabled) },
                    modules: [
                      {
                        moduleId: 'arve.color-specimens',
                        moduleApiVersion: 1,
                        moduleVersion: '0.3.0',
                        enabled,
                      },
                    ],
                  },
                ]
              : [],
    }),
  }
  const read = async () =>
    (await currentReview({ payload, user: { id: 1 } } as unknown as Session, 12))!.stamp
  const before = await read()
  enabled = false
  assert.notEqual(await read(), before)
})
