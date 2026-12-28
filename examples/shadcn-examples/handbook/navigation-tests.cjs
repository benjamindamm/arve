module.exports = async function navigation(p, { load, controls, settle, assert }) {
  const { role, button, click, key, esc, visible, focus } = controls(p)
  const link = (t) => role('link', t)
  await load(p, 'breadcrumb')
  await role('navigation', 'Seitenpfad').waitFor()
  await link('Bauprojekte').click()
  await focus(role('heading', 'Bauprojekte'))
  await link(/Schulhaus/).click()
  await visible(/Neubau/)
  await load(p, 'breadcrumb', 'compare')
  await click('Zwischenebenen anzeigen')
  await role('menuitem', 'Öffentliche Gebäude').click()
  await focus(role('heading', 'Öffentliche Gebäude'))
  assert.equal(new URL(p.url()).hash, '#ebene-2')
  await p.reload()
  await visible('Öffentliche Gebäude')
  await link('Planung').click()
  await focus(role('heading', 'Planung'))
  await p.goBack()
  await role('heading', 'Öffentliche Gebäude').waitFor()
  await load(p, 'carousel')
  assert.equal(await p.getByRole('button', { name: /öffnen/ }).count(), 1)
  await key('Tab')
  await key('Tab')
  await focus(button('Übersicht öffnen'))
  await key('Tab')
  await focus(button('Vorheriger Bericht'))
  await key('ArrowRight')
  await visible('Bericht 2 von 3')
  await click('Erträge öffnen')
  await visible(/CHF 12 400/)
  await key('ArrowRight')
  await visible('Bericht 3 von 3')
  await focus(role('region', 'Berichte Oktober'))
  await click('Kosten öffnen')
  await visible(/CHF 8 200/)
  await load(p, 'carousel', 'compare')
  assert.equal(await button('Nächster Bericht').getAttribute('aria-disabled'), 'true')
  await click('Vorheriger Bericht')
  await visible('Bericht 2 von 3')
  await load(p, 'command')
  // Loading an earlier inline command must not displace a later section.
  const commandURL = p.url()
  // Use a real, public Arve page when testing deployed frames.
  if (process.env.EXAMPLE_URL) {
    await p.goto(process.env.HANDBOOK_URL || 'http://127.0.0.1:3010/handbook/icons/lucide/LICENSE.txt')
  }
  await p.setContent(
    '<!doctype html><iframe width="280" height="370" style="display:block"></iframe><div style="height:1600px"></div>',
  )
  const target = await p.evaluate((src) => {
    scrollTo(0, document.body.scrollHeight)
    document.querySelector('iframe').src = src
    return scrollY
  }, commandURL)
  assert(target > 1000)
  await p
    .frameLocator('iframe')
    .locator('[role="option"][aria-selected="true"]')
    .first()
    .waitFor({ state: 'attached' })
  await settle(p)
  assert.equal(await p.evaluate(() => scrollY), target, 'inline commands leave the reading position intact')
  await load(p, 'command')
  const search = p.locator('input')
  async function activeCommand(text) {
    const id = await search.getAttribute('aria-activedescendant')
    if (!text) {
      assert.equal(id, null)
      return
    }
    const match = role('option', text)
    assert.equal(await match.getAttribute('aria-selected'), 'true')
    assert.equal(id, await match.getAttribute('id'))
  }
  async function singleRing() {
    const rings = await search.evaluate((el) =>
      [el, el.closest('[data-slot="input-group"]')].map((control) => getComputedStyle(control).outlineStyle),
    )
    assert.deepEqual(rings, ['none', 'solid'], 'the search icon and text share one focus ring')
  }
  await search.focus()
  await singleRing()
  await activeCommand('Bericht speichern')
  await search.fill('kein ziel')
  await visible(/Kein Befehl gefunden/)
  await activeCommand(null)
  await click('Suche leeren')
  await focus(search)
  await activeCommand('Bericht speichern')
  await search.fill('export')
  await activeCommand('Bericht exportieren')
  await key('Enter')
  await visible('Export vorbereitet.')
  assert.equal(await search.inputValue(), 'export')
  await activeCommand('Bericht exportieren')
  await click('Suche leeren')
  await activeCommand('Bericht speichern')
  assert.equal(await p.locator('.feedback').textContent(), '')
  assert(await p.locator('.feedback').evaluate((el) => getComputedStyle(el).display !== 'none'))
  await load(p, 'command', 'compare')
  await button('Befehle öffnen').focus()
  await key('Enter')
  await focus(search)
  await activeCommand('Bericht speichern')
  // A modal must not suppress the live region that announces its result on close.
  assert(
    await p
      .locator('.feedback')
      .evaluate(
        (el) => el.getAttribute('aria-live') === 'polite' && !el.closest('[inert],[aria-hidden="true"]'),
      ),
  )
  await singleRing()
  await key('ArrowDown')
  const result = role('option', 'Bericht exportieren')
  await settle(p)
  assert.equal(await search.getAttribute('aria-activedescendant'), await result.getAttribute('id'))
  assert(
    await result.evaluate((el) => {
      const s = getComputedStyle(el)
      return s.outlineStyle === 'solid' && parseFloat(s.outlineOffset) <= -2
    }),
  )
  await esc()
  await focus(button('Befehle öffnen'))
  await click('Befehle öffnen')
  await search.fill('export')
  await activeCommand('Bericht exportieren')
  await search.fill('speichern')
  await activeCommand('Bericht speichern')
  await key('Enter')
  await visible('Bericht gespeichert.')
  await focus(button('Befehle öffnen'))
  for (const viewport of [
    { width: 260, height: 262 },
    { width: 320, height: 200 },
  ]) {
    await p.setViewportSize(viewport)
    await load(p, 'command', 'compare')
    await button('Befehle öffnen').tap()
    await role('option', 'Bericht exportieren').tap()
    await visible('Export vorbereitet.')
  }
  await p.setViewportSize({ width: 320, height: 640 })
  for (const part of ['task', 'compare']) {
    await load(p, 'kbd', part)
    await search.fill('Bilanz')
    if (part === 'compare') {
      await key('Tab')
      await focus(button('Titel übernehmen'))
      await key('Enter')
    } else await key('Control+Enter')
    await visible('Zuletzt übernommen · Bilanz')
    await search.fill('')
    await visible('Gib zuerst einen Titel ein.')
    await load(p, 'navigation-menu', part)
    const opener = part === 'task' ? 'Berichte' : 'Bereich wählen'
    await role('navigation', 'Hauptnavigation').waitFor()
    const bounds = await button(opener).boundingBox()
    await p.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
    await button(opener).tap()
    await link('Kostenbericht').tap()
    await visible('CHF 8 200')
    await focus(role('heading', 'Kostenbericht'))
    assert.equal(await button(opener).getAttribute('aria-expanded'), 'false')
    await button(opener).tap()
    assert.equal(await link('Kostenbericht').getAttribute('aria-current'), 'page')
    await esc()
    await p.mouse.move(305, 540)
    await button(opener).focus()
    await key('Enter')
    await settle(p)
    assert.equal(await link('Kostenbericht').getAttribute('aria-current'), 'page')
    await esc()
    await p.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2, { steps: 8 })
    await link('Kostenbericht').waitFor()
    await p.mouse.move(305, 540)
    await link('Kostenbericht').waitFor({ state: 'hidden' })
  }
  for (const part of ['task', 'compare', 'states']) {
    await load(p, 'sidebar', part)
    if (part === 'states') {
      await click('Bereiche')
      await esc()
      await focus(button('Bereiche'))
      await button('Bereiche').tap()
    }
    await role('navigation', 'Arbeitsbereiche').waitFor()
    await link('Umsatzbericht').tap()
    await focus(role('heading', 'Umsatzbericht'))
    await visible('CHF 12 400')
    if (part === 'states') await click('Bereiche')
    assert.equal(await link('Umsatzbericht').getAttribute('aria-current'), 'page')
  }
  await load(p, 'pagination')
  await click('Entfernen')
  await focus(role('heading', 'Bern · 3–4 von 4 Projekten'))
  assert.equal(await button('Seite 2').getAttribute('aria-current'), 'page')
  await button('Seite 1').click()
  await visible('Garten')
  await link('Alter Link zur Seite 3').click()
  await focus(role('heading', 'Bern · 3–4 von 4 Projekten'))
  await load(p, 'pagination', 'compare')
  for (const width of [260, 320, 580, 980]) {
    await p.setViewportSize({ width, height: 740 })
    await load(p, 'pagination', 'compare')
    const start = p.getByRole('navigation').first()
    const next = start.getByRole('button', { name: 'Nächste Seite' })
    const target = await next.boundingBox()
    for (const page of [2, 3, 4]) {
      await p.touchscreen.tap(target.x + target.width / 2, target.y + target.height / 2)
      await settle(p, 110)
      assert.equal(await start.locator('[aria-current=page]').textContent(), String(page))
      const after = await next.boundingBox()
      assert(Math.abs(target.x - after.x) < 1 && Math.abs(target.y - after.y) < 1)
    }
  }
  await p.setViewportSize({ width: 320, height: 640 })
  await p.getByRole('navigation').nth(1).getByRole('button', { name: 'Nächste Seite', exact: true }).click()
  await focus(role('heading', 'Bern · 29–30 von 54 Projekten'))
  async function assertInsetFocus(target) {
    await focus(target)
    const visible = await target.evaluate((el) => {
      const style = getComputedStyle(el)
      const width = parseFloat(style.outlineWidth)
      return (
        el.matches(':focus-visible') &&
        style.outlineStyle === 'solid' &&
        width >= 2 &&
        width + parseFloat(style.outlineOffset) <= 0
      )
    })
    assert.ok(visible, 'Keyboard focus must fit inside the scrollport')
  }
  for (const part of ['task', 'compare']) {
    await load(p, 'tabs', part)
    await key('Tab')
    await key('ArrowRight')
    const targetTab = role('tab', 'Einzelheiten').first()
    await assertInsetFocus(targetTab)
    assert.equal(await targetTab.getAttribute('aria-selected'), String(part !== 'task'))
    await key('Enter')
    await visible('18 abgeschlossen im Inland')
    await key('Tab')
    await focus(p.getByRole('tabpanel').first())
    if (part === 'compare') {
      await key('Tab')
      await key('ArrowRight')
      await assertInsetFocus(role('tab', 'Einzelheiten').last())
      assert.equal(await role('tab', 'Einzelheiten').last().getAttribute('aria-selected'), 'true')
    }
    await load(p, 'toggle-group', part)
    const group = p.getByRole('group', { name: 'Textformat' })
    const first = button(part === 'task' ? 'Fett' : 'Fett formatieren')
    const tool = button(part === 'task' ? 'Kursiv' : 'Kursiv formatieren')
    assert.equal(await group.getByRole('button').count(), 2)
    const [a, b] = await Promise.all([first.boundingBox(), tool.boundingBox()])
    assert(a.height >= 44 && b.height >= 44)
    if (part === 'task') {
      assert.equal(a.y, b.y)
      assert.equal(a.x + a.width, b.x)
      assert.equal(await first.evaluate((el) => getComputedStyle(el).borderTopRightRadius), '0px')
      assert.equal(await tool.evaluate((el) => getComputedStyle(el).borderTopLeftRadius), '0px')
    } else {
      assert.equal(a.x, b.x)
      assert(b.y > a.y + a.height)
    }
    await key('Tab')
    await assertInsetFocus(first)
    await key(part === 'task' ? 'ArrowRight' : 'ArrowDown')
    await assertInsetFocus(tool)
    assert.equal(await tool.getAttribute('aria-pressed'), 'false')
    assert.equal(await first.getAttribute('aria-pressed'), 'true')
    await tool.tap()
    assert.equal(await tool.getAttribute('aria-pressed'), 'true')
    const title = p.getByText('Rückblick auf den Oktober', { exact: true })
    assert.deepEqual(await title.evaluate((el) => [el.style.fontWeight, el.style.fontStyle]), ['700', 'italic'])
    await first.tap()
    assert.deepEqual(await title.evaluate((el) => [el.style.fontWeight, el.style.fontStyle]), ['400', 'italic'])
    await click('Bericht anheften')
    await visible('Bericht angeheftet')
    assert.equal(await first.getAttribute('aria-pressed'), 'false')
    assert.equal(await tool.getAttribute('aria-pressed'), 'true')
  }
}
