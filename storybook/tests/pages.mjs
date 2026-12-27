import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { generated } from '../scripts/paths.mjs'
import { serve } from '../scripts/preview.mjs'
import { readHandbook } from '../scripts/content.mjs'

const base = 'http://127.0.0.1:6117/bibliotheken/shadcn/'
const server = serve('shadcn', 6117, '/bibliotheken/shadcn/')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const { pages } = readHandbook()
const queue = pages.filter((p) => !process.env.CHECK_PAGE || p.id.includes(process.env.CHECK_PAGE))
const failures = []
let checked = 0,
  examples = 0,
  listings = 0
function fail(...details) {
  console.error(...details)
  failures.push(details)
}

async function worker() {
  const page = await browser.newPage({ viewport: { width: 960, height: 900 } })
  let id
  page.on('pageerror', (e) => fail(id, 'pageerror', e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) fail(id, r.status(), r.url())
  })
  page.setDefaultTimeout(8000)
  while (queue.length) {
    const item = queue.shift()
    id = item.id
    try {
      await page.goto(base + 'iframe.html?viewMode=docs&id=' + encodeURIComponent(item.docsId))
      const article = page.locator('[data-page="' + id + '"]')
      await article.waitFor()
      assert.equal(await article.locator('h1').first().textContent(), item.title)
      const missing = await article.evaluate(
        (el, names) => names.filter((n) => !el.ownerDocument.getElementById(n)),
        item.sections.flatMap((s) => [s.name, s.anchor]).filter(Boolean),
      )
      if (missing.length) fail(id, 'Abschnitt fehlt', missing)
      const frames = article.locator('.sample-frame')
      const expected = item.sections.filter((s) =>
        ['extensionExample', 'externalEmbed'].includes(s.data?.type),
      )
      assert.equal(await frames.count(), expected.length)
      await frames.locator('iframe').evaluateAll((items) => items.forEach((el) => (el.loading = 'eager')))
      await article.locator('.sample-frame:not([data-state=ready])').first().waitFor({ state: 'detached' })
      examples += expected.length
      const toggles = article.getByRole('button', { name: 'Code anzeigen', exact: true })
      assert.equal(await toggles.count(), item.component ? expected.length : 0, id)
      if (item.component) {
        await toggles.evaluateAll((buttons) => buttons.forEach((button) => button.click()))
        for (const [index, { data }] of expected.entries()) {
          const listing = frames.nth(index).locator('.example-listing')
          await listing.locator('code > span').first().waitFor({ state: 'attached' })
          const file = data.entryId + '-' + data.props.part + '.jsx'
          assert.equal(
            await listing.textContent(),
            readFileSync(join(generated, 'demos', file), 'utf8'),
            file,
          )
          listings++
        }
      }
      const broken = await article.evaluate((root) =>
        [...root.querySelectorAll('a[href^="#"]')]
          .filter((a) => !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      )
      if (broken.length) fail(id, 'Anker', broken)
      await article.locator('details').evaluateAll((items) => items.forEach((detail) => (detail.open = true)))
      await article.locator('img').evaluateAll((items) =>
        Promise.all(
          items.map((el) => {
            el.loading = 'eager'
            return el.decode()
          }),
        ),
      )
      for (const width of [960, 320]) {
        await page.setViewportSize({ width, height: 900 })
        await page.evaluate(async () => {
          await document.fonts.ready
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        })
        // ResizeObserver updates the chart after its iframe has already changed width.
        // Verify that the SVG has resized before testing for persistent overflow.
        await page.waitForFunction(() => {
          for (const frame of document.querySelectorAll('.sample-frame iframe')) {
            for (const box of frame.contentDocument.querySelectorAll('.recharts-responsive-container')) {
              const svg = box.querySelector('svg.recharts-surface')
              if (box.clientWidth && (!svg || Math.abs(svg.clientWidth - box.clientWidth) > 1)) return false
            }
          }
          return true
        })
        const widths = await page.evaluate(() => {
          const doc = document.documentElement
          const errors = []
          if (doc.scrollWidth > doc.clientWidth + 1) errors.push(['Seite', doc.scrollWidth])
          for (const listing of document.querySelectorAll('.example-listing')) {
            if (listing.scrollWidth > listing.clientWidth + 1) errors.push(['Code', listing.scrollWidth])
          }
          for (const el of document.querySelectorAll('.sample-frame iframe')) {
            const child = el.contentDocument.documentElement
            if (child.scrollWidth > child.clientWidth + 1)
              errors.push([el.title, child.scrollWidth, child.clientWidth])
          }
          return errors
        })
        if (widths.length) fail(id, width, widths)
      }
      await page.setViewportSize({ width: 960, height: 900 })
      if (++checked % 20 === 0) console.log('Geprüft', checked)
    } catch (error) {
      fail(
        id,
        error.message.slice(0, 210),
        await page
          .locator('.sample-frame:not([data-state=ready]) iframe')
          .evaluateAll((items) => items.map((el) => el.title))
          .catch(() => []),
      )
    }
  }
  await page.close()
}
try {
  await Promise.all(Array.from({ length: 3 }, worker))
  console.log(checked, 'Docs,', examples, 'Beispiele,', listings, 'Quelltexte,', failures.length, 'Fehler')
  if (failures.length || !checked) process.exitCode = 1
} finally {
  await browser.close()
  server.close()
}
