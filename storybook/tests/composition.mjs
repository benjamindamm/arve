import assert from 'node:assert/strict'

// Hold the first index open in both the portal and the native manager. The second
// library must work without waiting for the first request or its timeout.
export async function testComposition(browser, url) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 860 } })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.setDefaultTimeout(9000)
  const first = 'http://127.0.0.1:6307/bibliotheken/shadcn/index.json'
  const story = 'komponenten-button--aufgabe'
  const routeFor = (ref) => '?path=/story/' + ref + '_' + story
  const manager = page.frameLocator('iframe[name="arve-manager"]')
  const fixture = manager.frameLocator('iframe[src*="refId=fixture"]')
  const hold = Promise.withResolvers()
  let pending = 0
  await page.route(first, async (route) => {
    pending++
    await hold.promise
    await route.continue()
  })
  try {
    await page.goto(url + routeFor('fixture'))
    await fixture.getByRole('button', { name: 'Prüfbibliothek' }).click()
    const label = manager.locator('#control-label')
    await label.selectOption({ label: 'Senden' })
    await fixture.getByRole('button', { name: 'Senden' }).waitFor()
    assert(pending >= 2)
    assert.equal(await page.getByText(/shadcn ist nicht erreichbar/).count(), 0)
    hold.resolve()
    const more = page.getByRole('button', { name: 'Weitere Optionen' })
    await more.click()
    await page.getByRole('menuitem', { name: 'shadcn', exact: true }).waitFor()
    const original = page.getByRole('menuitem', { name: 'Original öffnen' })
    assert.equal(await original.getAttribute('href'), 'http://127.0.0.1:6308/fixture/?path=/story/' + story)
    const [plain] = await Promise.all([page.waitForEvent('popup'), original.click()])
    await plain
      .frameLocator('#storybook-preview-iframe')
      .getByRole('button', { name: 'Prüfbibliothek' })
      .click()
    await plain.close()

    // Leave the control changed. No value from this library may reach the other
    // server, even though both stories have the same local ID.
    const embedded = page.frame({ name: 'arve-manager' })
    await embedded.waitForURL((url) => url.searchParams.get('args')?.includes('Senden'))
    const requests = []
    page.on('request', (request) => {
      const target = new URL(request.url())
      if (target.pathname.endsWith('/iframe.html') && target.searchParams.get('refId') === 'shadcn')
        requests.push(target)
    })
    async function openStory(ref) {
      await page.getByRole('button', { name: /^Suchen\b/ }).click()
      const dialog = page.getByRole('dialog')
      await dialog.getByLabel('System filtern').selectOption(ref)
      await dialog.getByRole('searchbox').fill('Button')
      await dialog.locator('a[href="' + routeFor(ref) + '"]').click()
      await page.waitForURL(url + routeFor(ref))
    }
    const other = manager.frameLocator('iframe[src*="refId=shadcn"]')
    const action = other.getByRole('button', { name: 'PDF vorbereiten' })
    await openStory('shadcn')
    await action.waitFor()
    assert(requests.length > 0)
    assert(requests.every((target) => !target.searchParams.has('args')))

    // Park the other preview on Docs, then switch between the identical Story IDs.
    const docs = '?path=/docs/shadcn_komponenten-button--handbuch'
    const handbook = other.locator('[data-page="shadcn-button"]')
    await page
      .getByRole('navigation', { name: 'Schnellzugriff' })
      .locator('a[href="' + docs + '"]')
      .click()
    await handbook.waitFor()
    await openStory('fixture')
    const changed = fixture.getByRole('button', { name: 'Senden' })
    await changed.waitFor()
    await openStory('shadcn')
    await action.waitFor()
    await page.goBack()
    await changed.waitFor()
    await page.goBack()
    await handbook.waitFor()
    await page.goForward()
    await changed.waitFor()
    await page.goForward()
    await action.waitFor()
    await page.waitForURL(url + routeFor('shadcn'))
    assert.deepEqual(errors, [])
  } finally {
    hold.resolve()
    await page.close()
  }
}
