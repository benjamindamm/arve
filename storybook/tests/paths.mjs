import assert from 'node:assert/strict'

export async function testReferences({ host, openPage, open }) {
  const fixtureUrl = 'http://127.0.0.1:6108/fixture/'
  const story = host + '?path=/story/fixture_komponenten-button--aufgabe'
  const updated = await openPage()
  // Simulate a new release at the same URL without changing the host bundle.
  await updated.route(fixtureUrl + 'assets/Button*.js', async (route) => {
    const response = await route.fetch()
    await route.fulfill({ response, body: (await response.text()).replace('Prüfbibliothek', 'Revision 2') })
  })
  await updated.goto(story)
  await updated
    .frameLocator('iframe[src*="refId=fixture"]')
    .getByRole('button', { name: 'Revision 2' })
    .waitFor()
  const handbook = await open(updated, host, 'button')
  await handbook
    .getByRole('link', { name: /Story öffnen/ })
    .first()
    .click()
  await handbook.getByRole('button', { name: 'PDF vorbereiten' }).waitFor()
  await updated.close()

  const offline = await openPage()
  const unavailable = new Set()
  await offline.route(fixtureUrl + '**', async (route) => {
    unavailable.add(route.request().url())
    await route.abort('connectionrefused')
  })
  const frame = await open(offline, host, 'button')
  await frame
    .getByRole('link', { name: /Story öffnen/ })
    .first()
    .click()
  await frame.getByRole('button', { name: 'PDF vorbereiten' }).waitFor()
  assert(unavailable.has(fixtureUrl + 'index.json'), 'Ausfall der Referenz fixture nicht ausgelöst')
  await offline.locator('iframe[src*="refId=fixture"]').waitFor({ state: 'hidden' })
  assert.match(offline.url(), /story\/shadcn_komponenten-button--aufgabe/)
  console.log('Aktualisierung und Ausfall', fixtureUrl, '· shadcn erreichbar')
  await offline.close()
}

export async function testSearch({ base, host, openPage }) {
  const page = await openPage()
  await page.goto(base)
  const search = page.locator('input[type=search]')
  if (base === host) await page.getByText('shadcn', { exact: true }).first().waitFor()
  await search.click()
  const queries = ['Button', 'Form und Ebenen', 'Schaltfläche', 'Wie bestätige ich das Löschen?']
  for (const q of queries) {
    await search.fill(q)
    await page.waitForTimeout(500)
    const hits = await page
      .getByRole('option')
      .evaluateAll((options) => options.map((el) => ({ ...el.dataset })))
    console.log('Suche', base, q, hits.length, 'Treffer', hits[0]?.id ?? '–')
    if (q === 'Button') {
      assert.equal(hits[0]?.id, 'komponenten-button')
      if (base === host) assert.equal(hits[0].refid, 'shadcn')
    }
    if (q === 'Form und Ebenen') assert.equal(hits[0]?.id, 'grundlagen-form-und-ebenen--handbuch')
  }
  await search.fill('Button')
  await page.locator('[role=option][data-id=komponenten-button]').click()
  await page.waitForURL(/komponenten-button--handbuch/)
  await page
    .frameLocator(base === host ? '#storybook-ref-shadcn' : '#storybook-preview-iframe')
    .locator('[data-page=shadcn-button]')
    .waitFor()
  await page.close()
}

async function inViewport(frame, id) {
  const target = frame.locator('#' + id)
  await target.waitFor({ state: 'attached' })
  await frame.locator('body').evaluate(
    (body, id) =>
      new Promise((resolve, reject) => {
        const doc = body.ownerDocument
        const start = performance.now()
        function check() {
          const rect = doc.getElementById(id)?.getBoundingClientRect()
          if (rect && rect.top > -5 && rect.top < doc.documentElement.clientHeight - 30) resolve()
          else if (performance.now() - start > 4500) reject(Error(id + ' top: ' + rect?.top))
          else requestAnimationFrame(check)
        }
        check()
      }),
    id,
  )
}

export async function testLinks({ base, host, openPage, open, targets }) {
  const page = await openPage()
  if (base !== host) {
    const frame = page.frameLocator('#storybook-preview-iframe')
    for (const alias of ['card-grid-3-columns', 'wide-single-card', 'page-type-create']) {
      const path = '/systems/shadcn/' + alias
      await page.goto(base + path.slice(1) + '/')
      await page.waitForURL((url) => url.searchParams.get('path') === '/docs/' + targets.get(path))
      await frame.locator('[data-page]').waitFor()
    }
    await page.goto(base + 'systems/shadcn/components/button/#keyboard')
    await inViewport(frame, 'keyboard')
  }
  const frame = await open(page, base, 'themes-und-zustaende')
  await frame.locator('#col-evidence summary').click()
  await frame.getByRole('link', { name: 'Farbskalen', exact: true }).click()
  await frame.locator('[data-page=shadcn-farben]').waitFor()
  await inViewport(frame, 'col-scales')
  await open(page, base, 'button')
  const jump = frame.getByRole('link', { name: 'Tastatur und Fokus', exact: true })
  await jump.focus()
  await page.keyboard.press('Enter')
  await inViewport(frame, 'keyboard')
  await frame.locator('#keyboard:focus').waitFor()
  const fig = page.waitForEvent('download')
  await frame.getByRole('link', { name: /Quellenentwurf herunterladen/ }).click()
  const download = await fig
  assert.equal(download.suggestedFilename(), 'button.fig')
  assert.equal(await download.failure(), null)
  await frame.getByRole('link', { name: /Aktionen im Formular gestalten/ }).click()
  await frame.locator('[data-page=shadcn-formulare-validierung]').waitFor()
  console.log('Verweise, Anker, Download und Aufgabe', base)
  await page.close()
}

export async function testFailure({ host, openPage, open }) {
  const page = await openPage()
  const asset = '**/formen/formen.html'
  await page.route(asset, (route) => route.abort())
  const frame = await open(page, host, 'form-und-ebenen')
  const figure = frame.locator('#formen')
  await figure.scrollIntoViewIfNeeded()
  const fallback = figure.getByRole('status')
  await fallback.waitFor({ timeout: 18000 })
  assert.match(await fallback.textContent(), /Beispiel nicht verfügbar.*Dieselb/)
  await page.unroute(asset)
  await figure.getByRole('button', { name: 'Erneut laden' }).click()
  await figure.locator('[data-state=ready]').waitFor()
  assert(!(await fallback.count()))
  console.log('Fehlendes HTML-Beispiel: Ersatztext und Wiederholung')
  await page.close()
}
