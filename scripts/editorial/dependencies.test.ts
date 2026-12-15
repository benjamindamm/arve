import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { evidenceResolver } from '../../src/access/output-evidence'
import { sessionReview, currentReview, resetReviewIndex, type Session } from '../../src/docs/review/data'
import { attachEvidence } from '../../src/access/approval-evidence'

test('media, referenced content, presentation and build participate in approval', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'arve-proof-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const filename = join(root, 'image.gif')
  await writeFile(filename, 'first')
  const parent = { id: 11, designSystem: 3, parent: 12, title: 'Chapter' }
  const media = { id: 4, designSystem: 3, filename: 'image.gif', alt: 'Image' }
  const unused = { ...media, id: 5 }
  const page = {
    id: 12,
    designSystem: 3,
    parent: 11,
    title: 'Draft',
    updatedAt: 'v1',
    presentation: { key: 'grid', version: 1 },
    content: [{ blockType: 'guideline', image: 4 }],
  }
  const payload = {
    collections: { media: { config: { upload: { staticDir: root } } } },
    findByID: async () => ({ updatedAt: 'system' }),
    find: async ({ collection, where }: any) => ({
      docs:
        collection === 'pages'
          ? [parent]
          : collection === 'media'
            ? [where.id.equals === 4 ? media : unused]
            : [],
    }),
  }
  const proof = async (build = 'release') => (await evidenceResolver(payload, 3, undefined, [], build))(page)
  const first = await proof()
  assert.deepEqual(first.unresolved, [])
  unused.alt = 'updated'
  assert.equal((await proof()).hash, first.hash)
  assert.notEqual((await proof('new release')).hash, first.hash)
  parent.title = 'Updated chapter'
  assert.notEqual((await proof()).hash, first.hash)
  parent.title = 'Chapter'
  page.presentation.version++
  assert.notEqual((await proof()).hash, first.hash)
  page.presentation.version--
  media.alt = 'New alt'
  assert.notEqual((await proof()).hash, first.hash)
  media.alt = 'Image'
  const req: any = { user: { accountKind: 'human', id: 8 }, payload }
  const approval: any = {
    editorialStatus: 'checked',
    publication: { reviewedAt: 'now', reviewedHash: 'hash' },
  }
  await attachEvidence(req, 'pages', 3, page, approval, false, true)
  await writeFile(filename, 'replacement')
  assert.notEqual((await proof()).hash, first.hash)
  await assert.rejects(
    attachEvidence(req, 'pages', 3, { ...page, ...approval }, structuredClone(approval), false, true),
    { status: 409 },
  )
  await rm(filename)
  assert((await proof()).unresolved.length)
  await assert.rejects(attachEvidence(req, 'pages', 3, page, structuredClone(approval), false, true), {
    status: 409,
  })
})
test('package deployment needs a pinned artifact at the actual origin', async (t) => {
  const previous = process.env.ARVE_EXAMPLE_REVISIONS
  t.after(() => {
    if (previous == null) delete process.env.ARVE_EXAMPLE_REVISIONS
    else process.env.ARVE_EXAMPLE_REVISIONS = previous
  })
  const pkg = {
    manifest: {
      id: 'example',
      version: '1.0.0',
      entries: [{ id: 'control', renderUrl: 'https://example.test/control' }],
    },
    manifestHash: 'digest',
  }
  const payload = { find: async () => ({ docs: [] }) }
  const page = {
    id: 13,
    content: [
      { blockType: 'extensionExample', packageId: 'example', packageVersion: '1.0.0', entryId: 'control' },
    ],
  }
  const resolve = async (origin: string, byte: string) => {
    process.env.ARVE_EXAMPLE_REVISIONS = JSON.stringify({ digest: { origin, sha256: byte.repeat(64) } })
    return (await evidenceResolver(payload, 2, undefined, [pkg as any], 'release'))(page)
  }
  const first = await resolve('https://example.test', 'a')
  assert.deepEqual(first.unresolved, [])
  assert.notEqual((await resolve('https://example.test', 'b')).hash, first.hash)
  assert((await resolve('https://other.test', 'a')).unresolved.length)
})
test('rebuild after failed list refresh, changed assignment and independent decision', async () => {
  let visible = true,
    fail = false,
    reads = 0
  const page = { id: 1, slug: 'guide', designSystem: 2, title: 'Draft', updatedAt: '1', _status: 'draft' }
  const payload = {
    config: { routes: { admin: '/admin' } },
    findByID: async () => page,
    find: async (options: any) => {
      if (options.collection === 'design-systems')
        return { docs: [{ id: 2, name: 'System', slug: 'system' }] }
      if (options.collection !== 'pages' || !visible || !options.draft) return { docs: [] }
      if (!options.select) {
        reads++
        if (fail) throw Error('interrupted')
      }
      return { docs: [{ ...page }] }
    },
  }
  const session = { payload, user: { id: 1 } } as unknown as Session
  const first = await sessionReview(session)
  assert.deepEqual(await sessionReview(session), first)
  assert.equal(reads, 1)
  page.updatedAt = '2'
  page.title = 'Updated'
  fail = true
  await assert.rejects(sessionReview(session), /interrupted/)
  fail = false
  const refreshed = await sessionReview(session)
  assert.notEqual(first.rows[0].stamp, refreshed.rows[0].stamp)
  resetReviewIndex(payload)
  assert.deepEqual(await sessionReview(session), refreshed)
  page.title = 'Changed while editing'
  assert.notEqual((await currentReview(session, 1))?.stamp, refreshed.rows[0].stamp)
  visible = false
  assert.deepEqual((await sessionReview(session)).rows, [])
})

test('direct embeds require the exact verified URL, origin and artifact digest', async (t) => {
  const previous = process.env.ARVE_EXAMPLE_REVISIONS
  t.after(() => {
    if (previous == null) delete process.env.ARVE_EXAMPLE_REVISIONS
    else process.env.ARVE_EXAMPLE_REVISIONS = previous
  })
  const origin = 'https://example.test'
  const url = origin + '/v1/?example=a'
  const payload = {
    find: async ({ collection }: any) => ({
      docs: collection === 'extension-origins' ? [{ origin }] : [],
    }),
  }
  const resolve = async (key: string, host: string, sha256: string) => {
    process.env.ARVE_EXAMPLE_REVISIONS = JSON.stringify({ [key]: { origin: host, sha256 } })
    const proof = await evidenceResolver(payload, 2, undefined, [], 'release')
    return proof({ id: 1, content: [{ blockType: 'externalEmbed', url }] })
  }
  const digest = 'a'.repeat(64)
  const first = await resolve(url, origin, digest)
  assert.deepEqual(first.unresolved, [])
  assert.notEqual(first.hash, (await resolve(url, origin, 'b'.repeat(64))).hash)
  assert((await resolve(url + 'b', origin, digest)).unresolved.length)
  assert((await resolve(url, 'https://wrong.test', digest)).unresolved.length)
  assert((await resolve(url, origin, 'bad')).unresolved.length)
})

test('list reuses published targets and origin policy only within the same review', async () => {
  const parent = { id: 1, designSystem: 2, slug: 'chapter', _status: 'published' }
  const calls: string[] = []
  const payload = {
    find: async ({ collection }: any) => {
      calls.push(collection)
      return { docs: collection === 'pages' ? [parent] : [] }
    },
  }
  const page = {
    id: 2, parent: 1, designSystem: 2,
    content: [{ blockType: 'externalEmbed', url: 'https://example.test/a' }],
  }
  const single = await evidenceResolver(payload, 2, undefined, [], 'release')
  const expected = await single(page)
  calls.length = 0
  const list = await evidenceResolver(payload, 2, undefined, [], 'release', new Map([[1, parent as any]]))
  assert.deepEqual(await list(page), expected)
  await list({ ...page, id: 3 })
  assert.equal(calls.filter(c => c === 'pages').length, 0)
  for (const name of ['extension-origins', 'extension-origin-blocks', 'system-module-configurations'])
    assert.equal(calls.filter(c => c === name).length, 1)
})
