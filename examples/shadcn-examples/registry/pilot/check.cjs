const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const entries = require('../../../../extension-packages/dev.arve.shadcn-examples/2.1.0/manifest.json').entries
async function check() {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const p = await b.newPage()
    p.setDefaultTimeout(2500)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    const ui = p.locator('.compare')
    for (const { id, renderUrl } of entries) {
      await p.goto(renderUrl)
      await p.locator('#live').waitFor()
      while (await p.locator('details:not([open]) summary').count())
        await p.locator('details:not([open]) summary').first().click()
      await p.evaluate(() => document.fonts.ready)
      for (const width of [290, 540]) {
        await p.setViewportSize({ width, height: 950 })
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + ' overflow')
        if (process.env.SNAP) await p.screenshot({ path: '/tmp/' + id + width + '.png', fullPage: true })
      }
      if (id === 'button') {
        const btn = ui.first().getByRole('button')
        assert.equal(await btn.count(), 6)
        await btn.first().hover()
        await ui.first().locator('summary').focus()
        await p.keyboard.press('Tab')
        assert(await btn.first().evaluate((e) => e.matches(':focus-visible')))
        await p.keyboard.press('Space')
        assert.match(await p.locator('section:last-child [role=status]').last().innerText(), /Speichern/)
        assert(await ui.last().getByRole('button').last().isDisabled())
        assert.deepEqual(
          await ui
            .nth(1)
            .getByRole('button')
            .evaluateAll((es) => es.map((e) => e.offsetHeight)),
          [24, 24, 28, 28, 32, 32, 36, 36],
        )
      }
      if (id === 'input') {
        await ui.locator('#project-2').fill('Winterplanung')
        assert.equal(await ui.locator('#duplicate').count(), 0)
        assert(await ui.locator('#project-3').isDisabled())
      }
      if (id === 'checkbox') {
        const boxes = ui.getByRole('checkbox')
        const all = boxes.nth(2)
        assert.equal(await all.getAttribute('aria-checked'), 'mixed')
        await all.press('Space')
        assert(await boxes.nth(4).isChecked())
        await boxes.nth(3).click()
        assert.equal(await all.getAttribute('aria-checked'), 'mixed')
        await boxes.nth(5).click()
        assert.equal(await ui.locator('#missing').count(), 0)
        assert(await boxes.last().isDisabled())
      }
      if (id === 'select') {
        const triggers = ui.locator('[data-slot=select-trigger]')
        const one = triggers.first()
        await one.click()
        await p.keyboard.press('ArrowDown')
        await p.keyboard.press('Escape')
        assert.equal(await one.innerText(), 'Post')
        await one.press('Enter')
        await p.keyboard.press('ArrowDown')
        await p.keyboard.press('Enter')
        assert.equal(await one.innerText(), 'Express')
        await triggers.nth(2).click()
        await p.getByRole('option', { name: 'Kurier' }).click()
        await p.keyboard.press('Escape')
        assert.match(await triggers.nth(2).innerText(), /Kurier/)
        await triggers.nth(4).press('Enter')
        await p.keyboard.press('ArrowDown')
        await p.keyboard.press('Enter')
        assert.equal(await triggers.nth(4).innerText(), 'Post')
        assert(await triggers.last().isDisabled())
      }
      console.log(id, 'ok')
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
}
check()
