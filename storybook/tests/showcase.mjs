import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { reviewLayout, viewMode } from '../studio/tests/controls.mjs'

// Exercise the real Studio components on the public, offline data set.
export async function showcase(ctx, url, { mobile = false } = {}) {
  const page = await ctx.newPage()
  const unexpected = []
  page.on('request', (request) => {
    if (request.method() !== 'GET' || !request.url().startsWith(url)) unexpected.push(request.url())
  })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const original = page.getByRole('radio', { name: 'Original behalten' })
  const choose = page.getByRole('radio', { name: 'Entwurf wählen' })
  const frame = (side) => page.frameLocator('.canvas[data-side="' + side + '"] > iframe')
  const example = (side) => frame(side).frameLocator('iframe[title="Beispiel ausprobieren"]')
  const resultButton = example('result').getByRole('button', { name: 'Datei löschen', exact: true })
  const fits = async () => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    for (const target of [button('Demo neu starten'), button('Ergebnis prüfen')]) {
      if (!(await target.count())) continue
      const box = await target.boundingBox()
      assert(box && box.x >= 0 && box.x + box.width <= page.viewportSize().width + 1)
      assert(box.y >= 0 && box.y + box.height <= page.viewportSize().height + 1)
      if (mobile) assert(box.height >= 40)
    }
  }
  try {
    await page.addInitScript({ path: fileURLToPath(import.meta.resolve('axe-core/axe.min.js')) })
    if (mobile) await page.setViewportSize({ width: 320, height: 568 })
    await page.goto(url)
    await frame('incoming')
      .getByText(/Nenne die Datei im Titel/)
      .waitFor()
    await frame('target')
      .getByText(/Nenne die Datei im Text/)
      .waitFor()
    assert.equal(await page.getByRole('button', { name: 'Korrigieren' }).count(), 0)
    assert.equal(await button('Ergebnis prüfen').count(), 0)
    assert.equal(await button('Freigeben').count(), 0)
    await fits()
    async function stableComparison() {
      const anchors = await reviewLayout(page)
      await original.click()
      await page.getByText('Prüfe Änderung 2').waitFor()
      assert(await original.isChecked())
      assert.deepEqual(await reviewLayout(page), anchors)
      await choose.click()
      assert(await choose.isChecked())
      assert.deepEqual(await reviewLayout(page), anchors)
      await button('Nächste Änderung').click()
      await button(/2 \/ 2/).waitFor()
      assert.deepEqual(await reviewLayout(page), anchors)
      await button('Demo neu starten').click()
      await choose.waitFor()
    }
    const issues = await page.evaluate(async () => {
      const audit = await window.axe.run(document, {
        iframes: false,
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      })
      return audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
    })
    assert.deepEqual(issues, [])
    if (mobile) {
      for (const side of ['target', 'incoming']) {
        const rule = frame(side)
          .getByText(/Nenne die Datei/)
          .first()
        const box = await rule.boundingBox()
        assert(box && box.y >= 0 && box.y + box.height <= page.viewportSize().height, side)
        assert(
          await rule.evaluate((el) => {
            const rect = el.getBoundingClientRect()
            return rect.top >= 0 && rect.bottom <= innerHeight
          }),
          side,
        )
      }
      await stableComparison()
      for (const [width, height] of [
        [320, 708],
        [360, 640],
        [375, 667],
        [430, 320],
        [568, 320],
        [667, 375],
        [390, 844],
      ]) {
        await page.setViewportSize({ width, height })
        await fits()
        await stableComparison()
        if (height <= 375) {
          const preview = await page.locator('.canvas[data-side=incoming] > iframe').boundingBox()
          assert(preview.height >= 100, JSON.stringify(preview))
          await button('Ansicht · Vergleich').click()
          await page.getByRole('menuitem', { name: 'Getrennt scrollen' }).waitFor()
          const menu = page.getByRole('menu', { name: 'Ansicht · Vergleich' })
          assert(await menu.evaluate((el) => el.scrollHeight <= el.clientHeight + 1))
          await page.keyboard.press('Escape')
          await menu.waitFor({ state: 'hidden' })
        }
      }
    } else await stableComparison()
    await button('So geht’s · Hilfe zur Demo').click()
    await page.getByRole('dialog', { name: 'Studio ausprobieren' }).waitFor()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    if (mobile) {
      await page.setViewportSize({ width: 390, height: 844 })
      await fits()
    } else {
      await viewMode(page, 'Ergebnis')
      await frame('result').locator('article').waitFor()
      assert.equal(await button('Freigeben').count(), 0)
      assert.equal(await choose.count(), 0)
      await button('Vergleich').click()
      await viewMode(page, 'Basis')
      await frame('base')
        .getByText(/Frage vor dem Löschen/)
        .waitFor()
      await button('Vergleich').click()
      await button('Ansicht · Vergleich').focus()
      await page.keyboard.press('Tab')
      assert(await original.evaluate((el) => el === document.activeElement))
      await page.keyboard.press('Space')
      await page.getByText(/Prüfe Änderung 2/).waitFor()
      await button('Ergebnis prüfen').click()
      await button('Freigeben').click()
      await page
        .getByRole('dialog')
        .getByText(/Prüfe Änderung 2/)
        .waitFor()
      await page.keyboard.press('Escape')
      await button('Vergleich').click()
      await button('Nächste Änderung').click()
      await original.click()
      await page.getByText('Keine Änderung').waitFor()
      await button('Demo neu starten').click()
      await button(/^Änderungen · /).click()
      await button('Alle auswählen').click()
      await button('Bereich schliessen').click()
      await page.getByText('Vorschlag vorbereiten', { exact: true }).waitFor({ state: 'hidden' })
      await button('Demo neu starten').click()
    }
    await choose.press('Space')
    await fits()
    await button(/^Änderungen · /).click()
    await button('Auswahl zurücknehmen').click()
    await button('Bereich schliessen').click()
    assert.equal(await button('Ergebnis prüfen').count(), 0)
    await choose.press('Space')
    await button('Ergebnis prüfen').click()
    assert.equal(await choose.count(), 0)
    assert.equal(await original.count(), 0)
    await resultButton.click()
    await example('result').getByText('Löschen bestätigt').waitFor()
    await example('result').getByRole('button', { name: 'Erneut ausprobieren' }).click()
    await resultButton.waitFor()
    await button('Freigeben').click()
    assert(await button('Seite freigeben').isDisabled())
    await page.getByRole('checkbox').check()
    await button('Seite freigeben').click()
    assert.equal(await choose.count(), 0)
    await button('Vergleich').click()
    await reviewLayout(page)
    await button('Vorschlag vorbereiten').click()
    await page.getByRole('dialog', { name: 'Vorschlag vorbereitet' }).waitFor()
    await button('Noch einmal ausprobieren').click()
    await choose.waitFor()
    await choose.click()
    await page.reload()
    await choose.waitFor()
    assert(!(await choose.isChecked()))
    const state = await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])
    assert.deepEqual(state, [0, 0, ''])
    assert.deepEqual(unexpected, [])
    console.log(
      'Studio-Demo ·',
      mobile ? '320 und 390 px' : 'Desktop',
      'Vergleich, Beispiel, Freigabe, Neustart ohne Übertragung',
    )
  } finally {
    await page.close()
  }
}
