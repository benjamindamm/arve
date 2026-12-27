import assert from 'node:assert/strict'

async function destinations(links) {
  return links.evaluateAll((nodes) => nodes.map((a) => new URL(a.href).searchParams.get('path')))
}

async function checkHome(frame, narrow = false) {
  const article = frame.locator('[data-template="arve.system-home@1.0.0"]')
  await article.waitFor()
  const tasks = article.locator('.home-tasks .home-columns > section')
  assert.equal(await tasks.count(), 3)
  assert.equal(await article.locator('.home-references h3 svg').count(), 2)
  assert.equal(await article.locator('.home-columns a').count(), 9)
  assert.equal(await article.locator('.home-topics a svg[aria-hidden=true]').count(), 5)
  assert.equal(await article.locator('.global-links a').count(), 14)
  assert.equal(await article.locator('.home-topics .fo-card').count(), 0)
  assert.match(await article.locator('#home-example').innerText(), /Projektpilot/)
  const tops = await tasks.evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().top))
  assert.equal(new Set(tops).size, narrow ? 3 : 1)
  const bad = await article.locator('.home-columns a,.directory a,#home-example a').evaluateAll((nodes) =>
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
  const select = frame.locator('.catalogue select')
  const link = frame.locator('a[data-result="' + target + '"]')
  const activate = (element) => (touch ? element.tap() : element.press('Enter'))
  await input.fill(query)
  await select.selectOption(category)
  await link.waitFor()
  await activate(link)
  await frame.locator('[data-page="shadcn-' + detail + '"]').waitFor()
  await page.goBack()
  await frame.locator('a[data-result="' + target + '"]:focus').waitFor()
  assert.equal(await input.inputValue(), query)
  assert.equal(await select.inputValue(), category)
  assert.equal(page.url().includes(encodeURIComponent(query)), false)
  await input.fill('UnbekanntZzx987')
  await frame.locator('.catalogue [role=status]').filter({ hasText: 'Keine Treffer' }).waitFor()
  assert.equal(await frame.locator('.catalogue a[data-result]:visible').count(), 0)
  await activate(frame.getByRole('button', { name: 'Zurücksetzen', exact: true }))
  await frame.locator('.catalogue input:focus').waitFor()
  assert.equal(await input.inputValue(), '')
  assert.equal(await select.inputValue(), '')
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
    await checkHome(home, true)
    await home.locator('.home-intro a[href="#arve:topics"]').tap()
    await home.locator('.home-topics h2:focus').waitFor()
    await home.locator('.home-intro a[href="#start-work"]').tap()
    await home.locator('#start-work:focus').waitFor()
    await home.locator('#home-page a').last().tap()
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
    const groups = catalog.locator('.catalogue > .catalogue-group')
    assert.equal(await groups.count(), 6)
    const entries = catalog.locator('.component-entries a')
    assert.deepEqual((await destinations(entries)).sort(), children('shadcn-komponenten'))
    const shapes = catalog.locator('.catalogue-miniature')
    assert.equal(await shapes.count(), 69)
    const drawings = await shapes.evaluateAll((nodes) => nodes.map((n) => n.getAttribute('data-shape')))
    assert.equal(new Set(drawings).size, 69)
    for (const group of await groups.all()) {
      if (!(await group.evaluate((n) => n.open))) await group.locator('summary').press('Space')
    }
    assert.deepEqual(
      await shapes.evaluateAll((nodes) =>
        nodes
          .filter((n) => {
            const b = n.getBBox()
            return (
              !n.matches('[aria-hidden=true]') ||
              b.width < 20 ||
              b.height < 5 ||
              b.x < 0 ||
              b.y < 0 ||
              b.x + b.width > 104 ||
              b.y + b.height > 64 ||
              [...n.querySelectorAll('path')].some((p) => p.getTotalLength() <= 0)
            )
          })
          .map((n) => n.dataset.shape),
      ),
      [],
    )
    if (touch) await page.setViewportSize({ width: 320, height: 790 })
    await followResult(catalog, page, 'Schaltfläche', 'write', 'shadcn-button', 'button', touch)
    const patterns = await open(page, base, 'patterns')
    assert.equal(await patterns.locator('.pattern-guides a').count(), 6)
    assert.equal(await patterns.locator('.observations .catalogue-group').count(), 8)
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
