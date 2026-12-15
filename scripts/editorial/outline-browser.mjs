import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { chromium } from 'playwright'

// Run with node --test scripts/editorial/outline-browser.mjs. No CMS required.
test('an outline jump survives a late size change above the heading', async () => {
  const css = await readFile(new URL('../../src/app/(docs)/docs.css', import.meta.url), 'utf8')
  const browser = await chromium.launch({ executablePath: process.env.ARVE_CHROME || undefined })
  try {
    for (const width of [320, 1160]) {
      for (const [key, height, nav] of [
        ['Enter', 660, 'handbook-outline'],
        ['tap', 80, 'component-jumps'],
      ]) {
        const page = await browser.newPage({ viewport: { width, height: 360 }, hasTouch: true })
        try {
          await page.setContent(`<!doctype html><style>${css}</style>
            <article>
              <nav class="${nav}"><a href="#ziel">Zum Abschnitt</a></nav>
              <div style="height: 1600px"></div>
              <iframe title="Beispiel" style="display:block; height:300px; width:100%"></iframe>
              <h2 id="ziel" style="scroll-margin-top:24px">Abschnitt</h2>
              <div style="height:1000px"></div>
            </article>`)
          const link = page.getByRole('link', { name: 'Zum Abschnitt' })
          if (key === 'tap') await link.tap()
          else await link.press(key)
          await page.waitForFunction(() => location.hash === '#ziel')
          // Let the browser paint the jump before the example reports its size.
          await page.evaluate(() => new Promise(resolve => {
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          }))
          await page.evaluate((height) => {
            document.querySelector('iframe').style.height = height + 'px'
          }, height)
          const title = page.getByRole('heading')
          await page.waitForFunction(
            () => Math.abs(document.querySelector('#ziel').getBoundingClientRect().top - 24) < 1,
            null,
            { timeout: 2500 },
          )
          assert.equal(await title.evaluate((el) => el.matches(':target')), true)
          // The reader can continue scrolling without being returned to the section.
          await page.mouse.wheel(0, 120)
          await page.waitForFunction(() => document.querySelector('#ziel').getBoundingClientRect().top < 0)
          await page.waitForTimeout(280)
          assert.ok((await title.boundingBox()).y < 0)
        } finally {
          await page.close()
        }
      }
    }
  } finally {
    await browser.close()
  }
})

test('an immediate Enter after Tab in a long outline reaches the section', async () => {
  const css = await readFile(new URL('../../src/app/(docs)/docs.css', import.meta.url), 'utf8')
  const browser = await chromium.launch({ executablePath: process.env.ARVE_CHROME || undefined })
  try {
    for (const nav of ['content-outline handbook-outline', 'component-jumps']) {
      const page = await browser.newPage({ viewport: { width: 320, height: 360 } })
      try {
        await page.setContent(`<!doctype html><style>${css}</style>
          <article>
            <nav class="${nav}" style="display:block">
              <a href="#eins" style="display:block;margin-top:290px">Eins</a>
              <a href="#zwei" style="display:block;margin-top:92px">Zwei</a>
            </nav>
            <div style="height:3500px"></div>
            <h2 id="zwei" style="scroll-margin-top:24px">Zwei</h2>
            <div style="height:1000px"></div>
          </article>`)
        await page.keyboard.press('Tab')
        const two = page.getByRole('link', { name: 'Zwei' })
        assert.ok((await two.boundingBox()).y >= 360)
        await page.keyboard.press('Tab')
        assert.equal(await two.evaluate(e => e === document.activeElement), true)
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto')
        await page.waitForTimeout(110)
        await page.keyboard.press('Enter')
        await page.waitForFunction(() => location.hash === '#zwei')
        await page.waitForTimeout(420)
        assert.equal(Math.round((await page.getByRole('heading').boundingBox()).y), 24)
      } finally {
        await page.close()
      }
    }
  } finally {
    await browser.close()
  }
})

test('the error summary brings the label, field and correction into a short viewport', async () => {
  const css = await readFile(new URL('../../src/docs/workflow-study.css', import.meta.url), 'utf8')
  const browser = await chromium.launch({ executablePath: process.env.ARVE_CHROME || undefined })
  try {
    for (const [width, height] of [[320, 256], [320, 360], [1160, 360]]) {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: true })
      try {
        await page.setContent(`<!doctype html><style>${css}
          * { box-sizing: border-box } html { font: 32px Arial } body { margin: 20px }
          </style>
          <div class="workflow-problems"><a href="#address">Adresse korrigieren</a></div>
          <div class="workflow-fields">
            <div>
              <label for="address">Adresse</label>
              <input id="address" aria-invalid="true" aria-describedby="correction" readonly>
              <span id="correction">Ergänze die Adresse nach dem @.</span>
            </div>
          </div>
          <div style="height:1000px"></div>`)
        for (const key of ['Enter', 'tap']) {
          const link = page.getByRole('link')
          if (key === 'tap') await link.tap()
          else await link.press(key)
          const input = page.getByRole('textbox')
          assert.equal(await input.evaluate(el => document.activeElement === el), true)
          const group = await page.locator('.workflow-fields > div').boundingBox()
          assert.ok(group.y >= 0 && group.y + group.height <= height, JSON.stringify({ key, width, height, group }))
        }
      } finally {
        await page.close()
      }
    }
  } finally {
    await browser.close()
  }
})
