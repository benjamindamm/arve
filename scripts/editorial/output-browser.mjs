import { chromium } from 'playwright'
import { hash } from './inventory.mjs'
import sharp from 'sharp'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

export function storeImage(dir, data) {
  const image = hash(data)
  mkdirSync(join(dir, 'images'), { recursive: true, mode: 0o700 })
  const name = join(dir, 'images', image + '.png')
  try {
    writeFileSync(name, data, { flag: 'wx', mode: 0o600 })
  } catch (e) {
    if (e.code !== 'EEXIST') throw e
  }
  assert.equal(hash(readFileSync(name)), image)
  return image
}
export async function difference(dir, before, after) {
  const read = (id) => {
    assert.match(id, /^[0-9a-f]{64}$/)
    const bytes = readFileSync(join(dir, 'images', id + '.png'))
    assert.equal(hash(bytes), id)
    return sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  }
  const [a, b] = await Promise.all([read(before), read(after)])
  const width = Math.max(a.info.width, b.info.width),
    height = Math.max(a.info.height, b.info.height)
  const diff = Buffer.alloc(width * height * 3, 255)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3
      if (
        x >= a.info.width ||
        x >= b.info.width ||
        y >= a.info.height ||
        y >= b.info.height ||
        a.data.readUInt32LE((y * a.info.width + x) * 4) !== b.data.readUInt32LE((y * b.info.width + x) * 4)
      ) {
        diff[i] = 180
        diff[i + 1] = 25
        diff[i + 2] = 55
      }
    }
  return storeImage(
    dir,
    await sharp(diff, { raw: { width, height, channels: 3 } })
      .png()
      .toBuffer(),
  )
}
export async function openBrowser(baseURL, storageState) {
  const base = new URL(baseURL)
  assert.equal(base.hostname, '127.0.0.1')
  assert(/^https?:$/.test(base.protocol) && !base.username && !base.password)
  const browser = await chromium.launch({ executablePath: process.env.ARVE_CHROME || undefined })
  const context = await browser.newContext({
    baseURL,
    storageState,
    locale: 'de-CH',
    timezoneId: 'UTC',
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    serviceWorkers: 'block',
  })
  return {
    browser,
    context,
    base,
    environment: hash(
      JSON.stringify(['v1', browser.version(), process.platform, process.arch, 'de-CH', 'UTC', 900]),
    ),
  }
}
export async function capture(session, route, dir, widths, expectedBuild) {
  const { context, base, environment } = session
  const views = []
  const url = new URL(route, base)
  assert.equal(url.origin, base.origin)
  for (const width of widths) {
    const p = await context.newPage()
    try {
      p.setDefaultTimeout(15000)
      const errors = []
      p.on('pageerror', () => errors.push('Skript'))
      p.on('response', (r) => {
        if (
          r.status() >= 400 &&
          ['document', 'image', 'stylesheet', 'script', 'font'].includes(r.request().resourceType())
        )
          errors.push('Ressource')
      })
      await p.setViewportSize({ width, height: 900 })
      await p.clock.setFixedTime(new Date('2026-01-01T12:00:00Z'))
      const r = await p.goto(url.href, { waitUntil: 'load' })
      assert(r?.ok() && p.url() === url.href)
      if (expectedBuild) assert((await r.text()).includes(expectedBuild), 'Unerwarteter Renderer')
      await p.locator('h1').first().waitFor()
      await p.evaluate(() => {
        for (const el of document.querySelectorAll('iframe,img')) el.loading = 'eager'
      })
      await p.waitForLoadState('networkidle')
      if ((await p.locator('iframe').count()) > p.frames().length - 1) throw Error('Fehlende Einbettung')
      const semantics = [],
        geometry = [],
        keyboard = []
      for (const frame of p.frames()) {
        const data = await frame.evaluate(async () => {
          await document.fonts.ready
          if (
            !document.body?.innerText.trim() ||
            [...document.images].some((i) => i.currentSrc && !i.naturalWidth)
          )
            throw Error('Ladefehler')
          const nodes = [
            ...document.querySelectorAll(
              'a,button,table,input,select,textarea,h1,h2,h3,img,[role],iframe,summary',
            ),
          ]
          const attr = nodes.map((n) =>
            [
              'href',
              'alt',
              'role',
              'aria-label',
              'aria-expanded',
              'aria-checked',
              'disabled',
              'tabindex',
              'title',
            ].map((a) => n.getAttribute(a)),
          )
          return {
            text: document.body.innerText,
            attr,
            geometry: nodes.map((n) => {
              const { x, y, width, height } = n.getBoundingClientRect()
              return [n.localName, x, y, width, height]
            }),
          }
        })
        semantics.push([
          frame === p.mainFrame() ? route : frame.url(),
          data.text,
          data.attr,
          await frame.locator('body').ariaSnapshot(),
        ])
        geometry.push(data.geometry)
      }
      assert.equal(errors.length, 0)
      const screen = () => p.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' })
      const bytes = await screen()
      assert.equal(hash(bytes), hash(await screen()), 'Instabile Darstellung')
      for (let n = 0; n < 12; n++) {
        await p.keyboard.press('Tab')
        keyboard.push(
          await p.evaluate(() => {
            const e = document.activeElement
            return [
              e?.localName,
              e?.getAttribute('aria-label'),
              e?.textContent?.trim().slice(0, 80),
              e?.getAttribute('href'),
            ]
          }),
        )
      }
      views.push({
        width,
        image: storeImage(dir, bytes),
        semantics: hash(JSON.stringify(semantics)),
        geometry: hash(JSON.stringify(geometry)),
        keyboard: hash(JSON.stringify(keyboard)),
        region: await p.locator('h1').first().innerText(),
      })
    } finally {
      await p.close()
    }
  }
  return { environment, views }
}

// Both builds are measured by the candidate runner against the same restored fixture.
export async function captureFixture() {
  const { baseURL, login, pair } = await import('./http.mjs')
  const session = await openBrowser(baseURL)
  try {
    const api = await login('admin', session.context.request)
    const result = {}
    for (const slug of ['alpha', 'beta']) {
      const { preview } = await pair(api, slug)
      result[slug] = await capture(
        session,
        preview,
        process.env.ARVE_TEST_REPORT,
        [320, 390, 768, 1024, 1440],
      )
    }
    writeFileSync(join(process.env.ARVE_TEST_REPORT, 'output.json'), JSON.stringify(result))
  } finally {
    await session.browser.close()
  }
}
