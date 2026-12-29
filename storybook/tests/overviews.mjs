import assert from 'node:assert/strict'

async function destinations(links) {
  return links.evaluateAll((nodes) => nodes.map((a) => new URL(a.href).searchParams.get('path')))
}

async function checkHome(frame) {
  const article = frame.locator('[data-template="arve.system-home@1.0.0"]')
  await article.waitFor()
  assert.equal(await article.locator('.home-tasks,.home-references,#home-example,.home-shortcuts').count(), 0)
  assert.equal(await article.locator('h2').first().innerText(), 'Alle Themen')
  assert.equal(await article.locator('.global-links h2').innerText(), 'Hilfe zu Arve')
  assert.equal(await article.locator('.global-links a:visible').count(), 3)
  assert.equal(await article.locator('.home-topics a svg[aria-hidden=true]').count(), 5)
  assert.equal(await article.locator('.global-links h2 a').count(), 0)
  assert.equal(await article.locator('.global-links li a[target="_top"]').count(), 3)
  assert.equal(await article.locator('.home-topics .fo-card').count(), 0)
  const bad = await article.locator('.directory a').evaluateAll((nodes) =>
    nodes
      .filter((n) => {
        const rect = n.getBoundingClientRect()
        const css = getComputedStyle(n)
        return (
          rect.height < 44 ||
          rect.left < 0 ||
          rect.right > n.ownerDocument.documentElement.clientWidth + 1 ||
          css.borderLeftWidth !== '0px' ||
          css.borderRightWidth !== '0px'
        )
      })
      .map((n) => n.textContent),
  )
  assert.deepEqual(bad, [])
}

async function followResult(frame, page, query, category, target, detail, touch) {
  const input = frame.locator('.catalogue input[type=search]')
  const link = frame.locator('a[data-result="' + target + '"]')
  const activate = (element) => (touch ? element.tap() : element.press('Enter'))
  const patterns = target === 'search-empty'
  await input.fill(query)
  if (patterns) {
    await activate(frame.locator('.pattern-tools button'))
    await activate(frame.getByRole('button', { name: category, exact: true }))
    await activate(frame.locator('.pattern-tools button'))
  }
  await link.waitFor()
  await activate(link)
  await frame.locator('[data-page="shadcn-' + detail + '"]').waitFor()
  await page.goBack()
  await frame.locator('a[data-result="' + target + '"]:focus').waitFor()
  assert.equal(await input.inputValue(), query)
  if (patterns) await frame.getByRole('button', { name: category + ' entfernen' }).waitFor()
  assert.equal(page.url().includes(encodeURIComponent(query)), false)
  await input.fill('UnbekanntZzx987')
  await frame.locator('.catalogue [role=status]').filter({ hasText: 'Keine Treffer' }).waitFor()
  assert.equal(await frame.locator('.catalogue a[data-result]:visible').count(), 0)
  await activate(frame.getByRole('button', { name: 'Zurücksetzen', exact: true }))
  await frame.locator('.catalogue input:focus').waitFor()
  assert.equal(await input.inputValue(), '')
  await frame
    .locator(patterns ? '.pattern-topics:visible' : '.component-group:visible')
    .first()
    .waitFor()
}

export async function testOverviews({ base, host, open, openPage, pages }) {
  const page = await openPage(1440, true)
  const touch = base === host
  const articles = pages.filter((item) => item.role !== 'page')
  const children = (id) =>
    pages
      .filter((p) => p.parent === id)
      .map((p) => '/docs/' + p.docsId)
      .sort()
  assert.equal(articles.length, 10)
  try {
    const home = await open(page, base, 'uebersicht')
    await checkHome(home)
    assert.deepEqual(
      (await destinations(home.locator('.home-topics a'))).sort(),
      children('shadcn-uebersicht'),
    )
    await page.setViewportSize({ width: 320, height: 790 })
    await checkHome(home)
    await home.locator('.home-topics a[href*="layouts-"]').tap()
    await home.locator('#guide-links a[href*="layouts-seitenanordnungen-"]').tap()
    await home.locator('[data-page="shadcn-page-layouts"]').waitFor()
    await home.locator('.handbook-trail').getByRole('link', { name: 'Layouts' }).tap()
    await home.locator('[data-page="shadcn-layout"]').waitFor()
    await page.setViewportSize({ width: 1440, height: 860 })
    for (const p of articles.filter((p) => p.chapterRole === 'layout' || p.chapterRole === 'guide')) {
      const frame = await open(page, base, p.id.slice('shadcn-'.length))
      const links = frame.locator('#guide-links a,[data-section^="guide-sketch-"] a,.chapter-pages a')
      const ids = await destinations(links)
      assert.deepEqual(ids.sort(), children(p.id), p.file + ' · missing or duplicated children')
      if (p.id === 'shadcn-page-layouts') {
        assert.deepEqual(
          await frame.locator('.sketch').evaluateAll((nodes) => nodes.map((n) => n.childElementCount)),
          [1, 2, 4, 3],
        )
        assert.equal(await frame.locator('.chapter-pages').count(), 0)
      }
    }
    const catalog = await open(page, base, 'komponenten')
    const groups = catalog.locator('.component-group:visible')
    assert.equal(await groups.count(), 6)
    const targets = await destinations(catalog.locator('.component-entries a:visible'))
    const drawings = await catalog.locator('.catalogue-miniature:visible').evaluateAll((nodes) =>
      nodes.map((n) => {
        const b = n.getBBox()
        return n.matches('[aria-hidden=true]') &&
          b.width >= 20 &&
          b.height >= 5 &&
          b.x >= 0 &&
          b.y >= 0 &&
          b.x + b.width <= 104 &&
          b.y + b.height <= 64 &&
          [...n.querySelectorAll('path')].every((p) => p.getTotalLength() > 0)
          ? n.dataset.shape
          : null
      }),
    )
    assert.deepEqual(targets.sort(), children('shadcn-komponenten'))
    assert.equal(drawings.includes(null), false)
    assert.equal(new Set(drawings).size, 69)
    if (touch) await page.setViewportSize({ width: 320, height: 790 })
    await followResult(catalog, page, 'Schaltfläche', 'Eingaben & Aktionen', 'shadcn-button', 'button', touch)
    const patterns = await open(page, base, 'patterns')
    assert.equal(await patterns.locator('.pattern-hits > div > a').count(), 16)
    assert.equal(await patterns.locator('.pattern-topics button').count(), 8)
    assert.equal(await patterns.locator('.observations details[data-section]').count(), 28)
    await followResult(patterns, page, 'Nulltreffer', 'Finden', 'search-empty', 'suchen-filtern', touch)
    await patterns.locator('.catalogue input').fill('Gesamtsumme')
    await patterns.locator('#UX-021 summary').press('Enter')
    assert.equal(await patterns.locator('#UX-021 li:visible').count(), 3)
    const rules = patterns.locator('#UX-021 .related-rule a')
    assert.equal(await rules.count(), 3)
    await rules.first().click()
    await patterns.locator('#ms-rules:focus').waitFor()
    await page.goBack()
    await patterns.locator('#UX-021 .related-rule a:focus').waitFor()
    console.log('Übersichten · 10 Seiten, 69 Vorschauen, 28 Abläufe, Filter, Treffer und Rückweg', base)
  } finally {
    await page.close()
  }
}
