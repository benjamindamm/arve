import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { references } from '../host/references.mjs'
import { system } from './paths.mjs'

const children = []
let stopping = false
function stop() {
  if (stopping) return
  stopping = true
  for (const child of children) {
    if (child.exitCode === null && !child.signalCode) {
      try {
        process.kill(-child.pid, 'SIGTERM')
      } catch (e) {
        if (e.code !== 'ESRCH') throw e
      }
    }
  }
}
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, stop)
function start(name) {
  const child = spawn('npm', ['run', 'dev:' + name], {
    stdio: 'inherit',
    detached: true,
    // Vite's portal build sets NODE_ENV to production, which selects the static preview refs.
    env: { ...process.env, NODE_ENV: 'development' },
  })
  children.push(child)
  child.once('exit', (code) => {
    if (code && !stopping) process.exitCode = code
    stop()
  })
}

const portal = process.env.ARVE_PORTAL === '1'
const refs = references('dev')
if (portal) {
  const { buildPortal } = await import('./portal.mjs')
  const { manualDir } = await import('./manual.mjs')
  const sources = await buildPortal('dev')
  let queued = Promise.resolve()
  let timer
  const rebuild = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      queued = queued.then(() => buildPortal('dev')).catch(console.error)
    }, 250)
  }
  for (const dir of new Set([manualDir, ...sources]))
    watch(dir, { persistent: false, recursive: true }, rebuild)
}

// The portal build above can be interrupted before the first child is running.
// Explicit references are always managed by their owners.
if (!stopping && !process.env.ARVE_REFERENCES_FILE) {
  start('shadcn')
  await waitForDemo(refs.shadcn.url)
  if (!stopping) watchMarkdown()
}
if (!stopping) {
  start(portal ? 'portal' : 'host')
  if (portal) console.log('Arve http://127.0.0.1:6006/arve/index.html')
}

// Storybook probes refs once at startup. The demo's public index must already be reachable.
async function waitForDemo(url) {
  const deadline = Date.now() + 90000
  while (!stopping) {
    if (Date.now() >= deadline) {
      stop()
      throw Error('shadcn nicht erreichbar unter ' + url)
    }
    try {
      const response = await fetch(url + '/index.json', { signal: AbortSignal.timeout(3000) })
      const index = await response.json()
      if (response.ok && index.entries) return
    } catch {
      /* waiting for the dev server */
    }
    await delay(300)
  }
}

function watchMarkdown() {
  let timer
  watch(join(system, 'content'), { recursive: true, persistent: false }, (_, filename) => {
    if (!filename || !/\.(md|yaml)$/.test(filename)) return
    clearTimeout(timer)
    timer = setTimeout(async () => {
      if (stopping) return
      try {
        const { prepare } = await import('./prepare.mjs')
        prepare(false)
      } catch (error) {
        console.error('Dokumentation konnte nicht aktualisiert werden.', error.message)
      }
    }, 180)
  })
}
