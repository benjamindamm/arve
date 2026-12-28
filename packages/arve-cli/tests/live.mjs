import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { angular, embedded, find, openBrowser } from './browse.mjs'
import { port } from './services.mjs'

// npm, Yarn, pnpm and Nx can each launch child processes. Scope signals
// to the new Linux test process group and verify the other server survives.
function start(cwd, env, [cmd, ...args]) {
  const child = spawn(cmd, args, {
    cwd,
    env: { ...process.env, ...env },
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let log = ''
  for (const f of [child.stdout, child.stderr]) f.on('data', (data) => (log = (log + data).slice(-3200)))
  const done = once(child, 'close')
  function signal(sig) {
    try {
      process.kill(-child.pid, sig)
    } catch (e) {
      if (e.code !== 'ESRCH') throw e
    }
  }
  return {
    async wait(url, match) {
      for (let i = 0; i < 360 && child.exitCode === null; i++) {
        if (!match || log.includes(match)) {
          const response = await fetch(url, { signal: AbortSignal.timeout(1200) }).catch(() => null)
          if (response?.ok) return log
        }
        await delay(350)
      }
      throw new Error('Start fehlgeschlagen · ' + url + '\n' + log)
    },
    async stop() {
      signal('SIGTERM')
      const timer = setTimeout(() => signal('SIGKILL'), 8000)
      try {
        await done
      } finally {
        clearTimeout(timer)
      }
    },
  }
}

const story = 'aktionen-freigabe--bereit'
export async function nativeCheck({ root, cwd, env, dir, variant, cli, isAngular, local, live }) {
  const browser = await openBrowser('chromium')
  const page = await browser.newPage({ viewport: { width: 1392, height: 938 } })
  page.setDefaultTimeout(20000)
  const portal = 'http://127.0.0.1:' + (await port()) + '/'
  const ui = 'http://127.0.0.1:' + (await port())
  const native = live
    ? start(root, env, [
        'npm',
        'run',
        'preview:stories',
        '--',
        '--port=' + new URL(ui).port,
        '--host=127.0.0.1',
        '--ci',
        '--open=false',
        '--output-style=static',
      ])
    : null
  let arve
  try {
    if (native) {
      await native.wait(ui + '/index.json')
      await local([
        'init',
        '--system',
        'live',
        '--title',
        'Live',
        '--storybook-url',
        ui,
        '--no-install',
        '--yes',
      ])
    }
    arve = start(cwd, env, [...cli, 'dev', '--port', new URL(portal).port])
    const log = await arve.wait(portal, 'Mit Strg+C')
    const lib = log.match(/ui · (http[^\s]+)/)[1]
    assert.deepEqual(
      await (await fetch(lib + 'index.json')).json(),
      JSON.parse(readFileSync(join(dir, 'index.json'))),
    )
    await page.goto(portal + '?path=/story/ui_' + story)
    const { doc, manager } = embedded(page, 'ui')
    if (isAngular) {
      await angular(page, 'ui')
      if (variant === 'angularCurrent') {
        await manager.getByText('WritableSignal<boolean>', { exact: true }).first().waitFor()
        console.log('OK inferred Vite property · WritableSignal<boolean>')
      }
      if (live) {
        await find(page, 'live', 'Freigabe bereit', 'live_' + story)
        await angular(page, 'live')
        if (variant === 'angular') {
          const component = join(root, 'libs/ui/src/lib/approval-button.component.ts')
          const before = readFileSync(component, 'utf8')
          writeFileSync(
            component,
            before
              .replace('Bereit zur Freigabe', 'Neue Live-Vorschau')
              .replace('Freigegeben', 'Neue Live-Vorschau'),
          )
          try {
            await embedded(page, 'live')
              .doc.getByText('Neue Live-Vorschau', { exact: true })
              .waitFor({ timeout: 40000 })
          } finally {
            writeFileSync(component, before)
          }
          console.log('OK Angular Vite source edit in running preview')
        }
      }
    } else {
      const label = variant === 'web' ? 'Web' : 'Vue'
      await doc
        .locator('#storybook-root')
        .getByRole('button', { name: label + ' starten' })
        .click()
      await doc.getByRole('button', { name: label + ' erledigt' }).waitFor()
    }
    await arve.stop()
    arve = null
    await assert.rejects(fetch(portal))
    if (native) assert((await fetch(ui + '/index.json')).ok)
    console.log('OK', variant, 'installed dev · browser · independent shutdown')
  } catch (error) {
    console.error(
      'Failed on',
      variant,
      page.url(),
      await page
        .locator('body')
        .innerText({ timeout: 800 })
        .then((s) => s.slice(-260))
        .catch(() => ''),
    )
    throw error
  } finally {
    await browser.close()
    await arve?.stop()
    await native?.stop()
  }
}
