module.exports = async (p, { load, controls, settle, assert }) => {
  const { role, click, button, focus, visible, key } = controls(p)
  const show = (part) => load(p, 'layouts', part)
  await show('reading')
  await p.evaluate(() => {
    document.documentElement.style.fontSize = '32px'
  })
  try {
    const compact = await p.locator('#live').evaluate((el) => el.offsetWidth < 19 * 32)
    assert.equal(await p.getByRole('columnheader').count(), compact ? 2 : 4)
    if (compact) {
      assert.match(await p.getByRole('row').nth(1).innerText(), /09:00 Uhr\s+45 Min.\s+Mit Sam/)
    }
  } finally {
    await p.evaluate(() => {
      document.documentElement.style.removeProperty('font-size')
    })
  }
  await role('link', 'Zu den Terminen').tap()
  await focus(role('heading', 'Termine'))
  await role('link', 'Zum Seitenanfang').click()
  await focus(role('heading', 'Begehung im Garten'))
  await show('garden')
  const open = button('Lageplan öffnen')
  await open.tap()
  const plan = role('complementary', 'Lageplan')
  await focus(role('heading', 'Lageplan'))
  assert(await plan.isVisible())
  const initial = p.viewportSize()
  try {
    await p.setViewportSize({ width: 698, height: 360 })
    await settle(p)
    assert.equal(
      await p
        .locator('.ly-garden')
        .evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length),
      2,
    )
    await p.setViewportSize({ width: 320, height: 200 })
    await settle(p)
    assert(
      await p
        .locator('#map-title')
        .evaluate((e) => e === document.activeElement && e.getBoundingClientRect().bottom <= innerHeight),
    )
  } finally {
    await p.setViewportSize(initial)
  }
  await key('Escape')
  await focus(open)
  await click('Lageplan öffnen')
  await button('Schliessen').tap()
  await focus(open)
  await show('contact')
  await role('radio', 'Brief').tap()
  await click('Kontakt übernehmen')
  await visible('Übernommen · Alex · Brief')
  await show('fields')
  await click('Angaben prüfen')
  const group = role('radiogroup', 'Wie möchtest du antworten? (erforderlich)')
  await focus(role('radio', 'E-Mail'))
  assert.equal(await group.getAttribute('aria-invalid'), 'true')
  assert.equal(await group.getAttribute('aria-describedby'), 'channel-error')
  await p.locator('#person').fill('Alex')
  await visible('Wähle E-Mail oder Brief.')
  assert.equal(await group.getAttribute('aria-invalid'), 'true')
  await key('Tab')
  await key('ArrowDown')
  await click('Angaben prüfen')
  await visible('Antwort per Brief gewählt.')
  assert.equal(await group.getAttribute('aria-invalid'), 'false')
  await click('Angaben zurücksetzen')
  await focus(p.locator('#person'))
  assert.equal(await p.locator('#person').inputValue(), '')
  assert.equal(await p.locator('[role=radio][aria-checked=true]').count(), 0)
  await click('Angaben prüfen')
  await visible('Wähle E-Mail oder Brief.')
  assert.equal(await group.getAttribute('aria-invalid'), 'true')
  await show('headings')
  await click('Projekt anlegen')
  await visible('Gewählt · Projekt anlegen')
  const more = button('Weitere')
  await more.focus()
  await key('Enter')
  await settle(p)
  await role('menuitem', 'Drucken').waitFor()
  await key('Escape')
  await focus(more)
  await more.tap()
  await role('menuitem', 'Link kopieren').tap()
  await visible('Gewählt · Link kopieren')
  await show('frame')
  await key('Tab')
  await focus(role('link', 'Zum Hauptinhalt').first())
  await key('Enter')
  await focus(p.locator('#full-title'))
  const menu = button('Menü öffnen')
  await menu.tap()
  const area = role('navigation', 'Hauptnavigation schmal')
  await area.getByText('Rechnungen').focus()
  await key('Escape')
  await focus(menu)
  await menu.tap()
  await area.getByText('Rechnungen').tap()
  await focus(p.locator('#compact-title'))
  await visible('Bereich · Rechnungen')
  assert(await area.isHidden())
  await show('status')
  const region = role('region', 'Projektansicht')
  const side = role('complementary', 'Projektstatus und Verantwortung')
  await region.focus()
  await key('End')
  await settle(p)
  assert(await region.evaluate((e) => e.scrollTop > 0))
  assert(
    await side.evaluate(
      (e) => e.getBoundingClientRect().bottom <= e.parentElement.getBoundingClientRect().bottom + 1,
    ),
  )
  await show('entries')
  for (const name of ['Projekte', 'Rechnungen', 'Kontakte', 'Support']) {
    await button(name).tap()
    await focus(role('heading', name))
    await click('Zurück zur Übersicht')
    await focus(button(name))
  }
  await show('activity')
  await role('table', /Änderungen im Kundenportal/).waitFor()
  const scroller = role('region', 'Aktivitäten durchblättern')
  await scroller.focus()
  await key('End')
  await settle(p)
  assert(await scroller.evaluate((e) => e.scrollTop > 0))
  const top = (await scroller.boundingBox()).y
  assert(Math.abs((await role('columnheader', 'Aktivität').boundingBox()).y - top) <= 1)
  await p.setViewportSize({ width: 320, height: 660 })
  await p.evaluate(() => {
    document.documentElement.style.fontSize = '32px'
  })
  await settle(p)
  const header = role('columnheader', 'Aktivität')
  const sticky = await header.evaluate((el) => getComputedStyle(el).position === 'sticky')
  assert.equal(await scroller.getAttribute('tabindex'), sticky ? '0' : null)
  if (sticky) assert((await header.boundingBox()).height <= (await scroller.boundingBox()).height / 4)
  else assert(await scroller.evaluate((e) => e.scrollHeight === e.clientHeight))
}
