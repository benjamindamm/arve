import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { chromium } from 'playwright'
import { strFromU8, unzipSync } from 'fflate'
import { legacy, output, pagesURL, routes } from '../scripts/pages.mjs'
import { json } from '../scripts/paths.mjs'
import { managerRevision } from '../host/.arve/entry.mjs'
import { showcase } from './showcase.mjs'

const base = pagesURL()
const withLegacy = process.argv.includes('--with-legacy')
const live = process.argv.includes('--live')
const library = 'bibliotheken/shadcn'
const bytes = (path) => readFileSync(join(output, path))
const data = (path) => json(join(output, path))
const entries = routes()
const stories = data(library + '/index.json').entries
const host = bytes('storybook/index.html').toString()
assert(host.includes(new URL(library, base).href))
assert(host.includes(managerRevision), 'Die Arve-Erweiterung muss eine versionierte Adresse haben.')
assert.doesNotMatch(host, /127\.0\.0\.1:|localhost:|Prüfbibliothek/)
assert.deepEqual(Object.keys(data('storybook/index.json').entries), ['arve-start--docs'])
assert.equal(Object.values(stories).filter((s) => s.type === 'story').length, 144)
assert.equal(Object.values(stories).filter((s) => s.type === 'docs').length, 126)
for (const { from, path } of entries) {
  assert(bytes(from + '/index.html').includes('?path=' + path), from)
  if (path.startsWith('/docs/'))
    assert.equal(stories[decodeURIComponent(path.slice('/docs/shadcn_'.length))]?.type, 'docs', from)
}
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  const name = relative(output, join(entry.parentPath, entry.name))
  assert(!entry.isSymbolicLink(), name)
  assert.doesNotMatch(
    name,
    /(^|\/)(?:\.env(?:\..*)?|\.git|node_modules|\.runtime|\.generated|studio\.json|renderer\.json|accounts\.json|dev\.arve\.bootstrap-examples)(?:\/|$)|^(?:admin|api|mcp|redaktion|studio(?:-core)?|fixture|systems\/bootstrap)(?:\/|$)/,
  )
  if (/^assets\/.*\.js$/.test(name)) assert(!bytes(name).includes('/api/portal'), name)
}
if (withLegacy) {
  const changed = new Set(entries.map((entry) => entry.from.slice(1) + '/index.html'))
  // The snapshot, MCP manifests, contract downloads and unconverted routes must survive assembly byte-for-byte.
  for (const entry of readdirSync(legacy, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue
    const path = join(entry.parentPath, entry.name)
    const name = relative(legacy, path)
    const next = bytes(name === 'index.html' ? 'klassisch.html' : name)
    if (changed.has(name)) {
      assert.equal(
        next.toString().replace(/<head><script>.*?<\/script>/, '<head>'),
        readFileSync(path, 'utf8'),
        name,
      )
    } else assert(next.equals(readFileSync(path)), name)
  }
  const snapshot = data('handbook-snapshot.json')
  const pointer = data('arve-data/current.json')
  const manifest = data('arve-data/' + pointer.manifest)
  const systems = data('arve-data/releases/' + pointer.release + '/' + manifest.index.systems)
  assert.deepEqual(
    systems.map((s) => s.slug),
    ['shadcn'],
  )
  assert.deepEqual(Object.keys(manifest.index.components), ['shadcn'])
  assert.equal(Object.keys(manifest.index.components.shadcn).length, 69)
  assert.deepEqual(
    snapshot.systems.map((s) => s.system.slug),
    ['shadcn'],
  )
  assert(snapshot.systems[0].pages.every((page) => page._status === 'published'))
  console.log('Unveränderte Ressourcen und MCP-Daten aus dem geprüften Export', pointer.release)
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 800 }, serviceWorkers: 'block' })
  const problems = new Set()
  // Simulate Pages at the real HTTPS address. No production fetches for a local test.
  await ctx.route('**/*', async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    if (!url.href.startsWith(base.href) || !['GET', 'HEAD'].includes(request.method())) {
      problems.add(request.method() + ' ' + url.href)
      return route.abort()
    }
    if (live) return route.continue()
    let file = resolve(output, decodeURIComponent(url.pathname.slice(base.pathname.length)))
    if (file !== output && !file.startsWith(output + sep)) return route.abort()
    if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) file = join(file, 'index.html')
    if (!existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' })
    return route.fulfill(request.method() === 'HEAD' ? { status: 200 } : { path: file })
  })
  ctx.on('response', (r) => {
    if (r.status() >= 400) problems.add(r.status() + ' ' + r.url())
  })
  ctx.on('weberror', (e) => problems.add(e.error().message))
  ctx.on('request', (r) => {
    if (/^(?:api|admin|redaktion|studio)\//.test(new URL(r.url()).pathname.slice(base.pathname.length)))
      problems.add(r.url())
  })
  const page = await ctx.newPage()
  const more = page.getByRole('button', { name: 'Weitere Optionen' })
  const menu = page.getByRole('menu')
  ctx.setDefaultTimeout(live ? 30000 : 15000)
  const manager = page.frameLocator('iframe[name="arve-manager"]')
  const docs = manager.frameLocator('iframe[src*="refId=shadcn"]')
  const open = async (path) => page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' })
  try {
    const demo = new URL('studio-demo/', base).href
    await showcase(ctx, demo)
    await showcase(ctx, demo, { mobile: true })
    await open('?redaktion=1')
    await page.getByRole('heading', { name: 'UX für Teams und Agenten' }).waitFor()
    const demoLink = page.getByRole('link', { name: 'Studio ausprobieren', exact: true })
    assert.equal(new URL(await demoLink.getAttribute('href'), base).href, demo)
    await more.click()
    assert.equal(
      new URL(await menu.getByRole('menuitem', { name: 'Studio ausprobieren' }).getAttribute('href'), base).href,
      demo,
    )
    await page.keyboard.press('Escape')
    const brand = page.getByRole('link', { name: 'Arve: Startseite' })
    assert.equal(await brand.locator('.brand-name').innerText(), 'Arve')
    assert(
      await brand.locator('img').evaluate(async (el) => {
        await el.decode()
        return el.src === document.querySelector('link[rel="icon"]').href
      }),
    )
    assert.equal(new URL(page.url()).searchParams.has('redaktion'), false)
    assert.equal(await page.locator('iframe, header select').count(), 0)
    const direct = page.getByRole('link', { name: 'shadcn öffnen', exact: true })
    await direct.waitFor()
    const directoryEntry = page
      .locator('#systeme')
      .getByRole('link', { name: /shadcn 126 Seiten, 144 Stories/ })
    assert.equal(await direct.getAttribute('href'), await directoryEntry.getAttribute('href'))
    await direct.click()
    await docs.locator('[data-page="shadcn-uebersicht"] .home-topics').waitFor()
    await brand.click()
    await direct.waitFor()
    await more.click()
    await menu.getByRole('menuitem', { name: 'Design-Systeme', exact: true }).click()
    await page.waitForURL(new URL('#systeme', base).href)
    await directoryEntry.click()
    await docs.locator('[data-page="shadcn-uebersicht"]').waitFor()
    assert.equal(await page.locator('header select').count(), 0)
    const src = new URL(await manager.owner().getAttribute('src'), base)
    assert.equal(src.searchParams.get('arveManager'), managerRevision)
    const toolbar = manager.getByRole('region', { name: 'Toolbar' })
    const preview = docs.owner()
    const top = (await preview.boundingBox()).y
    assert.equal(await toolbar.isVisible(), false)
    await more.click()
    await menu.getByRole('menuitem', { name: 'Werkzeugleiste zeigen' }).click()
    const grid = toolbar.getByRole('switch', { name: 'Grid visibility' })
    await grid.click()
    await toolbar.getByRole('switch', { name: 'Grid visibility', checked: true }).waitFor()
    await grid.click()
    await toolbar.getByRole('switch', { name: 'Grid visibility', checked: false }).waitFor()
    const height = (await toolbar.boundingBox()).height
    assert(height > 0)
    assert.equal((await preview.boundingBox()).y, top + height)
    await more.click()
    await menu.getByRole('menuitem', { name: 'Werkzeugleiste ausblenden' }).click()
    await toolbar.waitFor({ state: 'hidden' })
    assert.equal((await preview.boundingBox()).y, top)
    await brand.click()
    await more.click()
    await menu.getByRole('menuitem', { name: 'Suchen' }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('searchbox').fill('Wie bestätige ich das Löschen?')
    const hit = dialog.locator('.hits a').first()
    assert.match(await hit.innerText(), /Destruktive Aktionen bestätigen/)
    const section = new URL(await hit.getAttribute('href'), base).searchParams.get('section')
    assert(section)
    await hit.click()
    await docs.locator('[data-page=shadcn-destruktive-aktionen] #' + section + ':focus').waitFor()
    await open('systems/shadcn/components/button/#keyboard')
    await docs.locator('[data-page=shadcn-button] #keyboard:focus').waitFor()
    const example = docs.getByRole('group', { name: 'Quellcode für PDF vorbereiten' })
    await example.getByRole('button', { name: 'Code anzeigen' }).click()
    const [project] = await Promise.all([
      page.waitForEvent('download'),
      example.getByRole('button', { name: 'Projekt (ZIP)' }).click(),
    ])
    const files = unzipSync(readFileSync(await project.path()))
    assert.equal(strFromU8(files['src/Example.jsx']), await example.locator('pre').textContent())
    assert.match(strFromU8(files['src/style.css']), /@font-face/)
    assert.equal(Object.keys(files).filter((file) => file.endsWith('.ttf')).length, 3)
    await example.getByRole('button', { name: 'Code ausblenden' }).click()
    await more.click()
    await menu.waitFor()
    assert.equal(await menu.getByRole('menuitem', { name: 'Änderungen prüfen' }).count(), 0)
    const [native] = await Promise.all([
      page.waitForEvent('popup'),
      menu.getByRole('menuitem', { name: 'In Storybook öffnen' }).click(),
    ])
    await native.locator('input[type=search]').waitFor()
    await native.frameLocator('iframe[src*="refId=shadcn"]').locator('[data-page=shadcn-button]').waitFor()
    await native.close()
    await docs
      .getByRole('link', { name: /Story öffnen/ })
      .first()
      .click()
    const prepare = docs.getByRole('button', { name: 'PDF vorbereiten' })
    await prepare.click()
    await docs.getByRole('button', { name: 'PDF wird erstellt' }).waitFor()
    await docs.getByText(/Vorschau bereit/).waitFor()
    await manager.getByText('Controls', { exact: true }).first().click()
    await manager.getByText('Actions', { exact: true }).first().click()
    await page.reload()
    await prepare.waitFor()
    await page.setViewportSize({ width: 320, height: 780 })
    await more.click()
    await menu.getByRole('menuitem', { name: 'Arve-Handbuch' }).click()
    const article = page.getByRole('article')
    await article.getByText('Arve baut auf Storybook auf.', { exact: true }).waitFor()
    await article.getByRole('link', { name: 'Änderungen in Arve Studio prüfen' }).click()
    await article.getByRole('heading', { name: 'Wie kommt ein Entwurf ins Studio?' }).waitFor()
    assert.equal(await page.locator('iframe').count(), 0)
    assert(await article.evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    await open('handbuch/studio/')
    await article.getByRole('heading', { name: 'Änderungen in Arve Studio prüfen' }).waitFor()
    await open('?path=/docs/shadcn_grundlagen-farbe--handbuch')
    const contrast = docs.locator('#palette-contrast')
    await contrast.getByRole('status').filter({ hasText: '70, 80, 90, 100' }).waitFor()
    await contrast.getByLabel('Hintergrund').selectOption({ label: 'Grün' })
    await contrast.getByLabel('Textfarbe').selectOption({ label: 'Violett' })
    await contrast.getByText('6,01:1', { exact: true }).waitFor()
    assert(await contrast.evaluate(el => el.scrollWidth <= el.clientWidth + 1))
    await open('#mcp')
    await page.locator('#mcp').waitFor()
    await page.waitForFunction(
      () => Math.abs(document.querySelector('#mcp').getBoundingClientRect().top - 30) < 2,
    )
    assert.equal(new URL(page.url()).pathname, base.pathname)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
    if (withLegacy || live) {
      await page.getByRole('link', { name: 'MCP für statische Websites einrichten' }).click()
      await page.waitForURL(new URL('handbuch/statischer-mcp/', base).href)
      await page.locator('h1').first().waitFor()
      const pointer = await page.evaluate(
        async (link) => (await fetch(link)).json(),
        new URL('arve-data/current.json', base).href,
      )
      assert.equal(pointer.format, 'arve-static-mcp/v1')
      if (withLegacy) assert.deepEqual(pointer, data('arve-data/current.json'))
    }
    console.log(
      live ? 'Online' : 'Lokal',
      base.href,
      entries.length,
      'Direktlinks, Werkzeugleiste, Suche, Sprungziel, Composition, JSX, ZIP, Button-Aktion, Add-on-Panels und Studio-Anleitung bei 320 px OK',
    )
  } finally {
    if (problems.size) console.error([...problems].slice(0, 12))
  }
  assert.deepEqual([...problems], [])
} finally {
  await browser.close()
}
