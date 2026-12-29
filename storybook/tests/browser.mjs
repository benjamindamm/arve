import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { serve } from '../scripts/preview.mjs'
import { readHandbook } from '../scripts/content.mjs'
import { testFailure, testReferences, testSearch, testLinks } from './paths.mjs'
import { testOverviews } from './overviews.mjs'

const host = 'http://127.0.0.1:6106/handbuch/'
const shadcn = 'http://127.0.0.1:6107/bibliotheken/shadcn/'
const servers = [
  serve('integration', 6106, '/handbuch/'),
  serve('shadcn', 6107, '/bibliotheken/shadcn/'),
  serve('fixture', 6108, '/fixture/'),
]
const { pages, targets } = readHandbook()
const pilot = [
  'grundlagen',
  'farben',
  'form-und-ebenen',
  'button',
  'dialog',
  'form-layout',
  'formulare-validierung',
  'datenvisualisierung-chart-typen',
]
const docs = (id) => pages.find((p) => p.id === 'shadcn-' + id).docsId
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const failures = []
const openPage = async (width = 1280, hasTouch = false) => {
  const page = await browser.newPage({ viewport: { width, height: 860 }, hasTouch })
  page.setDefaultTimeout(7000)
  page.on('pageerror', (e) => failures.push([page.url(), e.message]))
  return page
}

async function open(page, base, id) {
  await page.goto(base + '?path=/docs/' + (base === host ? 'shadcn_' : '') + encodeURIComponent(docs(id)))
  const frame = page.frameLocator(base === host ? 'iframe[src*="refId=shadcn"]' : '#storybook-preview-iframe')
  await frame.locator('[data-page="shadcn-' + id + '"]').waitFor()
  return frame
}

async function checkPage(frame, id) {
  const article = frame.locator('[data-page="shadcn-' + id + '"]')
  const dimensions = await article.evaluate((el) => [
    el.ownerDocument.documentElement.scrollWidth,
    el.ownerDocument.documentElement.clientWidth,
  ])
  assert(dimensions[0] <= dimensions[1] + 1, id + ' Seitenbreite ' + dimensions)
  for (const fig of await article.locator('.sample-frame').all()) {
    await fig.scrollIntoViewIfNeeded()
    await fig.locator('iframe').contentFrame().locator('body').waitFor()
    await fig.locator('xpath=self::*[@data-state="ready"]').waitFor()
  }
}

async function testComposition() {
  const page = await openPage()
  const fixture = host + '?path=/story/fixture_komponenten-button--aufgabe'
  await page.goto(fixture)
  const sample = page
    .frameLocator('iframe[src*="refId=fixture"]')
    .getByRole('button', { name: 'Prüfbibliothek' })
  await sample.waitFor()
  assert.equal(await sample.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(246, 230, 82)')
  await sample.click()
  assert.equal(await sample.getAttribute('aria-pressed'), 'true')
  const frame = await open(page, host, 'button')
  await frame
    .getByRole('link', { name: /Story öffnen/ })
    .first()
    .click()
  await page.waitForURL(/story\/shadcn_komponenten-button--aufgabe/)
  await frame.getByRole('button', { name: 'PDF vorbereiten' }).waitFor()
  await page.goBack()
  await frame.locator('[data-page="shadcn-button"]').waitFor()
  await page.goForward()
  await frame.getByRole('button', { name: 'PDF vorbereiten' }).waitFor()
  await page.reload()
  await frame.getByRole('button', { name: 'PDF vorbereiten' }).waitFor()
  await page.goto(fixture)
  await sample.waitFor()
  console.log('Composition: gleiche ID, Wechsel, Zurück, Vorwärts, Neuladen')
  await page.close()
}

async function testDialog(base, width, touch) {
  const page = await openPage(width, touch)
  const frame = await open(page, base, 'dialog')
  if (touch) {
    await frame.locator('.jump-list summary').tap()
    await frame.getByRole('link', { name: 'Beispiel', exact: true }).tap()
    await frame.locator('.jump-list[open]').waitFor({ state: 'detached' })
    await frame.locator('#example:focus').waitFor()
  }
  await frame.locator('iframe[title="Titel ändern oder archivieren"]').scrollIntoViewIfNeeded()
  const story = frame.frameLocator('iframe[title="Titel ändern oder archivieren"]')
  const start = story.getByRole('button', { name: /Bearbeiten.*Lageplan/ })
  await start[touch ? 'tap' : 'click']()
  await story.getByRole('dialog').waitFor()
  const field = story.getByRole('textbox').first()
  await field.waitFor()
  await story.locator('input:focus').waitFor()
  await field.fill('Mein Lageplan')
  await page.keyboard.press('Escape')
  await story.getByRole('button', { name: 'Verwerfen' }).waitFor()
  await page.keyboard.press('Escape')
  await story.locator('input:focus').waitFor()
  assert.equal(await field.inputValue(), 'Mein Lageplan')
  await page.keyboard.press('Escape')
  await story.getByRole('button', { name: 'Verwerfen' })[touch ? 'tap' : 'click']()
  await story.getByRole('dialog').waitFor({ state: 'hidden' })
  await story.locator('button:focus').waitFor()
  assert(await start.evaluate((el) => el === document.activeElement))
  console.log(
    'Dialog: Eingabe, Escape, Rückkehr, Verwerfen, Fokus',
    base,
    width,
    touch ? 'Touch simuliert' : 'Desktop',
  )
  await page.close()
}

async function testPilot() {
  for (const base of [shadcn, host]) {
    const page = await openPage()
    for (const id of [...pilot, 'table']) {
      const frame = await open(page, base, id)
      await checkPage(frame, id)
      await page.setViewportSize({ width: 320, height: 750 })
      await checkPage(frame, id)
      await page.setViewportSize({ width: 1280, height: 860 })
      if (id === 'grundlagen') {
        const cards = frame.locator('.handbook > .fo-grid > a.fo-card')
        assert.equal(await cards.count(), 9)
        assert.equal(await cards.locator('.fo-preview[aria-hidden=true]').count(), 9)
        assert.equal(await cards.locator('a, button, input, [tabindex]').count(), 0)
        const titles = await cards
          .locator('h2')
          .evaluateAll((nodes) => nodes.map((n) => n.firstChild.textContent))
        assert.deepEqual(titles, [
          'Farbe',
          'Themes und visuelle Zustände',
          'Typografie',
          'Abstände und Grössen',
          'Form und Ebenen',
          'Icons',
          'Animation',
          'Interaktion',
          'Barrierefreiheit und inklusive Gestaltung',
        ])
        assert.match(await cards.nth(6).getAttribute('href'), /animation--handbuch$/)
        assert.equal(await frame.locator('.directory a').count(), 0)
        await frame.getByRole('link', { name: /^Farbe / }).press('Enter')
        await frame.locator('[data-page="shadcn-farben"]').waitFor()
      }
      if (id === 'button') {
        const task = frame.frameLocator('iframe[title="PDF vorbereiten"]')
        await task.getByRole('button', { name: 'PDF vorbereiten' }).click()
        await task.getByText('PDF wird erstellt').waitFor()
        await task.getByText(/Vorschau bereit/).waitFor()
      }
      console.log(base === host ? 'Host' : 'Direkt', id)
    }
    await page.close()
  }
}

try {
  const context = { host, openPage, open, targets }
  await testComposition()
  await testReferences(context)
  await new Promise((resolve) => servers[0].close(resolve))
  servers[0] = serve('host', 6106, '/handbuch/')
  const landing = await openPage()
  await landing.goto(host)
  const start = landing.frameLocator('#storybook-preview-iframe')
  await start.getByRole('link', { name: 'shadcn Handbuch öffnen' }).click()
  await landing.frameLocator('#storybook-ref-shadcn').locator('[data-page="shadcn-uebersicht"]').waitFor()
  assert.equal(await landing.locator('[data-ref-id=fixture]').count(), 0)
  await landing.close()
  for (const base of [shadcn, host]) {
    await testOverviews({ ...context, base, pages })
    await testSearch({ ...context, base })
    await testLinks({ ...context, base })
    await testDialog(base, 1280, false)
    await testDialog(base, 320, true)
  }
  await testFailure(context)
  await testPilot()
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
  for (const server of servers) server.close()
}
