const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const base = 'http://127.0.0.1:3010'
const role = {
  label: 'Auswahl',
  before: 'Aus',
  after: 'An',
  meaning: 'Option gewählt',
  reduced: 'Direkter Wechsel',
}
const timing = { label: 'Abbremsen', duration: 600, x1: 0.2, y1: 0, x2: 0, y2: 1 }
const fixtures = [
  ['roles', { item01: role, item02: { ...role, label: 'Ergebnis', after: 'Gespeichert' } }],
  ['duration', { item01: { ...timing, duration: 150 }, item02: timing, slowFactor: 4 }],
  ['curves', { item01: timing, item02: { ...timing, label: 'Linear', x1: 0, x2: 1 } }],
  ['contact', { duration: 240, offset: 0.5 }],
]
async function check() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.setDefaultTimeout(3500)
    await page.goto(base + '/favicon.ico')
    await page.setContent('<!doctype html><body></body>')
    await page.evaluate(() => {
      window.onmessage = ({ data, origin, source }) => {
        let f = document.querySelector('iframe')
        if (source !== f.contentWindow || origin !== new URL(f.src).origin) return
        if (data.type === 'ready')
          source.postMessage(
            {
              protocol: 'arve-extension',
              version: 1,
              type: 'init',
              instanceId: 'probe',
              props: JSON.parse(f.dataset.props),
            },
            origin,
          )
        if (data.type === 'height' && data.instanceId === 'probe') f.height = data.height
      }
    })
    for (const [id, props] of process.argv[2]
      ? require(process.argv[2])
          .content.filter((b) => b.entryId)
          .map((b) => [b.entryId, b.props])
      : fixtures) {
      const pkg = id === 'contact' ? 'shadcn-contact' : 'motion-lab'
      const url = require('../../extension-packages/dev.arve.' + pkg + '/1.0.0/manifest.json').entries.find(
        (x) => x.id === id,
      ).renderUrl
      await page.evaluate(
        ({ url, props }) => {
          const f = document.createElement('iframe')
          f.width = 532
          f.height = 240
          f.sandbox = 'allow-scripts allow-same-origin allow-forms'
          f.dataset.props = JSON.stringify(props)
          f.src = url
          document.body.replaceChildren(f)
        },
        { url, props },
      )
      await page.waitForSelector('iframe')
      const f = page.frames()[1]
      await f.locator('button').first().waitFor()
      const button = (name) => f.getByRole('button', { name, exact: true })
      for (const w of [290, 532]) {
        await page.locator('iframe').evaluate((e, w) => (e.width = w), w)
        await page.waitForTimeout(180)
        assert(
          await f.evaluate(
            () =>
              document.body.scrollWidth <= innerWidth &&
              Math.abs(document.getElementById('root').offsetHeight - innerHeight) < 2,
          ),
          id + ' width ' + w,
        )
        if (process.env.SNAP)
          await page.locator('iframe').screenshot({ path: '/tmp/motion-' + id + '-' + w + '.png' })
      }
      if (id === 'roles') {
        for (const b of await f.locator('button').all()) {
          await b.press('Space')
          assert.equal(await b.getAttribute('aria-pressed'), 'true')
        }
      } else if (id === 'contact') {
        const toggle = f.locator('[data-slot=collapsible-trigger],button[aria-expanded]').first()
        await toggle.press('Enter')
        await f.getByText('alex@example.org').waitFor()
        assert(await toggle.evaluate((b) => document.activeElement === b))
        await f.getByRole('checkbox').last().click()
        await f.locator('.info p').waitFor()
        await toggle.click()
        await f.getByRole('checkbox').first().click()
        await toggle.click()
        assert.equal(await f.locator('.info').evaluate((e) => getComputedStyle(e).animationName), 'none')
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await f.getByText('Ohne Bewegung (System)').waitFor()
        assert(await f.getByRole('checkbox').first().isDisabled())
        await page.emulateMedia({ reducedMotion: 'no-preference' })
      } else {
        await f.locator('input').check()
        await button('Start').click()
        await button('Pause').click()
        assert(await f.evaluate(() => document.getAnimations().some((a) => a.playState === 'paused')))
        await button('Weiter').click()
        await button('Start').click()
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await f.getByText(/Direkt am Ziel/).waitFor()
        assert.equal(await f.evaluate(() => document.getAnimations().length), 0)
        await button('Zurücksetzen').click()
        await button('Start').click()
        await f.getByText(/Direkt am Ziel/).waitFor()
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await button('Zurücksetzen').click()
        await f.locator('input').uncheck()
        await button('Start').click()
        await f.getByText('Am Ziel', { exact: true }).waitFor()
        if (id === 'curves') {
          await f.locator('summary').click()
          await f.locator('code').first().waitFor()
        }
      }
      console.log(id, 'ok')
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
check()
