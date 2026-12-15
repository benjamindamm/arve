import assert from 'node:assert/strict'
import pg from 'pg'
import { request } from 'playwright'
import { setTimeout as wait } from 'node:timers/promises'

export const baseURL = 'http://127.0.0.1:' + Number(process.env.ARVE_TEST_PORT)
const url = new URL(process.env.DATABASE_URI)
assert(url.hostname === '127.0.0.1' && /^\/arve_stability(_[a-z0-9]+)?$/.test(url.pathname))
assert(process.env.ARVE_FIXTURE_PASSWORD && Number(process.env.ARVE_TEST_PORT) > 1024)
export async function login(name, client) {
  const api = client ?? (await request.newContext({ baseURL }))
  const r = await api.post('/api/users/login', {
    data: { email: name + '@editor.test', password: process.env.ARVE_FIXTURE_PASSWORD },
  })
  assert.equal(r.status(), 200, 'login ' + name)
  return api
}
export async function pair(api, slug) {
  const path = '/api/pages?depth=0&draft=true&where[slug][equals]=' + slug + '-guide'
  const page = (await (await api.get(path)).json()).docs[0]
  assert(page)
  return {
    id: page.id,
    apiPath: '/api/pages/' + page.id,
    compare: '/redaktion/aenderungen/' + page.id,
    preview: '/redaktion/vorschau/' + page.id,
  }
}
export async function http() {
  const db = new pg.Client({ connectionString: url.href })
  await db.connect()
  const admin = await login('admin'),
    agent = await login('author-alpha'),
    reader = await login('reader-alpha'),
    publisher = await login('publisher-alpha')
  const anon = await request.newContext({ baseURL })
  try {
    const { compare, apiPath, id, preview } = await pair(admin, 'alpha')
    const page = async (draft = true) => (await admin.get(apiPath + '?depth=0&draft=' + draft)).json()
    const stamp = async () => {
      const r = await admin.get(compare + '/stand')
      assert.equal(r.status(), 200)
      return (await r.json()).stamp
    }
    const decide = (action, stand, client = admin) =>
      client.post(compare + '/entscheidung', {
        headers: { Origin: baseURL },
        data: { action, stamp: stand, note: 'Bitte ergänzen' },
      })
    const edit = (title, expectedRevision) =>
      agent.patch(apiPath + '?draft=true', { data: { expectedRevision, _status: 'draft', title } })
    const original = (await page(false)).title
    const version = (
      await (
        await admin.get(
          '/api/pages/versions?where[parent][equals]=' +
            id +
            '&where[version._status][equals]=published&limit=1',
        )
      ).json()
    ).docs[0]
    assert(version)
    for (const client of [anon, reader]) {
      for (const path of [preview, compare, compare + '/stand'])
        assert.equal((await client.get(path)).status(), 404)
      assert.equal((await decide('approve', await stamp(), client)).status(), 403)
    }
    for (const client of [agent, publisher]) {
      const foreign = await pair(admin, 'beta')
      for (const path of [preview, compare, compare + '/stand'])
        assert.equal((await client.get(path)).status(), 200, path)
      for (const path of [foreign.preview, foreign.compare, foreign.compare + '/stand'])
        assert.equal((await client.get(path)).status(), 404, path)
    }
    assert.equal((await decide('approve', await stamp(), agent)).status(), 403)
    assert.equal((await edit('missing')).status(), 409)
    const revision = (await page()).updatedAt
    const message = (client, kind, thread) =>
      client.post('/api/review-messages', {
        data: { page: id, kind, thread, revision, message: 'Discussion' },
      })
    const first = await message(publisher, 'assign')
    assert.equal(first.status(), 201)
    const thread = (await first.json()).doc.id
    assert.equal((await message(agent, 'reply', thread)).status(), 201)
    assert.equal((await message(agent, 'resolve', thread)).status(), 403)
    assert.equal((await message(admin, 'resolve', thread)).status(), 201)
    const stranger = await login('publisher-beta')
    try {
      assert.equal((await stranger.get('/api/review-messages/' + thread)).status(), 404)
      assert(!(await message(stranger, 'reply', thread)).ok())
    } finally {
      await stranger.dispose()
    }
    assert.equal((await page()).updatedAt, revision)
    assert(!(await agent.get((await pair(admin, 'beta')).apiPath + '?draft=true')).ok())
    assert(!(await agent.patch(apiPath, { data: { _status: 'published' } })).ok())
    assert.equal((await decide('clarify', await stamp())).status(), 200)
    assert.equal((await page()).editorialNote, 'Bitte ergänzen')
    assert.equal((await page()).editorialStatus, 'clarify')
    const baseline = async () =>
      (
        await db.query(
          'select (select count(*) from _pages_v) versions,(select count(*) from publication_events) events',
        )
      ).rows[0]
    // Fail after the approval write, inside the same HTTP transaction.
    await db.query(
      "ALTER TABLE publication_events ADD CONSTRAINT reject_test_publish CHECK(action <> 'published') NOT VALID",
    )
    try {
      const before = await baseline()
      assert.equal((await decide('publish', await stamp())).status(), 500)
      assert.deepEqual(await baseline(), before)
      assert.equal((await page()).editorialStatus, 'clarify')
    } finally {
      await db.query('ALTER TABLE publication_events DROP CONSTRAINT reject_test_publish')
    }
    console.log('PASS denied requests, clarification and atomic rollback')
    // Queue both independent HTTP connections behind a test-only barrier.
    for (const editFirst of [true, false]) {
      const stand = await stamp()
      const title = 'PrivateDraftMarker ' + (editFirst ? 'one' : 'two')
      const current = await page()
      const pending = []
      await db.query('BEGIN')
      try {
        await db.query('SELECT pg_advisory_xact_lock(198738,$1)', [current.designSystem])
        for (const isEdit of [editFirst, !editFirst]) {
          pending.push(isEdit ? edit(title, current.updatedAt) : decide('approve', stand))
          for (let n = 0; ; n++) {
            const { rowCount } = await db.query(
              "select pid from pg_locks where locktype='advisory' and classid=198738 and objid=$1 and not granted and database=(select oid from pg_database where datname=current_database())",
              [current.designSystem],
            )
            if (rowCount >= pending.length) break
            assert(n < 150, 'requests did not queue at the same hierarchy lock')
            await wait(40)
          }
        }
      } finally {
        await db.query('ROLLBACK')
      }
      const results = await Promise.all(pending)
      assert.deepEqual(
        results.map((r) => r.status()),
        [200, 409],
      )
      if (!editFirst) assert.equal((await edit(title, (await page()).updatedAt)).status(), 200)
      const changed = await page()
      assert.equal(changed.title, title)
      assert.notEqual(changed.editorialStatus, 'checked')
      assert.equal(changed.publication.reviewedHash, null)
      assert.equal((await page(false)).title, original)
    }
    console.log('PASS both commit orders')
    assert.equal((await decide('approve', await stamp())).status(), 200)
    assert.equal((await page()).editorialStatus, 'checked')
    assert.equal((await page(false)).title, original)
    assert.equal((await decide('publish', await stamp())).status(), 200)
    const published = await page(false)
    assert.equal(published.title, 'PrivateDraftMarker two')
    const restore = await admin.post('/api/pages/versions/' + version.id, { data: {} })
    assert.equal(restore.status(), 200)
    const restored = await page()
    assert.equal(restored.title, original)
    assert.equal(restored._status, 'draft')
    assert.notEqual(restored.editorialStatus, 'checked')
    assert.equal((await page(false)).title, published.title)
    const events = (
      await (
        await admin.get('/api/publication-events?sort=-id&where[documentID][equals]=' + id + '&limit=3')
      ).json()
    ).docs
    assert.deepEqual(
      events.map((e) => e.action),
      ['restored', 'published', 'approved'],
    )
    for (const event of events) {
      const row = await (await admin.get('/api/pages/versions/' + event.versionID + '?depth=0')).json()
      assert.equal(row.parent, id)
      assert.equal(event.contentHash, row.version.publication.contentHash)
    }
    // Beta has no previous approval. A successful combined decision must create
    // both events, bound to the same content and to the human account.
    const beta = await pair(admin, 'beta')
    const current = await (await admin.get(beta.compare + '/stand')).json()
    const publish = await admin.post(beta.compare + '/entscheidung', {
      headers: { Origin: baseURL },
      data: { action: 'publish', stamp: current.stamp },
    })
    assert.equal(publish.status(), 200)
    const live = await (await admin.get(beta.apiPath + '?draft=false')).json()
    assert.equal(live.title, 'PrivateDraftMarker beta')
    const history = (
      await (
        await admin.get('/api/publication-events?sort=-id&where[documentID][equals]=' + beta.id + '&limit=3')
      ).json()
    ).docs
    assert.deepEqual(
      history.slice(0, 2).map((e) => e.action),
      ['published', 'approved'],
    )
    assert.equal(history[0].contentHash, history[1].contentHash)
    assert.equal(history[0].actor, 'admin@editor.test')
    assert.equal(history[1].actor, 'admin@editor.test')
    assert.equal(history[2].actor, 'author-beta@editor.test')
    assert.equal(history[0].proof.assignment, 'Fixture beta')
    assert.equal(history[1].proof.approverKind, 'human')
    console.log('PASS HTTP version restore, combined approval and audit')
  } finally {
    await db.end()
    await Promise.all([admin, agent, reader, publisher, anon].map((c) => c.dispose()))
  }
}
