import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { baseURL, login, pair } from './http.mjs'

export async function checkConflict() {
  const browser = await chromium.launch({ executablePath: process.env.ARVE_CHROME || undefined })
  try {
    const context = await browser.newContext({ baseURL, locale: 'de-CH' })
    const page = await context.newPage()
    page.setDefaultTimeout(18000)
    const admin = await login('admin', context.request)
    const { id, apiPath } = await pair(admin, 'alpha')
    const read = async () => await (await admin.get(apiPath + '?draft=true&depth=0')).json()
    const initial = await read()
    await page.goto('/admin/collections/pages/' + id)
    const title = page.locator('#field-title')
    await title.fill('Local changes')
    const response = await admin.patch(apiPath + '?draft=true', {
      data: { expectedRevision: initial.updatedAt, title: 'Remote changes', _status: 'draft' },
    })
    assert.equal(response.status(), 200)
    async function submit() {
      const outcome = page.waitForResponse(
        (r) => r.request().method() === 'PATCH' && r.url().includes(apiPath),
      )
      await page.locator('.save-draft').click()
      return (await outcome).status()
    }
    assert.equal(await submit(), 409)
    assert.equal(await title.inputValue(), 'Local changes')
    assert.equal((await read()).title, 'Remote changes')
    await page.getByText('Ausgangsfassung vergleichen', { exact: true }).click()
    await page.getByRole('button', { name: 'Aktuelle Fassung laden' }).click()
    await page
      .locator('summary')
      .filter({ hasText: /^title$/ })
      .first()
      .click()
    for (const text of ['Local changes', 'Remote changes'])
      await page.locator('pre').filter({ hasText: text }).first().waitFor()
    await title.fill('Local + remote changes')
    await page.getByRole('button', { name: 'Geprüfte Fassung als Basis übernehmen' }).click()
    assert.equal(await submit(), 200)
    const merged = await read()
    assert.equal(merged.title, 'Local + remote changes')
    assert.equal(merged._status, 'draft')
    assert.notEqual(merged.editorialStatus, 'checked')
    console.log('PASS preserved form, conflict, manual merge, draft')
  } finally {
    await browser.close()
  }
}
