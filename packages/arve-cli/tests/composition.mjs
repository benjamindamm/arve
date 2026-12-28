import assert from 'node:assert/strict'
import { join, resolve, extname, sep } from 'node:path'
import { tmpdir } from 'node:os'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { setTimeout as delay } from 'node:timers/promises'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { embedded, find, openBrowser, workspace } from './browse.mjs'
import { clipath, json, port, save, service } from './services.mjs'
import { run } from './registry.mjs'

const archive = resolve(process.argv[2])
const builds = resolve(process.argv[3])
const engine = process.argv[4] ?? 'chromium'
const part = process.argv[5] ?? 'all'
const root = mkdtempSync(join(tmpdir(), 'arve-browse-'))
const bin = clipath(root)
const call = async (...args) => run(root, {}, bin, args)
const story = 'aktionen-freigabe--bereit'
const docs = 'aktionen-freigabe--docs'
const extra = 'aktionen-freigabe--anwendung'
const storyLink = (id) => '?path=/story/' + id + '_' + story
const docsLink = (id, start = docs) => '?path=/docs/' + id + '_' + start
const references = [
  ['react', 'React'],
  ['vue', 'Vue'],
  ['angular', null],
  ['html', 'HTML'],
  ['web', 'Web'],
  ['next', 'Next'],
  ['svelte', 'Svelte'],
  ['webpack', 'Webpack'],
  ['react9', 'V9'],
  ['react10', 'V10'],
  ['svelte11', 'Svelte'],
]
const types = {
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}
const host = 'http://127.0.0.1:'
const portal = host + (await port())
const url = portal + '/unternehmen/handbuch/'
const paths = new Map()
let foreign, app, browser
async function sources() {
  const server = createServer(async (req, res) => {
    const error = (code) => res.writeHead(code).end('PRIVATE_RESPONSE_73')
    try {
      const { pathname } = new URL(req.url, host + '1')
      const [, , id, ...suffix] = decodeURIComponent(pathname).split('/')
      const item = paths.get(id)
      if (!item) return error(404)
      if (!item.noCors) {
        res.setHeader('access-control-allow-origin', portal)
        res.setHeader('access-control-allow-credentials', 'true')
      }
      const asset = suffix.join('/') || 'index.html'
      if (item.nested) {
        if (asset.includes('..') || asset.startsWith('/')) return error(400)
        const answer = await fetch(item.nested + '/' + asset)
        res.writeHead(answer.status, {
          'content-type': answer.headers.get('content-type') ?? 'application/octet-stream',
        })
        return res.end(Buffer.from(await answer.arrayBuffer()))
      }
      if (asset === 'index.json') {
        if (item.status) return error(item.status)
        if (item.mock) {
          res.writeHead(200, { 'content-type': 'application/json' })
          return res.end(item.mock)
        }
      }
      if (!item.path) return error(404)
      const file = resolve(item.path, asset)
      if (!file.startsWith(item.path + sep)) return error(404)
      if (item.csp && asset === 'iframe.html')
        res.setHeader('content-security-policy', "frame-ancestors 'self'")
      const content = readFileSync(file)
      res.writeHead(200, {
        'content-type': types[extname(file)] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      })
      res.end(content)
    } catch {
      return error(404)
    }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  foreign = host + server.address().port + '/bibliotheken/'
  return server
}
const read = (file) => readFileSync(file, 'utf8')
const relative = (id) => foreign + id
function add(id, folder = id, options = {}) {
  const path = folder ? join(builds, folder) : undefined
  if (path) assert(existsSync(join(path, 'index.json')), folder)
  paths.set(id, { path, ...options })
  const start = path && Object.hasOwn(json(join(path, 'index.json')).entries, extra) ? extra : undefined
  return { id, title: 'Team ' + id, storybook: { id, url: relative(id), ...(start ? { start } : {}) } }
}
const input = join(root, 'arve.config.ts')
const system = (id, library) => ({ id, title: 'Team ' + id, storybook: library })
const scenario = async (systems, test) => {
  writeFileSync(
    input,
    'export default ' +
      JSON.stringify({ schemaVersion: 1, project: 'atlas', basePath: '/unternehmen/handbuch/', systems }),
  )
  const arve = service(root, bin, ['dev', '--port', new URL(portal).port])
  try {
    await test(await arve.ready)
  } finally {
    await arve.stop()
  }
}
async function tab(test, { invalidIndices = false } = {}) {
  const page = await browser.newPage({ viewport: { width: 1370, height: 929 } })
  const exceptions = [],
    warnings = new Set()
  page.on('pageerror', (e) => {
    if (invalidIndices && e.message === 'Composition: Missing stories.json version')
      warnings.add('native rejection of intentionally malformed index')
    else exceptions.push(e.message)
  })
  page.on('console', (msg) => {
    if (/NoStoryMatch|couldn.t find story|Unable to find story/i.test(msg.text()))
      warnings.add('inactive manager frame')
  })
  page.setDefaultTimeout(30000)
  try {
    await test(page)
    assert.deepEqual(exceptions, [])
    if (warnings.size) console.log('Diagnostic:', ...warnings)
  } catch (e) {
    console.error(
      'Location',
      page.url(),
      exceptions.slice(0, 2),
      await page
        .locator('body')
        .innerText({ timeout: 700 })
        .then((s) => s.slice(-290))
        .catch(() => ''),
      page
        .frames()
        .map((f) => f.url().slice(-114))
        .slice(-6),
    )
    for (const f of page.frames().filter((f) => f.url().includes('refId=')))
      console.error(
        await f
          .locator('body')
          .innerText({ timeout: 850 })
          .then((s) => s.slice(0, 280))
          .catch(() => ''),
      )
    throw e
  } finally {
    await page.close()
  }
}
const menu = (page) => page.getByRole('button', { name: 'Weitere Optionen', exact: true }).first()
async function original(page, target, check) {
  await menu(page).click()
  const link = page.getByRole('menuitem', { name: /Original öffnen/ })
  assert.equal(await link.getAttribute('href'), target)
  const [plain] = await Promise.all([page.waitForEvent('popup'), link.click()])
  try {
    await check(plain.frameLocator('#storybook-preview-iframe'), plain)
  } finally {
    await plain.close()
    await page.bringToFront()
  }
}

async function renderers() {
  const systems = references.map(([id]) => add(id))
  await scenario(systems, () =>
    tab(async (page) => {
      await page.goto(url)
      await page.locator('#systeme li a').first().waitFor()
      await page.locator('#systeme [role=status]').waitFor({ state: 'hidden' })
      const links = await page
        .locator('#systeme li a')
        .evaluateAll((elements) => elements.map((el) => el.getAttribute('href')))
      assert.equal(links.length, systems.length)
      for (const [i, { id, storybook }] of systems.entries())
        if (storybook.start) assert.equal(links[i], docsLink(id, extra))
      await page
        .getByRole('button', { name: /^Suchen\b/ })
        .first()
        .click()
      await page.getByRole('searchbox').fill('Freigabe bereit')
      const hit = page.locator('.hits a[href*="' + story + '"]')
      await page.waitForFunction(
        ({ story, expected }) =>
          document.querySelectorAll('.hits a[href*="' + story + '"]').length === expected,
        { story, expected: systems.length },
      )
      await hit.first().click()
      for (const [i, [id, label]] of references.entries()) {
        if (i) await find(page, id, 'Freigabe bereit', id + '_' + story)
        await page.waitForURL(url + storyLink(id))
        const { manager, doc } = embedded(page, id)
        const start = label ? label + ' starten' : 'Auftrag freigeben'
        await doc.locator('#storybook-root').getByRole('button', { name: start }).waitFor()
        await manager.getByText('Controls', { exact: true }).first().click()
        const control = manager.locator('#control-label')
        const value = 'Test ' + id
        await control.fill(value)
        await control.press('Tab')
        await doc.getByRole('button', { name: value }).click()
        const done = label ? label + ' erledigt' : 'Freigabe zurücknehmen'
        await doc.getByRole('button', { name: done }).waitFor()
        await original(page, relative(id) + '/?path=/story/' + story, async (example, plain) => {
          await example.getByRole('button', { name: start }).click({ timeout: 22000 })
          await example.getByRole('button', { name: done }).waitFor({ timeout: 22000 })
          if (id === 'angular') {
            await plain
              .getByRole('button', { name: /Farbwelt/ })
              .first()
              .click({ timeout: 12000 })
            await plain.getByText('Nachtansicht', { exact: true }).first().click()
            await example.locator('html[data-theme=night]').waitFor()
            console.log('OK original toolbar theme')
          }
        })
        console.log('OK', id, 'search, original, controls, click')
      }
      for (const id of ['react9', 'react10']) {
        await find(page, id, 'Freigabe Anwendung', id + '_' + extra)
        await embedded(page, id).doc.getByRole('heading', { name: 'Getrennte Anleitung' }).waitFor()
        await original(page, relative(id) + '/?path=/docs/' + extra, async (example) =>
          example.getByRole('heading', { name: 'Getrennte Anleitung' }).waitFor({ timeout: 23000 }),
        )
      }
      for (const [id, step] of [
        ['react9', 'goBack'],
        ['react10', 'goForward'],
      ]) {
        await page[step]()
        await page.waitForURL(url + docsLink(id, extra))
        await embedded(page, id).doc.getByRole('heading', { name: 'Getrennte Anleitung' }).waitFor()
      }
      console.log('OK attached MDX, original, history')
    }),
  )
  paths.set('untagged', { path: join(builds, 'svelteUntyped') })
  await tab(async (page) => {
    for (const id of ['untagged', 'svelte']) {
      await page.goto(
        relative(id) + '/iframe.html?viewMode=story&id=' + story + '&args=label:Eigenes+Beispiel',
      )
      const actual = await page.locator('#storybook-root button').innerText()
      assert.equal(actual, id === 'svelte' ? 'Eigenes Beispiel' : 'Svelte starten')
      console.log('Svelte 10 URL', id, 'visible:', actual)
    }
  })
}

async function identical() {
  const mix = [
    add('zehn', 'angular10'),
    add('ang', 'angular'),
    { id: 'atlas', title: 'Atlas', content: 'docs/atlas' },
    { id: 'see', title: 'See', content: 'docs/see' },
  ]
  await scenario(mix, async () => {
    await tab(async (page) => {
      let pending = 0
      const hold = Promise.withResolvers()
      const urls = []
      page.on('request', (r) => {
        const target = new URL(r.url())
        if (target.pathname.endsWith('/iframe.html') && target.searchParams.get('refId') === 'zehn')
          urls.push(target)
      })
      await page.route(relative('zehn') + '/index.json', async (route) => {
        // Keep the manager's first native lookup pending while using the
        // second library. The portal's separate query has an 8 s deadline.
        if (route.request().frame() === page.mainFrame()) await Promise.race([delay(2600), hold.promise])
        else {
          pending++
          await hold.promise
        }
        await route.continue().catch(() => {})
      })
      try {
        await page.goto(url + storyLink('ang'))
        const { manager, doc } = embedded(page, 'ang')
        const control = manager.locator('#control-label')
        await doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
        await manager.getByText('Controls', { exact: true }).first().click()
        await control.fill('Anfrage senden')
        await control.press('Tab')
        const changed = doc.getByRole('button', { name: 'Anfrage senden' })
        await changed.waitFor()
        assert(pending > 0)
        hold.resolve()
        await page
          .frame({ name: 'arve-manager' })
          .waitForURL((u) => u.searchParams.get('args')?.includes('Anfrage'))
        const other = embedded(page, 'zehn').doc
        const action = other.locator('#storybook-root').getByRole('button', { name: 'Auftrag freigeben' })
        const jump = (id) => find(page, id, 'Freigabe bereit', id + '_' + story)
        await jump('zehn')
        await action.waitFor()
        assert(urls.length > 0 && urls.every((u) => !u.searchParams.has('args')))
        await find(page, 'zehn', 'Freigabe', 'zehn_' + docs)
        const heading = other.getByRole('heading', { name: 'Freigabe', exact: true }).first()
        await heading.waitFor()
        await jump('ang')
        await changed.waitFor()
        await jump('zehn')
        await action.waitFor()
        for (const [step, link, el] of [
          ['goBack', storyLink('ang'), changed],
          ['goBack', docsLink('zehn'), heading],
          ['goForward', storyLink('ang'), changed],
          ['goForward', storyLink('zehn'), action],
        ]) {
          await page[step]()
          await page.waitForURL(url + link)
          await el.waitFor()
        }
        await page.reload()
        await action.waitFor()
        console.log('OK 10 + 11 same IDs, isolated Controls, delayed neighbor, Docs and history')
      } finally {
        hold.resolve()
      }
    })
    await tab(async (page) => {
      // Restore the initial story once after an early selection, as can happen
      // while the composed manager finishes loading its first reference.
      await page.addInitScript(() => {
        if (window === window.top) {
          const hold = (event) => {
            if (event.origin !== location.origin || event.data?.type !== 'arve/path') return
            if (event.data.restored) window.removeEventListener('message', hold, true)
            else event.stopImmediatePropagation()
          }
          window.addEventListener('message', hold, true)
        } else if (window.name === 'arve-manager') {
          const restore = (event) => {
            if (event.source !== parent || event.data?.type !== 'arve/select') return
            event.stopImmediatePropagation()
            window.removeEventListener('message', restore, true)
            const path = new URLSearchParams(location.search).get('path')
            parent.postMessage({ type: 'arve/path', path, restored: true }, location.origin)
          }
          window.addEventListener('message', restore, true)
        }
      })
      await page.goto(url + storyLink('ang'))
      const action = embedded(page, 'ang').doc.getByRole('button', { name: 'Auftrag freigeben' })
      const atlas = embedded(page, 'atlas').doc
      await action.waitFor()
      await find(page, 'atlas', 'fremde Hilfe', 'atlas_leitf', true)
      await atlas.locator('#notes:focus').waitFor()
      await page.goBack()
      await page.waitForURL(url + storyLink('ang'))
      await action.waitFor()
      await page.goForward()
      await atlas.locator('#notes').waitFor()
      console.log('OK early selection survives initial route restore, back and forward')
    })
    await tab((page) => workspace(page, url, root))
  })
}

async function unavailable() {
  const mocks = {
    denied: { status: 401 },
    forbidden: { status: 403 },
    missing: { status: 404 },
    offline: { status: 503 },
    login: { mock: '<html>PRIVATE_RESPONSE_73</html>' },
    nocors: { noCors: true, mock: '{}' },
    malformed: { mock: '{}' },
    empty: { mock: '{"entries":{}}' },
    mismatch: {
      mock: '{"entries":{"story":{"id":"other","title":"PRIVATE_RESPONSE_73","name":"Test","type":"story"}}}',
    },
    unsafe: {
      mock: '{"entries":{"../../page":{"id":"../../page","title":"PRIVATE_RESPONSE_73","name":"Test","type":"story"}}}',
    },
  }
  const failed = Object.entries(mocks).map(([id, options]) => add(id, null, options))
  failed.push(system('rebuilding', { id: 'rebuilding', dir: 'native-output' }))
  const source = add('later', 'angular')
  source.storybook.start = docs
  const valid = add('valid', 'angular10')
  const forbidden = add('csp', 'angular', { csp: true })
  const index = json(join(builds, 'angular', 'index.json'))
  await scenario([...failed, valid, source, forbidden], (log) =>
    tab(
      async (page) => {
        await page.goto(url)
        const first = page.locator('#systeme a[href="' + docsLink('later') + '"]')
        await first.waitFor()
        await page.locator('#systeme [role=status]').waitFor({ state: 'hidden' })
        for (const { title } of failed)
          await page.getByText(title + ' ist nicht erreichbar.', { exact: false }).waitFor()
        assert.equal(await page.locator('#systeme li a').count(), 3)
        assert(!(await page.locator('body').innerText()).includes('PRIVATE_RESPONSE_73'))
        const local = log.match(/rebuilding · (http[^\s]+)/)[1]
        const native = join(root, 'native-output')
        cpSync(join(builds, 'angular'), native, { recursive: true })
        const originalIndex = join(native, 'index.json')
        writeFileSync(originalIndex, '{}')
        assert.equal((await fetch(local + 'iframe.html')).status, 503)
        cpSync(join(builds, 'angular', 'index.json'), originalIndex)
        await page.goto(url + storyLink('rebuilding'))
        await embedded(page, 'rebuilding').doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
        rmSync(originalIndex)
        assert.equal((await fetch(local + 'iframe.html')).status, 503)
        await page.goto(url)
        await first.waitFor()
        console.log('OK missing, invalid, restored and removed native output in a running portal')
        delete index.entries[docs]
        paths.get('later').mock = JSON.stringify(index)
        await page.reload()
        await page.getByText(/Team later öffnet den ersten Eintrag/).waitFor()
        await page.locator('#systeme a[href="' + storyLink('later') + '"]').click()
        await embedded(page, 'later').doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
        await page.goto(url + storyLink('csp'))
        const frame = embedded(page, 'csp').manager.locator('iframe[src*="refId=csp"]')
        await frame.waitFor({ state: 'attached' })
        const response = await fetch(relative('csp') + '/iframe.html')
        assert.equal(response.headers.get('content-security-policy'), "frame-ancestors 'self'")
        await original(page, relative('csp') + '/?path=/story/' + story, async (example) => {
          await example.getByRole('button', { name: 'Auftrag freigeben' }).click({ timeout: 25000 })
          await example.getByText('Freigegeben', { exact: true }).waitFor()
        })
        assert.equal(
          await embedded(page, 'csp').doc.getByRole('button', { name: 'Auftrag freigeben' }).count(),
          0,
        )
        await page.goto(url + storyLink('valid'))
        await embedded(page, 'valid').doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
        const target = url + 'storybook/?path=/story/valid_' + story
        await page.goto(target)
        await page
          .frameLocator('iframe[src*="refId=valid"]')
          .getByRole('button', { name: 'Auftrag freigeben' })
          .waitFor()
        console.log(
          'OK 401/403/404/503 · HTML · missing CORS · malformed/empty/invalid IDs · removed start · CSP and original · direct manager',
        )
      },
      { invalidIndices: true },
    ),
  )
}

async function race() {
  const systems = [add('north', 'angular'), add('west', 'angular10'), add('east', 'vue')]
  await scenario(systems, () =>
    tab(async (page) => {
      const hold = Promise.withResolvers()
      const seen = Promise.withResolvers()
      try {
        await page.route('**/west/iframe.html*', async (route) => {
          seen.resolve()
          await hold.promise
          await route.continue().catch(() => {})
        })
        await page.goto(url + storyLink('north'))
        await embedded(page, 'north').doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
        await find(page, 'west', 'Freigabe bereit', 'west_' + story)
        await Promise.race([
          seen.promise,
          delay(3500).then(() => {
            throw Error('Missing delayed preview')
          }),
        ])
        await find(page, 'east', 'Freigabe bereit', 'east_' + story)
        const latest = embedded(page, 'east').doc.getByRole('button', { name: 'Vue starten' })
        await latest.waitFor()
        const loaded = page.waitForEvent('framenavigated', {
          predicate: (frame) => frame.url().includes('/west/iframe.html'),
        })
        hold.resolve()
        const late = await loaded
        await late.waitForLoadState('load')
        await latest.click()
        await embedded(page, 'east').doc.getByRole('button', { name: 'Vue erledigt' }).waitFor()
        assert.equal(page.url(), url + storyLink('east'))
        console.log('OK late inactive iframe after switching')
      } finally {
        hold.resolve()
      }
    }),
  )
}

async function conflicting() {
  for (const id of ['one', 'two']) cpSync(join(builds, 'angular'), join(root, id), { recursive: true })
  const name = 'services/core/docgen/aktionen-freigabe.json'
  const file = join(root, 'two', name)
  const data = read(file)
  assert(data.includes('WritableSignal'))
  writeFileSync(file, data.replaceAll('WritableSignal', 'WRONGNEIGHBOUR'))
  const systems = ['one', 'two'].map((id) => system(id, { id, dir: id }))
  await scenario(systems, () =>
    tab(async (page) => {
      await page.goto(url + storyLink('one'))
      const { manager, doc } = embedded(page, 'one')
      await doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
      await manager.getByText('Controls', { exact: true }).first().click()
      await manager.locator('#control-label').waitFor()
      assert.equal(await manager.getByText(/WRONGNEIGHBOUR/).count(), 0)
      assert.equal((await fetch(url + 'storybook/' + name)).status, 404)
      await menu(page).click()
      await page.getByText('Vollständige Typangaben und Add-ons').waitFor()
      const native = await page.getByRole('menuitem', { name: /Original öffnen/ }).getAttribute('href')
      assert(!(await (await fetch(new URL(name, native))).text()).includes('WRONGNEIGHBOUR'))
      await page.keyboard.press('Escape')
      await find(page, 'two', 'Freigabe bereit', 'two_' + story)
      await embedded(page, 'two').doc.getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
      await menu(page).click()
      const neighbor = await page.getByRole('menuitem', { name: /Original öffnen/ }).getAttribute('href')
      assert((await (await fetch(new URL(name, neighbor))).text()).includes('WRONGNEIGHBOUR'))
      console.log('OK colliding metadata isolated, original reachable')
    }),
  )
}
async function nesting() {
  // A second real composition host. Its nested reference is *only* visible
  // by using that host. Arve reads the one selected index, never its refs.
  const nested = service(root, bin, ['dev', '--port', '0'])
  try {
    const log = await nested.ready
    const other = log.match(/Arve · (http[^\s]+)/)[1] + 'storybook'
    const ref = add('host', null)
    const local = paths.get('host')
    local.nested = other
    const title = Object.values((await (await fetch(other + '/index.json')).json()).entries)[0].title
    await scenario([ref], () =>
      tab(async (page) => {
        await page.goto(url)
        await page.locator('#systeme li a').waitFor()
        await page
          .getByRole('button', { name: /^Suchen\b/ })
          .first()
          .click()
        const dialog = page.getByRole('dialog')
        await dialog.getByLabel('System filtern').selectOption('host')
        await dialog.getByRole('searchbox').fill('Freigabe bereit')
        await dialog.locator('a[href*="' + story + '"]').waitFor({ state: 'detached' })
        assert.equal(await dialog.locator('a[href*="' + story + '"]').count(), 0)
        await page.goto(relative('host') + '/' + storyLink('one'))
        await page
          .frameLocator('iframe[src*="refId=one"]')
          .getByRole('button', { name: 'Auftrag freigeben' })
          .waitFor()
        console.log('OK nested host · only own index selected', title)
      }),
    )
  } finally {
    await nested.stop()
  }
}
try {
  save(join(root, 'package.json'), { private: true, name: 'probe' })
  await run(root, {}, 'npm', ['install', '--no-fund', '--no-audit', '--ignore-scripts', '-D', archive])
  for (const id of ['atlas', 'see'])
    await call(
      'init',
      '--system',
      id,
      '--title',
      id.toUpperCase(),
      '--content',
      'docs/' + id,
      '--profile',
      'starter',
      '--no-install',
      '--yes',
    )
  app = await sources()
  browser = await openBrowser(engine)
  console.log('COMPOSITION', engine, browser.version(), process.platform, part)
  if (['all', 'same'].includes(part)) await identical()
  if (['all', 'renderers'].includes(part)) await renderers()
  if (engine === 'chromium') {
    if (['all', 'failure'].includes(part)) await unavailable()
    if (['all', 'race'].includes(part)) await race()
    if (['all', 'metadata'].includes(part)) {
      await conflicting()
      await nesting()
    }
  }
} finally {
  await browser?.close()
  app?.close()
  app?.closeAllConnections()
  rmSync(root, { recursive: true, force: true })
}
