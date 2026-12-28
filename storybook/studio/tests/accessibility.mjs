import { viewMode, tool } from './controls.mjs'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { join } from 'node:path'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { chromium } from 'playwright'
import { root } from '../../scripts/paths.mjs'
import { demoStudio } from '../demo.mjs'
import { studioServer } from '../server/http.mjs'

const work = mkdtempSync(join(tmpdir(), 'arve-a11y-'))
const port = Number(process.env.TEST_STUDIO_PORT ?? 6840)
const origin = 'http://127.0.0.1:' + port
const { studio, libraryServer } = await demoStudio({ home: work, editor: true, port })
const service = studioServer({ studio, origin, publicDir: join(root, 'dist/studio'), demo: true }).listen(
  port,
  '127.0.0.1',
)
await once(service, 'listening')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const problems = []
let checked = 0
try {
  const page = await browser.newPage({ viewport: { width: 1376, height: 850 } })
  page.setDefaultTimeout(10000)
  await page.addInitScript({ path: process.env.AXE_PATH ?? join(root, 'node_modules/axe-core/axe.min.js') })
  const click = (name) => page.getByRole('button', { name, exact: true }).click()
  const inspect = async (scope, name) => {
    const result = await scope.evaluate(async () => {
      const audit = await window.axe.run(document, {
        iframes: false,
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      })
      return audit.violations.map((v) => ({
        rule: v.id,
        count: v.nodes.length,
        examples: v.nodes.slice(0, 2).map((node) => [node.target.join(' '), node.failureSummary]),
      }))
    })
    checked++
    for (const issue of result) problems.push({ name, ...issue })
  }
  await page.goto(origin)
  const frame = page.frameLocator('.canvas[data-side=incoming] > iframe')
  await frame.locator('article[data-page="shadcn-button"]').waitFor()
  await page.locator('.app[aria-busy=false]').waitFor()
  await inspect(page, 'Vergleich')
  await inspect(
    page.frames().find((f) => f.url().startsWith(origin + '/preview.html')),
    'Button-Vorschau',
  )
  await page.getByRole('button', { name: /^Suchen / }).click()
  await page.getByRole('searchbox').fill('Button')
  await page.locator('.results .option').first().waitFor()
  await inspect(page, 'Suche')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /^Ansicht · / }).press('Enter')
  await page.locator('[role=menuitem]:focus').waitFor()
  await page.keyboard.press('ArrowDown')
  await page.getByRole('menuitem', { name: 'Original' }).and(page.locator(':focus')).waitFor()
  await inspect(page, 'Ansichtsmenü')
  await page.keyboard.press('Escape')
  await page.locator('.view-trigger:focus').waitFor()
  await click('Werkzeuge')
  await page.getByRole('menuitem', { name: 'Weitere Aktionen' }).waitFor()
  await inspect(page, 'Werkzeuge')
  await page.keyboard.press('Escape')
  await tool(page, 'Gespräch')
  await inspect(page, 'Gespräch')
  await tool(page, 'Meine Notizen')
  await inspect(page, 'Notizen')
  await tool(page, 'Bilder')
  await inspect(page, 'Bilder')
  await click('Korrigieren')
  await page.getByRole('textbox', { name: 'Text korrigieren' }).waitFor()
  await inspect(page, 'Editor')
  await click('Bild hinzufügen')
  await inspect(page, 'Upload')
  await click('Editor schliessen')
  await click('Ergebnis prüfen')
  await click('Freigeben')
  await inspect(page, 'Freigabe')
  await page.keyboard.press('Escape')
  await page.setViewportSize({ width: 320, height: 760 })
  await viewMode(page, 'Vergleich')
  await inspect(page, 'Vergleich mobil')
  await click('Weitere Optionen')
  await inspect(page, 'Kopfmenü mobil')
  await page.getByRole('menuitem', { name: /Profil und Zugänge/ }).click()
  await page.getByRole('dialog', { name: 'Mein Zugang' }).waitFor()
  await page.keyboard.press('Escape')
  await click('Weitere Optionen')
  await page.getByRole('menuitem', { name: 'Design-Systeme' }).click()
  await page.getByRole('dialog', { name: 'Design-Systeme' }).waitFor()
  await page.keyboard.press('Escape')
  await click('Navigation')
  await inspect(page, 'Navigation mobil')
  await click('Alle Entwürfe')
  await page.locator('.dashboard').waitFor()
  await inspect(page, 'Entwürfe mobil')
  await click('Filter')
  await inspect(page, 'Filter mobil')
  const status = page.getByRole('combobox', { name: 'Status' })
  await status.selectOption({ index: 1 })
  await page.getByRole('button', { name: 'Zurücksetzen', exact: true }).click()
  assert.equal(await status.inputValue(), '')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await click('Weitere Optionen')
  await page.getByRole('menuitem', { name: 'Design-Systeme' }).click()
  await click('System anlegen')
  await page.getByRole('dialog', { name: 'Design-System anlegen' }).waitFor()
  await page.getByLabel('Name', { exact: true }).fill('Fjord')
  await page.getByRole('radio', { name: /Mit Beispielseiten/ }).check()
  await inspect(page, 'System anlegen mobil')
  console.log(JSON.stringify({ checked, problems }, null, 2))
  assert.equal(problems.length, 0)
} finally {
  await browser.close()
  service.close()
  libraryServer.close()
  await studio.queue
  studio.close()
  rmSync(work, { recursive: true, force: true })
}
