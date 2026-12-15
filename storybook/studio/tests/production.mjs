// Exercise the real CLI and process boundary with an isolated file project.
// The child processes have neither external executables nor inherited credentials.
import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { once } from 'node:events'
import { randomBytes } from 'node:crypto'
import { execFileSync, spawn } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { root } from '../../scripts/paths.mjs'
import { exportTree, hash, id, stableTree, writeJSON } from '../server/files.mjs'
import { people, seed, page, file, temporary } from './helpers.mjs'

test(
  'File-only Studio starts, restores a private draft and exports just the approved original',
  { timeout: 45000 },
  async (t) => {
    const workspace = temporary(t)
    const options = {
      cwd: root,
      env: { HOME: workspace, NODE_ENV: 'production', TMPDIR: workspace, PATH: '/dev/null' },
    }
    const admin = (...args) =>
      JSON.parse(
        execFileSync(process.execPath, ['studio/admin.mjs', ...args], {
          ...options,
          encoding: 'utf8',
          timeout: 10000,
        }),
      )
    const listener = createServer().listen(0, '127.0.0.1')
    await once(listener, 'listening')
    const { port } = listener.address()
    await new Promise((resolve) => listener.close(resolve))
    const origin = 'http://127.0.0.1:' + port
    const tokens = people.map(() => randomBytes(32).toString('hex'))
    const usersFile = join(workspace, 'people.json')
    writeJSON(
      usersFile,
      people.map((p, i) => ({ ...p, tokenHash: hash(tokens[i]) })),
    )
    function configuration(name) {
      const path = join(workspace, name + '.json')
      const target = join(workspace, name + '-approved')
      writeJSON(path, {
        project: 'test',
        home: join(workspace, name + '-private'),
        origin,
        port,
        usersFile,
        editor: false,
        systems: [{ id: 'pilot', title: 'Pilot', kind: 'files', root: target, managed: true }],
      })
      return { path, target }
    }
    async function serve(config, run) {
      const child = spawn(process.execPath, ['studio/start.mjs', config.path], options)
      const closed = once(child, 'close')
      let log = ''
      child.stderr.on('data', (data) => {
        log += data
      })
      const cleanup = () => child.kill('SIGKILL')
      t.signal.addEventListener('abort', cleanup, { once: true })
      try {
        await Promise.race([
          once(child.stdout, 'data'),
          closed.then(() => assert.fail(log || 'Studio did not start')),
        ])
        const response = await fetch(origin)
        assert.equal(response.status, 200)
        await response.text()
        await run()
      } finally {
        child.kill('SIGTERM')
        await closed
        t.signal.removeEventListener('abort', cleanup)
      }
    }
    async function request(action, body = {}, cookie = '', status = 200) {
      const result = await fetch(origin + '/api/' + action, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-arve-studio': '1', cookie, origin },
        body: JSON.stringify({ op: id(), ...body }),
      })
      const data = await result.json()
      assert.equal(result.status, status, JSON.stringify(data))
      return action === 'login' ? result.headers.get('set-cookie').split(';')[0] : data
    }
    const source = join(workspace, 'source')
    const backup = join(workspace, 'backup')
    const out = join(workspace, 'export')
    const first = configuration('first')
    const restored = configuration('restored')
    exportTree(source, seed())
    const { stamp } = admin('init', source, first.target)
    const marker = 'Private-' + id()
    let session, draft
    await serve(first, async () => {
      await request('list', {}, '', 401)
      session = await request('login', { token: tokens[0] })
      const view = await request(
        'create',
        { system: 'pilot', page, title: 'Proposal', assign: 'reviewer' },
        session,
      )
      draft = view.draft.id
      appendFileSync(join(view.draft.folder, file), '\n' + marker + '\n')
      await request('open', { draft, page, refresh: true }, session)
    })
    const { checksum } = admin('backup', first.path, backup)
    admin('restore', backup, restored.path, checksum)
    await serve(restored, async () => {
      await request('list', {}, session, 401)
      const cookie = await request('login', { token: tokens[0] })
      assert(JSON.stringify(await request('search', { draft }, cookie)).includes(marker))
      assert(!JSON.stringify(await request('project', { system: 'pilot', page }, cookie)).includes(marker))
    })
    assert.equal(admin('export', restored.path, 'pilot', out).stamp, stamp)
    assert.equal(stableTree(out).stamp, stamp)
    assert(!readFileSync(join(out, file), 'utf8').includes(marker))
  },
)
