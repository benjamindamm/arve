import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export async function openBrowser(engine) {
  const pw = await import('playwright')
  return pw[engine].launch({
    executablePath: engine === 'chromium' ? process.env.CHROMIUM_PATH : pw[engine].executablePath(),
  })
}

export function embedded(page, id) {
  const manager = page.frameLocator('iframe[name="arve-manager"]')
  return { manager, doc: manager.frameLocator('iframe[src*="refId=' + id + '"]') }
}

export async function find(page, ref, query, href, section = false) {
  await page
    .getByRole('button', { name: /^Suchen\b/ })
    .first()
    .click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('System filtern').selectOption(ref)
  await dialog.getByRole('searchbox').fill(query)
  const hit = dialog.locator('a[href*="' + href + '"]' + (section ? '[href*="section="]' : '')).first()
  const link = await hit.getAttribute('href')
  await hit.click()
  await page.waitForURL(new URL(link, page.url()).href)
}

export async function angular(page, ref, { action = true, proof } = {}) {
  const { manager, doc } = embedded(page, ref)
  await doc.locator('#storybook-root').getByRole('button', { name: 'Auftrag freigeben' }).waitFor()
  await manager.getByText('Controls', { exact: true }).first().click()
  const label = manager.locator('#control-label')
  await label.fill('Bestellung freigeben')
  await label.press('Tab')
  const btn = doc.getByRole('button', { name: 'Bestellung freigeben' })
  await btn.waitFor()
  const locked = manager.locator('#control-locked')
  await locked.press('Space')
  await doc.getByText('Prüfung offen', { exact: true }).waitFor()
  assert(await btn.isDisabled())
  await locked.press('Space')
  await doc.getByText('Bereit zur Freigabe', { exact: true }).waitFor()
  assert(await btn.isEnabled())
  if (proof) await page.screenshot({ path: proof })
  await btn.click()
  await doc.getByText('Freigegeben', { exact: true }).waitFor()
  if (action) {
    await manager.getByText('Actions', { exact: true }).first().click()
    await manager
      .getByText(/Entscheidung/)
      .first()
      .waitFor()
    await manager.getByText('Controls', { exact: true }).first().click()
  }
  console.log(ref, 'changed label, locked, unlocked, click + status, action:', action)
}

export async function workspace(page, url, root, proof) {
  page.setDefaultTimeout(20000)
  await page.goto(url + '?path=/docs/atlas_handbuch-start--handbuch')
  const { doc } = embedded(page, 'atlas')
  const other = embedded(page, 'see').doc
  const home = doc.locator('[data-page="atlas-home"]')
  await home.waitFor()
  await doc.getByRole('link', { name: 'Grundlagen', exact: false }).first().click()
  await doc.locator('[data-page="atlas-foundation"]').waitFor()
  await page.waitForURL((u) => u.searchParams.get('path') === '/docs/atlas_grundlagen-übersicht--handbuch')
  await find(page, 'see', 'Grundlagen', 'see_grundlagen-')
  await other.locator('[data-page="see-foundation"]').waitFor()
  await page.goBack()
  await doc.locator('[data-page="atlas-foundation"]').waitFor()
  await page.goForward()
  await other.locator('[data-page="see-foundation"]').waitFor()
  await page.reload()
  await other.locator('[data-page="see-foundation"]').waitFor()
  console.log('same-origin docs, identical ID, history + reload OK')
  await find(page, 'ang', 'Freigabe bereit', 'ang_aktionen-freigabe--bereit')
  await angular(page, 'ang', { proof })
  if (!root) return
  const source = join(root, 'docs/atlas/guide/start.md')
  const previous = readFileSync(source, 'utf8')
  const unique = 'Werkprobe' + Date.now()
  try {
    const reload = page.waitForEvent('framenavigated', { predicate: (f) => f === page.mainFrame() })
    writeFileSync(source, previous + '\n\nDie ' + unique + ' legt den nächsten Schritt fest.\n')
    await reload
    await find(page, 'atlas', unique, 'atlas_leitf', true)
    await doc.getByText(new RegExp(unique)).waitFor()
    const target = page.url()
    const section = new URL(target).searchParams.get('section')
    assert(section)
    const focus = doc.locator('[id="' + section + '"]:focus, [id="' + section + '"] :focus').first()
    await focus.waitFor()
    await page.goto('about:blank')
    await page.goto(target)
    await doc.getByText(new RegExp(unique)).waitFor()
    await focus.waitFor()
    // Reuse two already loaded previews with identical page and section IDs.
    for (const [id, preview] of [
      ['see', other],
      ['atlas', doc],
      ['see', other],
    ]) {
      await find(page, id, 'fremde Hilfe', id + '_leitf', true)
      const url = new URL(page.url())
      assert.equal(url.searchParams.get('section'), section)
      const local = 'leitfäden-erste-schritte--handbuch'
      assert.equal(url.searchParams.get('path'), '/docs/' + id + '_' + local)
      await preview.locator('#notes:focus').waitFor()
      assert.equal(await preview.getByText(new RegExp(unique)).count(), id === 'atlas' ? 1 : 0)
      await page.getByRole('button', { name: 'Weitere Optionen', exact: true }).first().click()
      const link = page.getByRole('menuitem', { name: /Original öffnen/ })
      const original = new URL(await link.getAttribute('href'))
      const previewRoot = await preview.locator('html').evaluate(() => new URL('.', location.href).href)
      assert.equal(new URL('.', original).href, previewRoot)
      assert.equal(original.pathname, '/' + id + '/')
      assert.equal(original.searchParams.get('path'), '/docs/' + local)
      await page.keyboard.press('Escape')
    }
    console.log('Markdown watch, full text search, focus and original across two paths OK')
  } finally {
    writeFileSync(source, previous)
  }
}
