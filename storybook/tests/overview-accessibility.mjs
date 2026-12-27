import assert from 'node:assert/strict'
import { join } from 'node:path'
import { root } from '../scripts/paths.mjs'
import { readHandbook } from '../scripts/content.mjs'
import { readManual } from '../scripts/manual.mjs'
import { overviewRole } from '../scripts/overview-templates.mjs'
import { portalReferences } from '../host/references.mjs'

export async function testOverviewAccessibility(browser, portal) {
  const refs = portalReferences('portalTest')
  const manual = readManual().filter((p) => p.pageType === 'overview')
  const overview = readHandbook().pages.filter(overviewRole)
  const problems = []
  let checked = 0
  for (const width of [320, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 840 }, reducedMotion: 'reduce' })
    page.setDefaultTimeout(10000)
    await page.addInitScript({ path: process.env.AXE_PATH ?? join(root, 'node_modules/axe-core/axe.min.js') })
    const inspect = async (name, selector = 'body') => {
      const issues = await page.locator(selector).evaluate(async (el) => {
        await document.fonts.ready
        const result = await window.axe.run(el, {
          iframes: false,
          resultTypes: ['violations'],
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        })
        return result.violations.map((v) => ({
          rule: v.id,
          example: v.nodes[0].target,
          reason: v.nodes[0].failureSummary,
        }))
      })
      checked++
      for (const issue of issues) problems.push({ name, width, ...issue })
    }
    try {
      await page.goto(portal)
      await page.locator('#systeme a').first().waitFor()
      await inspect('Start')
      await page.getByRole('button', { name: /^Suchen/ }).click()
      await page.getByRole('searchbox').fill('Gesamtsumme')
      await page.locator('.hits a').first().waitFor()
      if (width === 320) await page.locator('.filters-toggle').click()
      await inspect('Suche', 'dialog')
      for (const item of manual) {
        await page.goto(portal + '?path=' + item.path)
        await page.locator('#manual-title').waitFor()
        await inspect(item.file)
      }
      for (const item of overview) {
        await page.goto(refs.shadcn.url + '/iframe.html?viewMode=docs&id=' + encodeURIComponent(item.docsId))
        await page.locator('article.handbook').waitFor()
        await page.locator('.catalogue-group').evaluateAll((nodes) => nodes.forEach((el) => (el.open = true)))
        if (item.chapterRole === 'pattern') await page.locator('#UX-021 summary').click()
        await inspect(item.file, 'article.handbook')
      }
    } finally {
      await page.close()
    }
  }
  assert.deepEqual(problems, [])
  console.log(checked, 'Prüfungen mit axe · Startseite, Suche und Übersichten bei 320 und 1366 px')
}
