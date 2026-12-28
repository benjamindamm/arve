import assert from 'node:assert/strict'
import { createHash, hash } from 'node:crypto'
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join, resolve, extname } from 'node:path'
import { tmpdir } from 'node:os'
import { once } from 'node:events'
import { exercise } from './studio.mjs'
import { nextFixture } from './switch.mjs'
import { openBrowser, find, embedded } from './browse.mjs'
import { save, json } from './services.mjs'
import { run } from './registry.mjs'

const dir = mkdtempSync(join(tmpdir(), 'arve-public-'))
const archive = resolve(process.argv[2]),
  library = resolve(process.argv[3])
const portal = 'https://manual.arve-ci.org/handbuch/'
const book = 'https://docs.arve-ci.org/handbuch/bibliotheken/atlas'
const ui = 'https://catalog.arve-ci.org/library/2.1.0'
const contents = (root) =>
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .sort()
const fingerprint = (root) => {
  const hash = createHash('sha256')
  for (const file of contents(root)) hash.update(file).update(readFileSync(file))
  return hash.digest('hex')
}
const logo =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="teal"/></svg>'
function inspect(root, keys, forbidden) {
  const files = contents(root)
  for (const file of files) {
    const key = file.slice(root.length + 1)
    assert.match(
      key,
      /^(index\.html|arve-build\.json|THIRD_PARTY_NOTICES\.txt|(?:assets|storybook|bibliotheken\/atlas)\/[\w./@-]+\.(js|css|json|html|svg|woff2|txt|png))$/,
    )
    assert(!key.includes('/studio') && !key.includes('.map') && !key.includes('project.json'))
    const data = readFileSync(file)
    for (const marker of [
      dir,
      '/api/portal',
      '/api/login',
      '/api/session',
      '/api/image',
      'PRIVATE_NOTE',
      'NEVER_IN_EXPORT',
      ...Object.values(keys),
      ...forbidden,
    ])
      assert(!key.includes(marker) && !data.includes(marker), 'private marker in static output')
  }
  console.log('static inventory', files.length, 'files')
}

// A static file server with three origins. The browser sees the approved HTTPS
// URLs, Playwright routes these requests to the isolated loopback file server.
async function browserCheck(root, browser) {
  const paths = new Map([
    ['manual.arve-ci.org', ['/handbuch/', root]],
    ['docs.arve-ci.org', ['/handbuch/', root]],
    ['catalog.arve-ci.org', ['/library/2.1.0/', library]],
  ])
  const mime = {
    '.js': 'text/javascript',
    '.html': 'text/html',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
    '.woff2': 'font/woff2',
    '.css': 'text/css',
    '.png': 'image/png',
  }
  const app = createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://local')
      const [prefix, base] = paths.get(u.searchParams.get('name'))
      const path = decodeURIComponent(u.pathname)
      if (!path.startsWith(prefix) || path.includes('..')) throw Error()
      const file = join(base, path.slice(prefix.length), path.endsWith('/') ? 'index.html' : '')
      const data = readFileSync(file)
      res.writeHead(200, {
        'content-type': mime[extname(file)] ?? 'application/octet-stream',
        'access-control-allow-origin': u.searchParams.get('origin') || new URL(portal).origin,
        'access-control-allow-credentials': 'true',
      })
      res.end(data)
    } catch {
      res.writeHead(404).end()
    }
  })
  app.listen(0, '127.0.0.1')
  await once(app, 'listening')
  const page = await browser.newPage({ viewport: { width: 1420, height: 990 } })
  const seen = new Set(),
    apis = []
  page.setDefaultTimeout(17000)
  await page.route('**/*', async (route) => {
    const u = new URL(route.request().url())
    if (!paths.has(u.hostname)) return route.abort()
    if (u.pathname.includes('/api/')) apis.push(u.pathname)
    seen.add(u.hostname)
    const target =
      'http://127.0.0.1:' +
      app.address().port +
      u.pathname +
      '?' +
      new URLSearchParams({ name: u.hostname, origin: route.request().headers().origin ?? '' })
    const response = await route.fetch({ url: target })
    await route.fulfill({ response })
  })
  try {
    await page.goto(portal + '?path=/docs/atlas_handbuch-start--handbuch')
    const { doc } = embedded(page, 'atlas')
    await doc.locator('[data-page=atlas-home]').waitFor()
    await page.getByRole('button', { name: 'Weitere Optionen' }).click()
    assert.equal(await page.getByRole('menuitem', { name: 'Änderungen prüfen' }).count(), 0)
    assert.equal(
      await page.getByRole('menuitem', { name: 'Original öffnen' }).getAttribute('href'),
      book + '/?path=/docs/handbuch-start--handbuch',
    )
    await page.keyboard.press('Escape')
    await find(page, 'atlas', 'Sammelfreigabe', 'atlas_leitf', true)
    await page.reload()
    await doc.getByText(/Sammelfreigabe/).waitFor()
    const example = doc.frameLocator('iframe[src*="aktionen-freigabe"]')
    const btn = example.getByRole('button', { name: 'Jetzt freigeben' })
    await btn.scrollIntoViewIfNeeded()
    await btn.click()
    await example.getByText('Freigegeben', { exact: true }).waitFor()
    assert.equal(
      await page
        .locator('img[src*="brand-"]')
        .first()
        .evaluate((el) => el.naturalWidth),
      24,
    )
    assert.equal(seen.size, 3)
    assert.deepEqual(apis, [])
    console.log(
      'HTTPS origin routing, subpath, search, reload, branding, approved Angular label and click OK',
    )
  } finally {
    await page.close()
    app.close()
    app.closeAllConnections()
  }
}

const preview = await openBrowser('chromium')
const list = (source, report) => ({
  schemaVersion: 1,
  project: 'atlas',
  systems: [
    {
      id: 'atlas',
      handbook: {
        id: 'atlas',
        url: book,
        dir: source,
        source: 'studio',
        stamp: report.stamp,
        receipt: report.receipt,
      },
      storybook: { id: 'ui', url: ui, version: '2.1.0', catalog: report.catalog },
    },
  ],
})
const release = join(dir, 'operator/release.json')
try {
  await exercise(archive, dir, {
    index: join(library, 'index.json'),
    extra: {
      async resolveConflict({ origin, conflict, pageId, keys }) {
        const ctx = await preview.newContext({ viewport: { width: 1490, height: 936 } })
        const page = await ctx.newPage()
        page.setDefaultTimeout(20000)
        const click = (name, area = page) => area.getByRole('button', { name, exact: true }).click()
        const frame = (side) => page.frameLocator('.canvas[data-side=' + side + '] > iframe')
        try {
          await page.goto(origin + '/?draft=' + conflict.draft.id + '&page=' + pageId)
          await page.getByLabel('Zugangsschlüssel').fill(keys.publisher)
          await click('Anmelden')
          await frame('target')
            .getByText(/Wann ist die Eingabe vollständig/)
            .waitFor()
          await frame('incoming')
            .getByText(/vor dem Absenden/)
            .waitFor()
          if (process.env.ARVE_EVIDENCE)
            await page.screenshot({ path: join(process.env.ARVE_EVIDENCE, 'git-conflict.png') })
          assert.equal(await page.getByRole('button', { name: 'Ergebnis prüfen' }).count(), 0)
          await click('Ansicht · Vergleich')
          await page.getByRole('menuitem', { name: 'Basis', exact: true }).click()
          await frame('base')
            .getByText(/Welche Aufgabe unterstützt diese Seite/)
            .waitFor()
          await click('Vergleich')
          const choice = page.waitForResponse(origin + '/api/select')
          await page.getByRole('radio', { name: 'Entwurf wählen' }).click()
          assert((await choice).ok())
          await page.locator('.app[aria-busy=false]').waitFor()
          await click('Ergebnis prüfen')
          await frame('result')
            .getByText(/vor dem Absenden/)
            .waitFor()
          assert.equal(await page.getByRole('radio', { name: 'Original behalten' }).count(), 0)
          await click('Freigeben')
          await page.getByLabel('Ich habe das Ergebnis geprüft.').check()
          await click('Seite freigeben')
          await page.locator('.app[data-status=checked]').waitFor()
          await click('Übernehmen')
          const done = page.waitForResponse(origin + '/api/integrate')
          await click('Übernehmen', page.getByRole('dialog'))
          const response = await done
          assert(response.ok())
          console.log(
            'Chromium · Git conflict in installed Studio · original, incoming, base, decision and approval OK',
          )
          return await response.json()
        } finally {
          await ctx.close()
        }
      },
      configure({ project, app }) {
        app.brandFile = 'design/mark.json'
        app.basePath = '/handbuch/'
        mkdirSync(join(project, 'design'))
        save(join(project, app.brandFile), {
          name: 'Werkstatt & Co.',
          shortName: 'Werkstatt',
          logo: 'symbol.svg',
          favicon: 'symbol.svg',
        })
        writeFileSync(join(project, 'design/symbol.svg'), logo)
        writeFileSync(join(project, 'design/unrelated.txt'), 'NEVER_IN_EXPORT')
      },
      async connected({ origin, portalOrigin, keys }) {
        const browser = await preview.newContext()
        const page = await browser.newPage()
        page.setDefaultTimeout(12000)
        try {
          await page.goto(origin)
          await page.getByRole('heading', { name: 'Werkstatt & Co. Studio' }).waitFor()
          await page.getByLabel('Zugangsschlüssel').fill(keys.author)
          await page.getByRole('button', { name: 'Anmelden' }).click()
          await page.locator('header.top').waitFor()
          await page.goto(portalOrigin + '/handbuch/?path=/docs/atlas_handbuch-start--handbuch&redaktion=1')
          await embedded(page, 'atlas').doc.locator('[data-page=atlas-home]').waitFor()
          await page.getByRole('button', { name: 'Weitere Optionen' }).click()
          const link = page.getByRole('menuitem', { name: /Änderungen prüfen/ })
          assert.equal(new URL(await link.getAttribute('href')).origin, origin)
          console.log('branded private Studio and portal have a matching live connection')
        } finally {
          await browser.close()
        }
      },
      async before({ before, project, privateDir, marker, cli, keys, hidden }) {
        save(release, list('before', before))
        await cli(['build', '--release', release])
        inspect(join(project, 'dist/arve'), keys, [marker, ...hidden])
        writeFileSync(join(privateDir, 'private', 'private-note.txt'), 'PRIVATE_NOTE')
      },
      async after({ result, app, project, privateDir, cli, keys, config, hidden }) {
        const standard = list('after', result)
        const output = join(project, 'dist/arve')
        const build = async (value, code = 2) => {
          save(release, value)
          const prior = fingerprint(output)
          const r = await cli(['build', '--release', release], code)
          if (code) assert.equal(fingerprint(output), prior)
          return r
        }
        await build(standard, 0)
        inspect(output, keys, [
          ...hidden,
          'approval: apr_',
          '"editorial":{',
          'docs/atlas/guide/start.md',
          config.origin,
        ])
        await browserCheck(output, preview)
        const source = join(project, 'docs/atlas')
        const original = fingerprint(source)
        const next = nextFixture(archive, dir)
        const install = (file) =>
          run(project, {}, 'npm', [
            'install',
            '--offline',
            '--no-fund',
            '--no-audit',
            '--ignore-scripts',
            '-D',
            file,
          ])
        await install(next.file)
        assert.equal((await cli(['--version'])).out.trim(), next.version)
        const check = ['studio', 'admin', 'check', join(privateDir, 'settings.json'), 'atlas']
        await cli(check, 1)
        await build(standard)
        await install(archive)
        await cli(check)
        await build(standard, 0)
        assert.equal(fingerprint(source), original)
        console.log(
          'new renderer refused existing approval and receipt, archived package restored both, sources unchanged',
        )
        for (const change of [
          (x) => (x.project = 'different'),
          (x) => (x.systems[0].handbook.stamp = 'c'.repeat(64)),
          (x) => (x.systems[0].handbook.receipt = 'd'.repeat(64)),
          (x) => (x.systems[0].storybook.catalog = 'd'.repeat(64)),
          (x) => (x.systems[0].handbook.url = 'http://127.0.0.1:6072/'),
          (x) => (x.systems[0].storybook.url = 'https://localhost/library/2.1.0'),
          (x) => (x.systems[0].storybook.url = 'https://preview.arve-ci.org/library/2.1.0'),
          (x) => (x.systems[0].storybook.url = 'https://catalog.arve-ci.org/library/latest'),
          (x) => (x.systems[0].storybook.id = 'unknown'),
          (x) => delete x.systems[0].storybook,
        ]) {
          const bad = structuredClone(standard)
          change(bad)
          await build(bad)
        }
        const raw = join(privateDir, 'after/guide/start.md')
        const prior = readFileSync(raw)
        writeFileSync(raw, prior + '\nPRIVATE_NOTE')
        await build(standard)
        writeFileSync(raw, prior)
        const receipt = join(privateDir, 'after.arve.json')
        const valid = readFileSync(receipt)
        save(receipt, { ...json(receipt), renderer: 'c'.repeat(64) })
        const old = structuredClone(standard)
        old.systems[0].handbook.receipt = hash('sha256', readFileSync(receipt))
        await build(old)
        writeFileSync(receipt, valid)
        app.systems[0].studio = 'off'
        writeFileSync(join(project, 'arve.config.ts'), 'export default ' + JSON.stringify(app))
        const initial = structuredClone(standard)
        initial.systems[0].handbook.source = 'baseline'
        delete initial.systems[0].handbook.receipt
        await build(initial)
        await build(standard, 0)
        console.log(
          'bad project, receipts, hashes, URLs, version, missing ref, changed source and baseline bypass rejected, existing output preserved',
        )
      },
    },
  })
} finally {
  await preview.close()
  rmSync(dir, { recursive: true, force: true })
}
