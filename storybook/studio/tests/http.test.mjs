import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { join } from 'node:path'
import { randomBytes } from 'node:crypto'
import { appendFileSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import { root } from '../../scripts/paths.mjs'
import { hash, id, FileAdapter, writeJSON } from '../server/files.mjs'
import { studioServer } from '../server/http.mjs'
import { configure } from '../server/config.mjs'
import { people, temporary, seed, png, page, file } from './helpers.mjs'
import { createServer } from 'node:http'

async function port() {
  const s = createServer().listen(0, '127.0.0.1')
  await once(s, 'listening')
  const n = s.address().port
  await new Promise((resolve) => s.close(resolve))
  return n
}
test('protected REST service enforces session, system, draft, preview, download, personal data and revocation', async (t) => {
  const work = temporary(t)
  const usersFile = join(work, 'accounts.json')
  const tokens = people.map(() => randomBytes(24).toString('hex'))
  const users = people.map((p, i) => ({ ...p, tokenHash: hash(tokens[i]) }))
  writeJSON(usersFile, users)
  const target = join(work, 'project')
  new FileAdapter({ root: target, managed: true }).initialize(seed())
  const config = {
    project: 'test',
    usersFile,
    home: join(work, 'private'),
    systems: [{ id: 'pilot', title: 'Pilot', kind: 'files', root: target, managed: true }],
  }
  const { studio } = await configure(config)
  const n = await port(),
    origin = 'http://127.0.0.1:' + n
  const s = studioServer({ studio, origin, publicDir: join(root, 'dist/studio') }).listen(n, '127.0.0.1')
  await once(s, 'listening')
  t.after(() => {
    s.close()
    studio.close()
  })
  const send = (action, data = {}, cookie = '', base = origin) =>
    fetch(origin + '/api/' + action, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-arve-studio': '1',
        cookie,
        origin: base,
      },
      body: JSON.stringify({ op: id(), ...data }),
    })
  const signIn = async (index) => {
    const res = await send('login', { token: tokens[index] })
    assert.equal(res.status, 200)
    return res.headers.get('set-cookie').split(';')[0]
  }
  assert.equal((await send('list')).status, 401)
  assert.equal((await send('login', { token: 'short' })).status, 401)
  const a = await signIn(0),
    r = await signIn(1),
    p = await signIn(2),
    reader = await signIn(3)
  assert.equal((await send('list', {}, p, 'http://example.invalid')).status, 403)
  assert.equal((await send('create', { title: 'Forbidden', system: 'pilot' }, reader)).status, 403)
  assert.equal((await send('project', { system: 'nope' }, a)).status, 403)
  let v = await (
    await send('create', { title: 'Private', system: 'pilot', assign: 'reviewer', page }, a)
  ).json()
  const draft = v.draft.id
  const secret = 'Private-' + id()
  const folder = v.draft.folder
  appendFileSync(join(folder, file), '\n' + secret + '\n\n![Private image](../assets/pic.png)\n')
  mkdirSync(join(folder, 'assets'))
  writeFileSync(join(folder, 'assets/pic.png'), png)
  v = await (await send('open', { draft, page, refresh: true }, a)).json()
  assert(v.versions.incoming.images.length)
  const image =
    origin +
    '/api/image?' +
    new URLSearchParams({ draft, side: 'incoming', stamp: v.versions.incoming.stamp, path: 'assets/pic.png' })
  const readImage = (cookie) => fetch(image, { headers: { cookie } })
  assert.equal((await readImage('')).status, 401)
  assert.equal((await readImage(reader)).status, 403)
  assert.equal((await readImage(a)).headers.get('content-type'), 'image/png')
  assert.equal((await readImage(r)).status, 200)
  assert.match((await readImage(r)).headers.get('cache-control'), /private, no-store/)
  for (const path of [file, 'assets/nothing.png', '../accounts.json']) {
    const url = new URL(image)
    url.searchParams.set('path', path)
    assert.equal((await fetch(url, { headers: { cookie: a } })).status, 404)
  }
  assert.equal((await fetch(origin + '/private/state.json')).status, 404)
  assert.equal((await fetch(origin + '/api/portal?system=pilot')).status, 403)
  assert.equal((await send('search', { draft }, reader)).status, 403)
  assert((await (await send('search', { draft }, r)).text()).includes(secret))
  assert(!(await (await send('project', { system: 'pilot', page }, a)).text()).includes(secret))
  assert(!(await (await send('list', {}, reader)).text()).includes('Private'))
  assert.equal((await send('note', { page, draft, note: secret + '-mine' }, r)).status, 200)
  assert(!(await (await send('open', { draft }, a)).text()).includes(secret + '-mine'))
  assert.equal((await send('removeMember', { draft, who: 'reviewer', token: v.token }, a)).status, 200)
  assert.equal((await readImage(r)).status, 403)
  writeJSON(
    usersFile,
    users.filter((u) => u.id !== 'author'),
  )
  assert.equal((await readImage(a)).status, 401)
  assert.equal((await send('poll', { draft }, a)).status, 401)
  await send('logout', {}, p)
  assert.equal((await send('list', {}, p)).status, 401)
  assert(!readFileSync(join(work, 'private/state.json'), 'utf8').includes(tokens[0]))
})
