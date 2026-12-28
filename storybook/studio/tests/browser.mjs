import { reviewLayout, viewMode, tool } from './controls.mjs'
import { chromium } from 'playwright'
import { strict as assert } from 'node:assert'
import { mkdtempSync, readFileSync, rmSync, appendFileSync, readdirSync } from 'node:fs'
import { once } from 'node:events'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { demoStudio } from '../demo.mjs'
import { studioServer } from '../server/http.mjs'
import { root } from '../../scripts/paths.mjs'
import { png } from './helpers.mjs'
import { hash } from '../server/files.mjs'

const renderer = (folder) =>
  JSON.parse(readFileSync(join(root, 'dist', folder, 'renderer.json'), 'utf8')).version
assert.match(renderer('studio'), /^[a-f0-9]{64}$/)
assert.equal(renderer('studio'), renderer('studio-core'), 'The optional editor must not change a preview')

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const home = mkdtempSync(join(tmpdir(), 'studio-browser-'))
const port = Number(process.env.TEST_STUDIO_PORT ?? 6706)
const origin = 'http://127.0.0.1:' + port
const errors = []
const metrics = { navigation: [], save: [], input: [] }
const marker = 'PRIVAT-' + Date.now()
const button = 'shadcn-button'
const file = 'komponenten/button.md'

async function measured(type, fn) {
  const time = performance.now()
  await fn()
  metrics[type].push(Math.round(performance.now() - time))
}

async function checkStatus(page, state, name, color) {
  const app = page.locator('.app[data-status=' + state + ']')
  await app.waitFor()
  assert.equal(await app.locator('.page-heading .status').innerText(), name)
  const current = app.locator('#tree .draft-page[aria-current=page]').first()
  await current.waitFor()
  const dot = current.locator('.dot')
  const frame = await app.evaluate((el) => {
    const pseudo = getComputedStyle(el, '::after')
    return [pseudo.content, pseudo.borderLeftWidth, pseudo.borderLeftColor, pseudo.pointerEvents]
  })
  if (state === 'checked') {
    assert.equal(frame[0], 'none')
    assert.equal(await dot.count(), 0)
    assert.equal(
      await app.locator('.page-heading .status').evaluate((el) => getComputedStyle(el).color),
      color,
    )
  } else {
    assert.deepEqual(frame.slice(1), ['4px', color, 'none'])
    assert.equal(await dot.getAttribute('aria-label'), 'Redaktion · ' + name)
    assert.equal(await dot.evaluate((el) => getComputedStyle(el).backgroundColor), color)
  }
}

async function phase(editor, test) {
  const path = join(root, 'dist', editor ? 'studio' : 'studio-core')
  const { studio, libraryServer } = await demoStudio({
    home: join(home, editor ? 'edit' : 'core'),
    editor,
    renderer: renderer(editor ? 'studio' : 'studio-core'),
    port,
  })
  const server = studioServer({ studio, origin, demo: true, publicDir: path }).listen(port, '127.0.0.1')
  await once(server, 'listening')
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 920 }, hasTouch: true })
  const page = await ctx.newPage()
  page.setDefaultTimeout(15000)
  const buttonByName = (name, scope = page) => scope.getByRole('button', { name, exact: true })
  const click = (name, scope) => buttonByName(name, scope).click()
  const wait = async () => page.locator('.app[aria-busy=false]').waitFor()
  const go = async (name) => {
    await click(name)
    await wait()
  }
  const frame = (side) => page.frameLocator('.canvas[data-side=' + side + '] > iframe')
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (!r.ok() && r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  try {
    await page.goto(origin)
    await frame('incoming')
      .locator('[data-page=' + button + ']')
      .waitFor()
    const draft = Object.values(studio.data.drafts)[0]
    const sys = studio.systems.get('shadcn')
    await test({ page, click, buttonByName, wait, go, frame, draft, sys, studio })
    assert.deepEqual(errors, [])
  } catch (e) {
    console.error(
      'Browserprüfung',
      e.message,
      '·',
      errors,
      (await page.locator('body').innerText()).slice(-850),
    )
    if (process.env.STUDIO_TEST_SHOT) await page.screenshot({ path: process.env.STUDIO_TEST_SHOT })
    throw e
  } finally {
    await ctx.close()
    await Promise.all([server, libraryServer].map((s) => new Promise((resolve) => s.close(resolve))))
    await studio.queue
    studio.close()
  }
}
try {
  await phase(false, async ({ page, frame, click, wait }) => {
    assert.equal(
      await page.getByRole('button', { name: 'Handbuch', exact: true }).getAttribute('aria-expanded'),
      'false',
    )
    await click('Handbuch')
    await page.locator('#tree [data-page="shadcn-uebersicht"]').click()
    await wait()
    await viewMode(page, 'Vergleich')
    for (const side of ['target', 'incoming']) {
      const home = frame(side).locator('[data-template="arve.system-home@1.0.0"]')
      await home.waitFor()
      assert.equal(await home.locator('.home-tasks h3 svg').count(), 3)
      assert.equal(await home.locator('.home-topics a').count(), 5)
      assert(await home.evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    }
    await viewMode(page, 'Ergebnis')
    const start = frame('result').locator('.home-topics')
    const symbol = frame('result').locator('#home-flow h3 svg')
    await symbol.evaluate((el) => el.removeAttribute('data-icon'))
    await page.getByText(/Prüfe das Icon für „Einen Ablauf prüfen“/).waitFor()
    await symbol.evaluate((el) => el.setAttribute('data-icon', 'flow'))
    await page.getByText(/Übersicht unvollständig/).waitFor({ state: 'detached' })
    const icon = start.locator('svg').first()
    await icon.waitFor()
    const iconName = await icon.getAttribute('data-icon')
    await icon.evaluate((el) => el.removeAttribute('data-icon'))
    await page.getByText(/Übersicht unvollständig.*Prüfe das Icon/).waitFor()
    await icon.evaluate((el, name) => el.setAttribute('data-icon', name), iconName)
    await page.getByText(/Übersicht unvollständig/).waitFor({ state: 'detached' })
    await start
      .locator('a')
      .first()
      .evaluate((el) => el.removeAttribute('href'))
    await page.getByText(/Prüfe das Ziel für „Grundlagen“/).waitFor()
    await page.locator('.nav-item[data-page="shadcn-grundlagen"]').click()
    await wait()
    await viewMode(page, 'Vergleich')
    for (const side of ['target', 'incoming']) {
      const article = frame(side).locator('[data-page="shadcn-grundlagen"]')
      await article.waitFor()
      assert.equal(await article.locator('a.fo-card > .fo-preview').count(), 8)
      assert.match(await article.locator('a.fo-card').nth(5).getAttribute('href'), /animation--handbuch$/)
    }
    await viewMode(page, 'Ergebnis')
    const cards = frame('result').locator('.handbook > .fo-grid > .fo-card')
    await cards.last().waitFor()
    const issue = page.getByText(/Grundlagenübersicht unvollständig/)
    assert.equal(await issue.count(), 0)
    const first = cards.first()
    const href = await first.getAttribute('href')
    await first.evaluate((el) => el.removeAttribute('href'))
    await page.getByText(/Prüfe das Ziel für „Farbe“/).waitFor()
    await first.evaluate((el, value) => el.setAttribute('href', value), href)
    await issue.waitFor({ state: 'detached' })
    await first.locator('.fo-preview').evaluate((el) => el.remove())
    await page.getByText(/Prüfe die Vorschau für „Farbe“/).waitFor()
    await cards.first().evaluate((el) => el.remove())
    await page.getByText(/7 von 8 Themen sichtbar/).waitFor()
  })
  await phase(false, async ({ page, click, buttonByName, wait, go, frame, draft, sys, studio }) => {
    const target = sys.adapter.target()
    assert(!readdirSync(join(root, 'dist/studio-core/assets')).some((f) => /^Editor-/.test(f)))
    assert.equal(await buttonByName('Korrigieren').count(), 0)
    await checkStatus(page, 'review', 'Im Review', 'rgb(33, 97, 140)')
    await viewMode(page, 'Original')
    await checkStatus(page, 'unassigned', 'Nicht eingeordnet', 'rgb(115, 115, 115)')
    await viewMode(page, 'Vergleich')
    await frame('incoming').locator('[data-state=ready]').first().waitFor()
    const example = frame('incoming').frameLocator('iframe[title="PDF vorbereiten"]')
    await example.getByText('PDF vorbereiten', { exact: true }).first().click()
    await click('Navigation')
    assert(!(await page.locator('#tree').count()))
    assert.equal(
      await page.locator('.app').evaluate((el) => getComputedStyle(el, '::after').borderTopWidth),
      '4px',
    )
    await click('Navigation')
    await tool(page, 'Bilder')
    assert.equal(await page.locator('.media-compare figure img').count(), 2)
    await click('Bereich schliessen')
    await tool(page, 'Änderungen')
    assert.equal(await page.locator('.delta[open]').count(), 0)
    await page.getByText('Fassungen im Detail').click()
    await page.locator('.delta .plus').waitFor()
    await page.locator('.change').filter({ hasText: 'button.png' }).locator('.option').click()
    const original = page.getByRole('radio', { name: 'Original behalten' })
    await original.click()
    await wait()
    assert(await original.isChecked())
    await click('Bereich schliessen')
    await viewMode(page, 'Ergebnis')
    assert(
      (await frame('result')
        .getByText(/Ein Button löst eine Aktion/)
        .count()) ||
        (await frame('result')
          .locator('#usage')
          .waitFor()
          .then(() => true)),
    )
    await tool(page, 'Meine Notizen')
    await page.getByLabel('Meine Notizen', { exact: true }).filter({ visible: true }).last().fill(marker)
    await page.getByText('Persönliche Notiz gesichert').waitFor()
    await click('Bereich schliessen')
    await tool(page, 'Gespräch')
    await page.getByText('Agentenhinweis', { exact: false }).first().waitFor()
    await click('Bereich schliessen')
    const query = page.getByRole('searchbox', { name: 'Suchbegriff' })
    await page.keyboard.press('Control+k')
    await query.fill('Wie bestätige ich das Löschen?')
    await page.locator('.results .option').first().filter({ hasText: 'Alert Dialog' }).waitFor()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    for (const width of [320, 390, 640, 820, 1024, 1440]) {
      await page.setViewportSize({ width, height: width < 800 ? 812 : 880 })
      await viewMode(page, 'Vergleich')
      await page.waitForTimeout(250)
      const info = await page.evaluate(() => ({
        width: document.body.scrollWidth,
        content: document.documentElement.scrollWidth,
        direction: getComputedStyle(document.querySelector('.panes')).flexDirection,
      }))
      assert(info.width <= width && info.content <= width, JSON.stringify(info))
      assert.equal(info.direction, width < 700 ? 'column' : 'row')
      const anchors = await reviewLayout(page)
      if (width === 320) {
        await buttonByName('Nächste Änderung').tap()
        assert.deepEqual(await reviewLayout(page), anchors)
        await buttonByName(/^Änderungen · /).tap()
        const control = await buttonByName('Klären').boundingBox()
        assert(control.width >= 40 && control.height >= 40)
        await click('Bereich schliessen')
      }
    }
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 640,
      height: 450,
      deviceScaleFactor: 2,
      mobile: false,
    })
    await page.waitForFunction(() => innerWidth === 640)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 640)
    await buttonByName('Navigation').focus()
    await page.keyboard.press('Enter')
    await page.locator('#tree').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('#tree').waitFor({ state: 'hidden' })
    await cdp.send('Emulation.clearDeviceMetricsOverride')
    await page.setViewportSize({ width: 1440, height: 880 })
    await page.locator('#tree').waitFor()
    const ax = await cdp.send('Accessibility.getFullAXTree')
    assert(ax.nodes.some((n) => n.name?.value === 'Redaktion · Im Review'))
    await viewMode(page, 'Ergebnis')
    await frame('result').locator('article').waitFor()
    assert.equal(await original.count(), 0)
    await click('Freigeben')
    await page.getByLabel('Ich habe das Ergebnis geprüft.').check()
    await go('Seite freigeben')
    await checkStatus(page, 'checked', 'Geprüft', 'rgb(25, 111, 61)')
    assert.equal(sys.adapter.target().stamp, target.stamp)
    await measured('navigation', async () => {
      await click('Nächste Seite')
      await frame('incoming').locator('[data-page=shadcn-abstaende]').waitFor()
    })
    await viewMode(page, 'Ergebnis')
    await frame('result').locator('article').waitFor()
    await checkStatus(page, 'draft', 'Entwurf', 'rgb(115, 115, 115)')
    assert.equal(await original.count(), 0)
    await click('Freigeben')
    await page.getByLabel('Ich habe das Ergebnis geprüft.').check()
    await measured('save', () => go('Seite freigeben'))
    await click('Übernehmen')
    await click('Übernehmen', page.getByRole('dialog'))
    await wait()
    await page.getByText('Übernommen', { exact: false }).first().waitFor()
    const after = sys.adapter.target()
    assert.notEqual(after.stamp, target.stamp)
    assert.equal(hash(target.files.get('assets/button.png')), hash(after.files.get('assets/button.png')))
    assert(after.files.get(file).includes('Ein Button löst eine Aktion'))
    assert(!after.files.get(file).includes(marker))
    assert(!readFileSync(join(root, 'dist/shadcn/index.json')).includes(marker))
    assert.equal(studio.data.drafts[draft.id].state, 'integrated')
    console.log(
      'Kern · Oberfläche, Vergleich, Bilder, Tastatur, Status, Suche, Notizen, zwei Freigaben und selektive Übernahme OK',
    )
  })
  await phase(true, async ({ page, click, go, frame, draft, sys, wait }) => {
    await click('Korrigieren')
    assert.equal(await page.locator('.resolve').count(), 0)
    const field = page.getByRole('textbox', { name: 'Text korrigieren' })
    await field.click()
    await page.keyboard.press('Control+End')
    await measured('input', () => page.keyboard.insertText(' ' + marker))
    await frame('incoming').getByText(marker, { exact: false }).waitFor()
    await click('Rückgängig')
    await frame('incoming').getByText(marker, { exact: false }).waitFor({ state: 'detached' })
    await click('Wiederholen')
    await frame('incoming').getByText(marker, { exact: false }).waitFor()
    await page.getByText('Persönlich zwischengesichert').waitFor()
    await page.reload()
    await frame('incoming').locator('article').waitFor()
    assert.equal(await frame('incoming').getByText(marker, { exact: false }).count(), 0)
    await click('Korrigieren')
    await click('Text weiterbearbeiten')
    await frame('incoming').getByText(marker, { exact: false }).waitFor()
    await measured('save', () => go('Im Entwurf speichern'))
    await click('Bild hinzufügen')
    await page
      .locator('input[type=file]')
      .setInputFiles({ name: 'picture.png', mimeType: 'image/png', buffer: png })
    await page.getByLabel('Alternativtext').fill('Beispielpunkt')
    await page.getByLabel('Bildquelle und Urheber').fill('Studio Test')
    await page.getByLabel('Die Nutzungsrechte sind geklärt').check()
    await go('Im Entwurf speichern')
    await frame('incoming').getByAltText('Beispielpunkt').waitFor()
    assert(!readFileSync(join(draft.folder, file)).includes(marker))
    assert(!sys.adapter.target().files.get(file).includes(marker))
    await page.reload()
    await frame('incoming').getByAltText('Beispielpunkt').waitFor()
    await frame('incoming').getByText(marker, { exact: false }).waitFor()
    appendFileSync(join(draft.folder, file), '\n\nAktualisierung aus externem Werkzeug\n')
    await click('Weitere Optionen')
    await page.getByRole('menuitem', { name: 'Aktualisieren' }).click()
    await wait()
    await frame('incoming').getByText('Aktualisierung aus externem Werkzeug').waitFor()
    await viewMode(page, 'Ergebnis')
    await tool(page, 'Weitere Aktionen')
    await click('Änderungen anfordern')
    await page.getByLabel('Was soll sich ändern?').fill('Bitte das neue Motiv prüfen.')
    await click('Änderungen anfordern', page.getByRole('dialog'))
    await wait()
    await checkStatus(page, 'clarify', 'Zu klären', 'rgb(156, 100, 12)')
    console.log(
      'Basiseditor · Live-Vorschau, Rückgängig, Wiederholen, Upload, Wiederaufnahme und externe Änderung OK',
    )
  })
  console.log('Lokale Stichproben in ms', JSON.stringify(metrics))
} finally {
  await browser.close()
  rmSync(home, { recursive: true, force: true })
}
