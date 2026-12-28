import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { hash, randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { writeFileSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

export const json = (file) => JSON.parse(readFileSync(file, 'utf8'))
export const save = (file, value) =>
  writeFileSync(file, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 })
export const token = () => randomUUID().replaceAll('-', '')
export const account = (id, secret) => ({
  id,
  name: 'Test ' + id,
  tokenHash: hash('sha256', secret),
  roles: [id],
  systems: ['*'],
})
export const clipath = (dir) => join(dir, 'node_modules/.bin/arve')

export async function port() {
  const server = createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const num = server.address().port
  await new Promise((resolve) => server.close(resolve))
  return num
}

export function service(cwd, bin, args, env = {}) {
  const proc = spawn(bin, args, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] })
  let log = ''
  const ready = Promise.withResolvers()
  const close = once(proc, 'close')
  const timer = setTimeout(() => ready.reject(Error('Start timed out · ' + log.slice(-340))), 45000)
  proc.stdout.on('data', (chunk) => {
    log += chunk
    if (args[0] === 'studio' ? log.includes('Arve Studio ·') : log.includes('Mit Strg+C')) ready.resolve(log)
  })
  proc.stderr.on('data', (chunk) => (log += chunk))
  close.then(([code]) => ready.reject(Error('Start failed · ' + code + ' · ' + log.slice(-340))))
  return {
    proc,
    ready: ready.promise.finally(() => clearTimeout(timer)),
    log: () => log,
    stop: async () => {
      if (proc.exitCode !== null) return
      proc.kill('SIGTERM')
      const timer = setTimeout(() => proc.kill('SIGKILL'), 20000)
      const [code] = await close
      clearTimeout(timer)
      assert.equal(code, 0, log.slice(-240))
    },
  }
}

export function connection(origin, key) {
  let cookie = ''
  const run = async (action, payload = {}, status = 200) => {
    const response = await fetch(origin + '/api/' + action, {
      method: 'POST',
      headers: { cookie, origin, 'Content-Type': 'application/json', 'X-Arve-Studio': '1' },
      body: JSON.stringify({ op: randomUUID(), ...payload }),
    })
    if (response.headers.has('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0]
    const view = await response.json()
    assert.equal(response.status, status, action + ' · ' + (view.message ?? response.status))
    return view
  }
  return {
    run,
    login: () => run('login', { token: key }),
    act: (action, view, extra = {}, status) =>
      run(action, { draft: view.draft.id, token: view.token, page: view.selected.id, ...extra }, status),
    get cookie() {
      return cookie
    },
  }
}
