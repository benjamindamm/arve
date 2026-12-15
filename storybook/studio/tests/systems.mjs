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
    await ui.getByRole('combobox', { name: 'Struktur' }).selectOption(profile)
    await button('Anlegen').click()
    await ui.getByRole('main').getByText(id, { exact: true }).waitFor()
    from = id
    const adapter = studio.systems.get(id).adapter
    const output = buildSystem(adapter.resolve(), undefined, join(home, 'isolated'))
    const entries = json(join(output, 'index.json')).entries
    assert.equal(Object.keys(entries).length, profile === 'empty' ? 6 : 11)
    assert(!JSON.stringify(entries).match(/shadcn|editorial|studio|private/))
    const s = serve(output, port + 2, '/library/')
    try {
      const page = await browser.newPage()
      page.setDefaultTimeout(9000)
      await page.goto('http://127.0.0.1:' + (port + 2) + '/library/?path=/docs/handbuch-start--handbuch')
      const f = page.frameLocator('iframe#storybook-preview-iframe')
      await f.locator('[data-page=' + id + '-home]').waitFor()
      await f
        .getByRole('link', { name: /Komponenten/ })
        .first()
        .click()
      await f.locator('[data-page=' + id + '-component]').waitFor()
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
