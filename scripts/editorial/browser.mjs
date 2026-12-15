import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { checkTargets } from './targets.mjs'
import { chromium } from 'playwright'
import { baseURL, login, pair } from './http.mjs'

const out = process.env.ARVE_TEST_REPORT ?? '.runtime/editorial-report'
const widths = [320, 390, 768, 1024, 1440]
export async function browserTests() {
  await mkdir(out, { recursive: true })
  const browser = await chromium.launch({
    executablePath: process.env.ARVE_CHROME || undefined,
    ignoreDefaultArgs: ['--hide-scrollbars'],
  })
  const context = await browser.newContext({ baseURL, locale: 'de-CH' })
  const p = await context.newPage()
  p.setDefaultTimeout(12000)
  const api = await login('admin', context.request)
  const go = async (path, selector) => {
    const response = await p.goto(path, { waitUntil: 'domcontentloaded' })
    assert(response?.ok(), path + ' ' + response?.status())
    await p.locator(selector).first().waitFor()
  }
  async function fit(group, selector) {
    // Sample the first narrow frames before Monaco recalculates its desktop widths.
    if (group.endsWith('-editor')) {
      await p.locator('.code-editor .monaco-editor').first().waitFor({ state: 'attached' })
      await p.setViewportSize({ width: 1440, height: 900 })
      await p.evaluate(() => {
        delete window.arveResizeOverflow
        window.addEventListener(
          'resize',
          () => {
            const root = document.documentElement
            let max = root.scrollWidth - root.clientWidth
            const frame = (n) =>
              requestAnimationFrame(() => {
                max = Math.max(max, root.scrollWidth - root.clientWidth)
                if (n) frame(n - 1)
                else window.arveResizeOverflow = max
              })
            frame(4)
          },
          { once: true },
        )
      })
    }
    for (const width of widths) {
      await p.setViewportSize({ width, height: 900 })
      if (group.endsWith('-editor') && width === widths[0]) {
        await p.waitForFunction(() => window.arveResizeOverflow !== undefined)
        const overflow = await p.evaluate(() => window.arveResizeOverflow)
        assert(overflow <= 1, group + ' resize overflow ' + overflow)
      }
      await p.waitForTimeout(200)
      if (group.endsWith('-editor')) {
        const save = p.locator('.save-draft:visible').first()
        assert(await save.isVisible(), group + ' missing save action ' + width)
        assert(
          await save.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
          group + ' clipped save action ' + width,
        )
      }
      await p.evaluate(
        () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
      )
      const faults = await p.evaluate((css) => {
        const w = document.documentElement.clientWidth,
          errors = []
        const elements = [...document.querySelectorAll(css)].filter(
          (e) => e.checkVisibility() && e.offsetWidth,
        )
        if (!elements.length) errors.push('no controls')
        if (document.documentElement.scrollWidth > w + 1)
          errors.push(
            'overflow ' +
              document.documentElement.scrollWidth +
              ' ' +
              Array.from(document.querySelectorAll('body *'))
                .filter((e) => e.offsetWidth && e.getBoundingClientRect().right > w + 1)
                .slice(0, 6)
                .map((e) => e.className)
                .join(','),
          )
        for (const [i, el] of elements.entries()) {
          const r = el.getBoundingClientRect()
          if (r.left < -1 || r.right > w + 1) errors.push(el.outerHTML.slice(0, 80))
          if (!el.matches('button,a')) continue
          for (const other of elements.slice(i + 1)) {
            if (!other.matches('button,a') || el.contains(other) || other.contains(el)) continue
            const b = other.getBoundingClientRect()
            if (
              Math.min(r.right, b.right) - Math.max(r.left, b.left) > 1 &&
              Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > 1
            )
              errors.push(el.innerText + ' / ' + other.innerText)
          }
        }
        return errors
      }, selector)
      await p.screenshot({
        animations: 'disabled',
        caret: 'hide',
        mask: [p.locator('time,.doc-controls__meta')],
        path: out + '/' + group + '-' + width + '.png',
      })
      assert.deepEqual(faults, [], group + ' ' + width + ' ' + JSON.stringify(faults))
    }
  }
  try {
    await checkTargets(p, api)
    await go('/admin', '.arve-queue')
    await fit('dashboard', '.arve-queue a,.arve-queue button,.arve-queue select')
    await go('/admin/handbook', '.arve-page-tree')
    await fit('tree', '.arve-page-tree button,.arve-page-tree select')
    for (const slug of ['beta', 'alpha']) {
      const { id, compare, preview, apiPath } = await pair(api, slug)
      await go('/systems/' + slug + '/guide', 'h1')
      assert(!(await p.locator('body').innerText()).includes('PrivateDraftMarker'))
      await go(preview, '.editorial-versions')
      const image = p.getByAltText('Test ' + slug).first()
      await image.waitFor({ state: 'attached' })
      await image.evaluate((el) => el.decode())
      await fit(slug + '-preview', '.editorial-actions a')
      await go(compare, '.rv-jump')
      await p.locator('.rv-marks input').check()
      await p.locator('.rv-jump').click()
      await p.waitForFunction(() =>
        Array.from(document.querySelectorAll('.rv-panes iframe')).some((f) =>
          f.contentDocument?.querySelector('[data-review-active]'),
        ),
      )
      await fit(slug + '-compare', '.rv-head a,.rv-head button,.rv-toolbar button,.rv-navigation button')
      await p.getByRole('button', { name: 'Meine Notizen' }).click()
      await p.locator('.rv-detail textarea').fill('Meine Prüfung ' + slug)
      const saved = p.waitForResponse(
        (r) => r.request().method() === 'POST' && r.url().includes('payload-preferences'),
      )
      await p.getByRole('button', { name: 'Für mich vormerken' }).click()
      assert((await saved).ok())
      await p.reload()
      await p.getByRole('button', { name: 'Meine Notizen' }).click()
      assert.equal(await p.locator('.rv-detail textarea').inputValue(), 'Meine Prüfung ' + slug)
      const second = await login('second')
      assert(!(await (await second.get(compare)).text()).includes('Meine Prüfung ' + slug))
      const notes = '/api/payload-preferences/arve-review-' + id
      const first = (await (await api.get(notes)).json()).value
      assert.equal(first.note, 'Meine Prüfung ' + slug)
      assert((await second.post(notes, { data: { value: { ...first, note: 'Zweite Prüfung' } } })).ok())
      assert.equal((await (await second.get(notes)).json()).value.note, 'Zweite Prüfung')
      assert.equal((await (await api.get(notes)).json()).value.note, first.note)
      assert.equal((await (await api.get(apiPath + '?draft=true')).json()).editorialStatus, 'review')
      await second.dispose()
      const editor = '/admin/collections/pages/' + id
      await go(editor, '.arve-page-actions')
      await p.locator('.arve-authoring-skill select').waitFor()
      await p.locator('.arve-admin-block-label summary').first().click()
      await p.locator('.arve-admin-block-label details[open] input').first().waitFor()
      await fit(
        slug + '-editor',
        '.doc-controls a,.doc-controls button,select,input,textarea,[role=combobox]',
      )
      await p.setViewportSize({ width: 320, height: 900 })
      await p.locator('.arve-admin-block-label details[open] input').first().click()
      await p.locator('.app-header__mobile-nav-toggler').focus()
      await p.keyboard.press('Enter')
      const close = p.locator('.nav--nav-open .nav__mobile-close')
      await close.focus()
      await p.keyboard.press('Enter')
      await p.locator('.nav--nav-open').waitFor({ state: 'detached' })
      await p.locator('#field-title').fill('Saved ' + slug)
      const save = p.waitForResponse((r) => r.request().method() === 'PATCH' && r.url().includes(apiPath))
      await p.locator('.save-draft').click()
      assert((await save).ok())
      const read = async (draft) => (await api.get(apiPath + '?draft=' + draft)).json()
      assert.equal((await read(true)).title, 'Saved ' + slug)
      const old = await read(false)
      const version = (
        await (
          await api.get(
            '/api/pages/versions?where[parent][equals]=' +
              id +
              '&where[version._status][equals]=published&limit=1',
          )
        ).json()
      ).docs[0]
      await p.setViewportSize({ width: 1280, height: 900 })
      await go(editor + '/versions/' + version.id, 'button:visible')
      await p.getByRole('button', { name: 'Diese Version wiederherstellen' }).first().click()
      const restored = p.waitForResponse(
        (r) => r.request().method() === 'POST' && r.url().includes('/api/pages/versions/'),
      )
      await p.getByRole('button', { name: 'Bestätigen' }).click()
      assert((await restored).ok())
      const draft = await read(true)
      assert.equal(draft._status, 'draft')
      assert.equal(draft.title, old.title)
      assert.equal((await read(false)).updatedAt, old.updatedAt)
      console.log('PASS browser', slug, widths)
    }
  } catch (e) {
    console.error('Browser step', p.url(), (await p.locator('body').innerText()).slice(0, 300))
    await p.screenshot({ path: out + '/failure.png' })
    throw e
  } finally {
    await browser.close()
  }
}
