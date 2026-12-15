import { strict as assert } from 'node:assert'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { root } from '../../scripts/paths.mjs'
import { buildPortalWithHost } from '../../scripts/portal.mjs'
import { serve } from '../../scripts/preview.mjs'
import { studioServer } from '../server/http.mjs'
import { demoStudio } from '../demo.mjs'
import { png } from './helpers.mjs'

const port = Number(process.env.TEST_STUDIO_PORT ?? 6706)
const origin = 'http://127.0.0.1:' + port
const portalOrigin = 'http://127.0.0.1:6306'
const home = mkdtempSync(join(tmpdir(), 'arve-studio-portal-'))
const servers = []
let studio, browser
try {
  process.env.ARVE_STUDIO_ORIGIN = origin
  process.env.ARVE_BRAND_FILE = join(home, 'brand.json')
  writeFileSync(join(home, 'logo.png'), png)
  writeFileSync(
    process.env.ARVE_BRAND_FILE,
    JSON.stringify({ name: 'Design & Technik', shortName: 'D+T', logo: 'logo.png' }),
  )
  await buildPortalWithHost('portalTest')
  const env = await demoStudio({ home, editor: false, port })
  studio = env.studio
  servers.push(
    env.libraryServer,
    serve('portalTest', 6306, '/handbuch/', portalOrigin),
    serve('shadcn', 6307, '/bibliotheken/shadcn/', portalOrigin),
    serve('fixture', 6308, '/fixture/', portalOrigin),
    studioServer({
      studio,
      publicDir: join(root, 'dist/studio-core'),
      origin,
      demo: true,
      portalOrigin,
    }).listen(port, '127.0.0.1'),
  )
  await once(servers.at(-1), 'listening')
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const page = await browser.newPage({ viewport: { width: 1280, height: 810 } })
  page.setDefaultTimeout(12000)
  const errors = [],
    access = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('request', (r) => {
    if (r.url().startsWith(origin + '/api/')) access.push(r.url())
  })
  const route = '/handbuch/arve/?path=/docs/shadcn_komponenten-button--handbuch&section=anatomy'
  const docs = page.frameLocator('iframe[name="arve-manager"]').frameLocator('iframe[src*="refId=shadcn"]')
  await page.goto(portalOrigin + route)
  await docs.locator('#anatomy:focus').waitFor()
  const brand = page.locator('header .brand')
  assert.equal(await brand.locator('.brand-name').innerText(), 'Design & Technik')
  assert.match(await page.title(), / · Design & Technik$/)
  assert(await brand.locator('img').evaluate((img) => img.naturalWidth === 1 && img.src.endsWith('.png')))
  assert.equal(access.length, 0)
  assert.equal(await page.locator('.dot').count(), 0)
  const more = page.getByRole('button', { name: 'Weitere Optionen' })
  await more.click()
  await page.getByRole('menuitem', { name: 'Anleitungen' }).waitFor()
  const launch = page.getByRole('menuitem', { name: 'Änderungen prüfen' })
  assert.equal(new URL(await launch.getAttribute('href')).searchParams.get('section'), 'anatomy')
  await launch.click()
  await page.frameLocator('.canvas[data-side=incoming] > iframe').locator('#anatomy[data-changed]').waitFor()
  assert.equal(new URL(page.url()).searchParams.get('section'), 'anatomy')
  assert.equal(await page.locator('.app').getAttribute('data-status'), 'review')
  await page.getByRole('link', { name: 'Zum Handbuch', exact: true }).click()
  await docs.locator('#anatomy:focus').waitFor()
  await more.locator('.status[data-status=unassigned]').waitFor()
  assert.equal(await page.locator('.editorial-frame').getAttribute('data-status'), 'unassigned')
  assert.equal(
    await page.locator('.editorial-frame').evaluate((el) => getComputedStyle(el, '::after').borderLeftWidth),
    '4px',
  )
  assert(await page.locator('aside .dot').count())
  assert(!page.url().includes('draft'))
  await page.setViewportSize({ width: 320, height: 760 })
  assert.equal(await brand.locator('.brand-name').innerText(), 'D+T')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
  await more.click()
  await page.getByRole('menuitem', { name: /Redaktionsstatus ausblenden.*Nicht eingeordnet/ }).click()
  assert.equal(await more.locator('.status').count(), 0)
  assert(!page.url().includes('redaktion'))
  assert.equal(await page.locator('.dot').count(), 0)
  await page.goto(origin + '/?list')
  const back = page.getByRole('link', { name: 'Zum Handbuch' })
  await back.waitFor()
  assert.equal(await back.getAttribute('href'), portalOrigin + '/handbuch/arve/')
  await back.click()
  await page.getByRole('heading', { name: 'UX für Teams und Agenten' }).waitFor()
  assert.equal(await brand.locator('.brand-name').innerText(), 'D+T')
  assert.equal(await page.locator('.platform-map-brand').innerText(), 'Design & Technik')
  assert.equal(
    await page.locator('.platform-map-brand img').getAttribute('src'),
    await brand.locator('img').getAttribute('src'),
  )
  assert.doesNotMatch(await page.locator('main').innerText(), /\bArve\b/)
  assert.equal(
    await page.getByRole('main').getByRole('link', { name: 'Handbuch pflegen' }).getAttribute('href'),
    origin,
  )
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
  assert.deepEqual(errors, [])
  console.log(
    'Öffentliches Portal · Abschnitte, geschützter Status des Originals, Wechsel zu Studio, Rückweg und mobile Navigation OK',
  )
} finally {
  await browser?.close()
  for (const server of servers) server.close()
  studio?.close()
  rmSync(home, { recursive: true, force: true })
}
