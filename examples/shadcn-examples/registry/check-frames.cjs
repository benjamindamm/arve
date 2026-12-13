const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const pilot = process.env.ARVE_COMPARISONS === '1'
const version = pilot ? '2.1.0' : '2.0.0'
const { entries } = require(`../../../extension-packages/dev.arve.shadcn-examples/${version}/manifest.json`)
const origin = process.env.ARVE_ORIGIN || 'http://127.0.0.1:3010'
const requested = process.argv.slice(2)
const queue = entries.filter((e) => !requested.length || requested.includes(e.id))
const count = queue.length
assert(count > 0)

async function worker(browser) {
  const page = await browser.newPage({ viewport: { width: 420, height: 790 } })
  // Retain the real embedding origin in a disposable browser context.
  await page.goto(new URL('/favicon.ico', origin).href)
  assert.equal(new URL(page.url()).origin, origin)
  await page.setContent('<!doctype html><body></body>')
  await page.evaluate(() => {
    window.addEventListener('message', ({ data, origin, source }) => {
      const iframe = document.querySelector('iframe')
      if (!iframe || source !== iframe.contentWindow || origin !== new URL(iframe.src).origin) return
      if (data?.protocol !== 'arve-extension' || data.version !== 1) return
      if (data.type === 'ready') {
        source.postMessage(
          { protocol: 'arve-extension', version: 1, type: 'init', instanceId: 'probe', props: {} },
          origin,
        )
      }
      if (
        data.type === 'height' &&
        data.instanceId === 'probe' &&
        Number.isFinite(data.height) &&
        data.height >= 32 &&
        data.height <= 20000
      ) {
        iframe.height = data.height
        iframe.dataset.ready = 'true'
      }
    })
  })
  while (queue.length) {
    const { id, renderUrl } = queue.shift()
    await page.evaluate((url) => {
      const iframe = document.createElement('iframe')
      iframe.width = 362
      iframe.height = 240
      iframe.sandbox = 'allow-scripts allow-same-origin allow-forms'
      iframe.src = url
      document.body.replaceChildren(iframe)
    }, renderUrl)
    await page.waitForSelector('iframe[data-ready]')
    const frame = page.frame({ url: renderUrl })
    assert(frame, id)
    await frame.evaluate(() => document.fonts.ready)
    async function settled() {
      await frame.waitForFunction(
        () => Math.abs(innerHeight - document.querySelector('#root').getBoundingClientRect().height) <= 1,
      )
      const size = await frame.evaluate(() => ({
        height: innerHeight,
        overflow: document.body.scrollWidth - innerWidth,
      }))
      assert(size.overflow <= 0, id + ' overflows')
      return size.height
    }
    const start = await settled()
    if (!pilot && ['select', 'combobox', 'date-picker', 'command'].includes(id))
      assert(start < 400, id + ' reserves space for a closed popup')
    const summary = frame.locator('details.compare > summary').first()
    await summary.click()
    const changed = await settled()
    assert(pilot ? changed < start : changed > start, id + ' did not toggle')
    await summary.click()
    assert.equal(await settled(), start, id + ' did not return to its initial size')
  }
}
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    await Promise.all([worker(browser), worker(browser)])
    console.log(count, 'embedded examples passed')
  } finally {
    await browser.close()
  }
})()
