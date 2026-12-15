const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const root = process.env.EXAMPLE_ORIGIN || 'http://127.0.0.1:3022'
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  })
  try {
    for (const width of [532, 290, 780]) {
      const p = await browser.newPage({ viewport: { width, height: 420 } })
      p.setDefaultTimeout(4000)
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      const shot = async (name) => {
        if (process.env.CAPTURE_DIR)
          await p.screenshot({
            path: process.env.CAPTURE_DIR + '/' + name + width + '.png',
            fullPage: true,
          })
      }
      const open = async (name) => {
        await p.goto(root + '/interaction/1.1.4/index.html?entry=' + name)
        await p.locator('.interaction').waitFor()
        await p.evaluate(() => document.fonts.ready)
        await shot(name)
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          name,
        )
      }
      const key = (k) => p.keyboard.press(k)
      const btn = (name) => p.getByRole('button', { name, exact: true })
      const active = async (locator) =>
        assert(await locator.evaluate((el) => el === document.activeElement))
      const boundary = async (locator) => {
        const border = await locator.evaluate((el) => {
          const css = getComputedStyle(el)
          return [css.borderTopColor, css.borderTopStyle, css.borderTopWidth]
        })
        assert.deepEqual(
          border,
          ['rgb(115, 115, 115)', 'solid', '1px'],
          locator.toString(),
        )
      }
      await open('recognition')
      await boundary(p.locator('#subject'))
      await p.locator('input').fill('Frage')
      await key('Enter')
      assert((await p.locator('[role=status]').innerText()).includes('Frage'))
      await open('states')
      assert.equal(await p.locator('.sample button').count(), 4)
      assert.equal(await p.locator('button:not([inert] *)').count(), 1)
      assert.equal(await p.locator('a:not([inert] *)').count(), 1)
      await key('Tab')
      await active(p.locator('.try-states button'))
      await key('Space')
      assert.equal(await p.locator('[role=status]').innerText(), 'Gespeichert')
      assert.equal(await p.locator('.sample a').count(), 4)
      await key('Tab')
      await active(p.locator('a').last())
      await key('Enter')
      assert(p.url().endsWith('#bericht'))
      await open('focus')
      assert.equal(await p.getByRole('checkbox').count(), 0)
      await key('Tab')
      await active(btn('Fotos'))
      await key('Tab')
      await active(btn('Briefe'))
      await key('Tab')
      await active(btn('Notizen'))
      assert.equal(await btn('Fotos').getAttribute('aria-pressed'), 'true')
      await key('Space')
      assert.equal(await btn('Notizen').getAttribute('aria-pressed'), 'true')
      await key('Shift+Tab')
      await active(btn('Briefe'))
      assert.equal(
        await p.locator('[role=status]').innerText(),
        'Markiert · Fotos, Notizen',
      )
      await p.emulateMedia({ reducedMotion: 'reduce' })
      assert.equal(
        await p
          .locator('.flight')
          .evaluate((el) => getComputedStyle(el).transitionDuration),
        '0s',
      )
      await open('period')
      await boundary(p.getByRole('radio', { name: 'Quartal' }))
      await boundary(btn('Filter zurücksetzen'))
      await p.emulateMedia({ forcedColors: 'active' })
      const selected = async (name) => {
        const radio = p.getByRole('radio', { name, checked: true })
        const dot = radio.locator('[data-slot="radio-group-indicator"] > span')
        assert(
          await dot.evaluate((el) => {
            const bg = getComputedStyle(el).backgroundColor
            return (
              bg !== 'rgba(0, 0, 0, 0)' &&
              bg !== getComputedStyle(document.body).backgroundColor &&
              el.offsetWidth > 0
            )
          }),
          'selected period remains visible',
        )
      }
      await selected('Monat')
      await p.getByRole('radio').first().focus()
      await key('ArrowRight')
      await key('Tab')
      await active(btn('Filter zurücksetzen'))
      await selected('Quartal')
      assert((await p.locator('[role=status]').innerText()).includes('Quartal'))
      await key('Enter')
      assert((await p.locator('[role=status]').innerText()).includes('Monat'))
      await selected('Monat')
      await p.emulateMedia({ forcedColors: 'none' })
      await open('rename')
      const trigger = btn('Name bearbeiten')
      await trigger.click()
      await p.locator('#name').waitFor()
      await p.waitForTimeout(180)
      await shot('dialog')
      await active(p.locator('#name'))
      await boundary(p.locator('#name'))
      await p.locator('#name').fill('Verwerfen')
      await key('Tab')
      await active(btn('Abbrechen'))
      await key('Tab')
      await active(btn('Übernehmen'))
      await key('Tab')
      // Base UI redirects focus from its guard on the next frame.
      await p.locator('#name:focus').waitFor({ timeout: 500 })
      await active(p.locator('#name'))
      await key('Escape')
      await p.waitForTimeout(200)
      await active(trigger)
      assert.equal(await p.locator('.name').innerText(), 'Meine Übersicht')
      await trigger.click()
      await p.locator('#name').fill('   ')
      assert(await btn('Übernehmen').isDisabled())
      const checkInputFocus = async () => {
        assert(
          await p.locator('#name').evaluate((node) => {
            const style = getComputedStyle(node)
            return (
              node === document.activeElement &&
              style.outlineStyle === 'solid' &&
              parseFloat(style.outlineWidth) >= 2
            )
          }),
        )
      }
      await checkInputFocus()
      assert.equal(
        await p.locator('#name').getAttribute('aria-invalid'),
        'true',
      )
      assert.equal(
        await p.locator('#name').getAttribute('aria-describedby'),
        'name-error',
      )
      assert.equal(
        await p.locator('#name-error[role="status"]').innerText(),
        'Gib einen Namen ein.',
      )
      await p.locator('#name').fill('Neu')
      await checkInputFocus()
      assert.equal(await p.locator('#name').getAttribute('aria-invalid'), null)
      assert.equal(
        await p.locator('#name').getAttribute('aria-describedby'),
        null,
      )
      assert.equal(await p.locator('#name-error').textContent(), '')
      await key('Enter')
      await p.waitForTimeout(200)
      await active(trigger)
      assert.equal(await p.locator('.name').innerText(), 'Neu')
      await trigger.click()
      await p.locator('#name').fill('Abbrechen')
      await btn('Abbrechen').click()
      await p.waitForTimeout(200)
      await active(trigger)
      assert.equal(await p.locator('.name').innerText(), 'Neu')
      await open('availability')
      await boundary(p.getByRole('checkbox'))
      const confirm = btn('Angaben bestätigen')
      assert(await confirm.isDisabled())
      await p.getByRole('checkbox').click()
      await confirm.press('Space')
      assert(
        (await p.locator('[role=status]').innerText()).includes('bestätigt'),
      )
      assert(await confirm.isDisabled())
      assert.deepEqual(errors, [])
      await p.close()
      console.log('PASS', width)
    }
  } finally {
    await browser.close()
  }
})()
