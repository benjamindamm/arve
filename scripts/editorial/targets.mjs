import assert from 'node:assert/strict'
import { pair } from './http.mjs'

// Exercise a different collection and change the actual frame DOM without changing CMS content.
export async function checkTargets(p, api) {
  const systems = (await (await api.get('/api/design-systems?depth=0')).json()).docs
  await p.goto('/admin/collections/design-systems/' + systems[0].id)
  await p.locator('.doc-controls').first().waitFor()
  assert.equal(await p.locator('.arve-page-actions').count(), 0)
  assert.notEqual(
    await p
      .locator('.doc-controls')
      .first()
      .evaluate((el) => getComputedStyle(el).containerName),
    'page-controls',
  )
  for (const slug of ['alpha', 'beta']) {
    const { compare } = await pair(api, slug)
    await p.goto(compare)
    await p.locator('.rv-marks input').check()
    const pane = p.frameLocator('.rv-panes iframe').last()
    const block = pane.locator('[data-review-block]').first()
    await block.waitFor({ state: 'attached' })
    const next = p.getByRole('button', { name: 'Nächste Änderung' })
    const active = pane.locator('[data-review-block][data-review-active]')
    for (let i = 0; i < 20 && !(await active.count()) && (await next.isEnabled()); i++) {
      await next.click()
      await p.waitForTimeout(150)
    }
    await active.waitFor({ state: 'attached' })
    await active.evaluate((el) => {
      const node = el.ownerDocument.createElement('article')
      node.dataset.reviewBlock = el.dataset.reviewBlock
      node.textContent = 'Another renderer'
      el.closest('.editorial-page').prepend(node)
      el.remove()
    })
    await p.locator('.rv-jump').click()
    await pane.locator('article[data-review-active]').waitFor({ state: 'attached' })
    await active.evaluate((el) => el.remove())
    await p.locator('.rv-jump').click()
    await p.getByText('Keine zugeordnete Stelle', { exact: true }).first().waitFor()
    assert.equal(await pane.locator('[data-review-active]').count(), 0)
    console.log('PASS changed renderer and missing block', slug)
  }
}
