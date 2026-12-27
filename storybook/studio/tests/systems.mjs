import { strict as assert } from 'node:assert'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { buildSystem } from '../../scripts/system.mjs'
import { serve } from '../../scripts/preview.mjs'
import { root, json } from '../../scripts/paths.mjs'
import { demoStudio } from '../demo.mjs'
import { studioServer } from '../server/http.mjs'

const home = mkdtempSync(join(tmpdir(), 'arve-studio-systems-'))
const port = Number(process.env.TEST_STUDIO_PORT ?? 6790)
const origin = 'http://127.0.0.1:' + port
const { studio } = await demoStudio({ home, editor: false, port, withLibrary: false })
const server = studioServer({ studio, publicDir: join(root, 'dist/studio-core'), origin, demo: true }).listen(
  port,
  '127.0.0.1',
)
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const ui = await browser.newPage()
  ui.setDefaultTimeout(9000)
  await ui.goto(origin + '/?list')
  const button = (name) => ui.getByRole('button', { name, exact: true })
  async function openSystems() {
    await button('Weitere Optionen').click()
    await ui.getByRole('menuitem', { name: 'Design-Systeme' }).click()
    await ui.getByRole('dialog', { name: 'Design-Systeme' }).waitFor()
  }
  let from = 'shadcn'
  for (const [id, profile] of [
    ['two', 'empty'],
    ['three', 'starter'],
  ]) {
    await openSystems()
    assert.equal(await button(from).getAttribute('aria-current'), 'true')
    await button('System anlegen').click()
    await ui.getByLabel('Name', { exact: true }).fill(id)
    const choice = ui.getByRole('group', { name: 'Womit möchtest du starten?' })
    assert(await choice.getByRole('radio', { name: /Leere Kapitel/ }).isChecked())
    if (profile === 'starter') {
      await ui.setViewportSize({ width: 320, height: 740 })
      await choice.getByRole('radio', { name: /Mit Beispielseiten/ }).check()
      assert(await choice.evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
      await ui.setViewportSize({ width: 1280, height: 720 })
    }
    await button('Anlegen').click()
    await ui.getByRole('main').getByText(id, { exact: true }).waitFor()
    from = id
    const adapter = studio.systems.get(id).adapter
    const output = buildSystem(adapter.resolve(), undefined, join(home, 'isolated'))
    const entries = json(join(output, 'index.json')).entries
    assert.equal(Object.keys(entries).length, profile === 'empty' ? 6 : 15)
    assert(!JSON.stringify(entries).match(/shadcn|editorial|studio|private/))
    const s = serve(output, port + 2, '/library/')
    try {
      const page = await browser.newPage()
      page.setDefaultTimeout(9000)
      await page.goto('http://127.0.0.1:' + (port + 2) + '/library/?path=/docs/handbuch-start--handbuch')
      const f = page.frameLocator('iframe#storybook-preview-iframe')
      const start = f.locator('[data-page=' + id + '-home]')
      await start.waitFor()
      assert.equal(await start.getAttribute('data-template'), 'arve.system-home@1.0.0')
      assert.equal(await start.locator('.home-topics a svg[aria-hidden=true]').count(), 5)
      assert.equal(await start.locator('.home-tasks h3 svg').count(), profile === 'starter' ? 3 : 0)
      assert.equal(await start.locator('.home-references h3 svg').count(), profile === 'starter' ? 2 : 0)
      assert.doesNotMatch(await start.innerText(), /shadcn|Projektpilot/i)
      await start.locator('.home-topics').getByRole('link', { name: 'Layouts' }).click()
      const layout = f.locator('[data-page=' + id + '-layout]')
      await layout.waitFor()
      assert.equal(await layout.getAttribute('data-template'), 'arve.layout-overview@1.0.0')
      assert.equal(await layout.locator('#guide-links a').count(), profile === 'starter' ? 5 : 0)
      assert.equal(await layout.locator('.chapter-pages a').count(), 0)
      if (profile === 'starter') {
        await layout.getByRole('link', { name: /Seitenanordnungen/ }).press('Enter')
        const sub = f.locator('[data-page=three-layout-page-layouts]')
        await sub.waitFor()
        assert.equal(await sub.getAttribute('data-template'), 'arve.layout-overview@1.0.0')
        assert.equal(await sub.locator('.sketch').count(), 4)
        await sub.getByRole('link', { name: 'Vergleich ausprobieren' }).click()
        await f.locator('[data-page=three-layout-examples]').waitFor()
        await f.getByRole('link', { name: 'Anordnungen vergleichen' }).click()
        await sub.waitFor()
        await sub.locator('nav').getByRole('link', { name: 'Layouts' }).click()
        await layout.waitFor()
      }
      await layout.locator('nav a').click()
      await start.waitFor()
      await page.setViewportSize({ width: 320, height: 800 })
      assert(await start.evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
      await page.setViewportSize({ width: 1280, height: 720 })
      await f
        .getByRole('link', { name: /Grundlagen/ })
        .first()
        .click()
      const foundations = f.locator('[data-page=' + id + '-foundation]')
      await foundations.waitFor()
      assert.equal(await foundations.locator('.fo-card > .fo-preview[aria-hidden=true]').count(), 8)
      assert.equal(await foundations.locator('a.fo-card, .fo-card [tabindex], .fo-card h2 span').count(), 0)
      assert.equal(await foundations.locator('.directory a').count(), profile === 'starter' ? 1 : 0)
      await foundations.locator('nav a').click()
      await f.locator('[data-page=' + id + '-home]').waitFor()
      await f
        .getByRole('link', { name: /Komponenten/ })
        .first()
        .click()
      await f.locator('[data-page=' + id + '-component]').waitFor()
      assert.equal(
        await f.locator('article.handbook').getAttribute('data-template'),
        'arve.component-catalogue@1.0.0',
      )
      assert.equal(await f.locator('.catalogue input').count(), 0)
      if (profile === 'starter') {
        await f
          .getByRole('link', { name: /Erste Schritte/ })
          .first()
          .click()
        await f.locator('[data-page=three-component-start]').waitFor()
      }
      console.log(id, await f.locator('article.handbook h1').innerText())
      await page.close()
    } finally {
      s.close()
    }
  }
  await openSystems()
  assert.equal(await button('three').getAttribute('aria-current'), 'true')
  await button('shadcn').click()
  await ui.getByRole('main').getByText('shadcn', { exact: true }).first().waitFor()
  assert.equal(studio.systems.size, 3)
  console.log(
    'Zwei weitere Systeme über die Oberfläche erstellt, mit eigenen Quellen gebaut und in plain Storybook geöffnet.',
  )
} finally {
  await browser.close()
  server.close()
  studio.close()
  rmSync(home, { recursive: true, force: true })
}
