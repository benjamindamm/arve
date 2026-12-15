module.exports = async (p, { load, controls, settle, assert }) => {
  const { key, visible, role, focus, click, button, esc } = controls(p)
  const show = (part) => load(p, 'foundations', part)
  await show('finish')
  for (const tone of ['Hell', 'Dunkel']) {
    await key('Tab')
    await focus(button('Bericht speichern · ' + tone))
    await key('Enter')
  }
  assert.equal(await p.getByText('✓ Bericht gespeichert').count(), 2)
  await show('titles')
  const lines = await p
    .locator('article h1')
    .evaluateAll((xs) => xs.map((el) => el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight)))
  assert(lines[1] > lines[0] && lines[2] < lines[1], JSON.stringify(lines))
  assert.deepEqual(
    await p.locator('article h2').evaluateAll((xs) => xs.map((x) => getComputedStyle(x).fontSize)),
    ['24px', '24px', '20px'],
  )
  await show('availability')
  const confirm = button('Angaben bestätigen')
  const ready = role('checkbox', 'Angaben vollständig')
  assert(await confirm.isDisabled())
  await key('Tab')
  await focus(ready)
  await key('Space')
  await key('Tab')
  await focus(confirm)
  await key('Enter')
  await visible('Angaben bestätigt.')
  await focus(confirm)
  assert.equal(await confirm.getAttribute('aria-disabled'), 'true')
  await key('Space')
  await focus(confirm)
  await ready.tap()
  assert(await confirm.isDisabled())
  await ready.tap()
  assert(await confirm.isEnabled())
  await confirm.tap()
  await visible('Angaben bestätigt.')
  await show('access')
  await key('Tab')
  await focus(role('link', 'Zum Hauptinhalt'))
  await key('Enter')
  await focus(role('heading', 'Wie oft senden?'))
  await key('Tab')
  await focus(role('radio', 'Wöchentlich'))
  await key('ArrowDown')
  await focus(role('radio', 'Monatlich'))
  await visible('Versand · Wöchentlich')
  await key('Tab')
  await key('Enter')
  await focus(button('Übernehmen'))
  await visible('Versand · Monatlich')
  assert.equal(await role('status').textContent(), 'Gespeichert · Monatlich')
  await show('theme')
  const first = role('textbox', /Hell/),
    second = role('textbox', /Dunkel/)
  const edges = await p
    .locator('.fs-theme input')
    .evaluateAll((xs) => xs.map((el) => getComputedStyle(el).borderTopColor))
  assert.deepEqual(edges, ['rgb(148, 49, 38)', 'rgb(241, 148, 138)'])
  const labelColors = await p
    .locator('.fs-theme label')
    .evaluateAll((xs) => xs.map((el) => getComputedStyle(el).color))
  assert.deepEqual(labelColors, ['rgb(23, 23, 23)', 'rgb(250, 250, 250)'])
  await key('Tab')
  await focus(first)
  assert.equal(await first.evaluate((e) => getComputedStyle(e).outlineWidth), '2px')
  for (const field of [first, second]) {
    for (const value of ['alex.@example.ch', '.a@example.ch', 'a..b@example.ch', 'a@b..ch', 'a@b-.ch']) {
      await field.fill(value)
      assert.equal(await field.getAttribute('aria-invalid'), 'true')
    }
  }
  await first.fill('alex.s+post@news.example.ch')
  await visible('Format stimmt.')
  await first.fill('alex@example.ch')
  await visible('Format stimmt.')
  assert.equal(await second.getAttribute('aria-invalid'), 'true')
  await p.emulateMedia({ forcedColors: 'active' })
  await key('Tab')
  await focus(second)
  assert.equal(await second.evaluate((e) => getComputedStyle(e).borderStyle), 'dashed')
  assert.equal(await second.evaluate((e) => getComputedStyle(e).outlineStyle), 'solid')
  await p.emulateMedia({ forcedColors: 'none' })
  await show('layers')
  assert.equal(await p.locator('.fs-popup').count(), 2)
  await show('measure')
  const paragraphs = p.locator('.fs-measure p')
  assert.equal(await paragraphs.nth(0).textContent(), await paragraphs.nth(1).textContent())
  assert((await paragraphs.first().boundingBox()).width < (await paragraphs.last().boundingBox()).width)
  assert.equal(await paragraphs.first().evaluate((e) => getComputedStyle(e).lineHeight), '26px')
  await show('rings')
  for (const [i, t] of ['6 px', '10 px', 'Pille', 'Kreis'].entries()) {
    const target = button('Export · ' + t)
    await key('Tab')
    await focus(target)
    assert.deepEqual(
      await target.evaluate((e) => [
        getComputedStyle(e).outlineWidth,
        getComputedStyle(e).outlineOffset,
        getComputedStyle(e).borderRadius,
      ]),
      ['2px', '2px', i < 2 ? t.replace(' ', '') : '999px'],
    )
  }
  await key('Tab')
  await focus(button('Eine Kopie weniger'))
  await key('Tab')
  await focus(button('Eine Kopie mehr'))
  await key('Space')
  await visible('Kopien · 2')
  await show('export')
  const checkRow = async (loc) => {
    await focus(loc)
    assert(
      await loc.evaluate((el) => {
        const s = getComputedStyle(el)
        return (
          s.outlineStyle === 'solid' && parseFloat(s.outlineWidth) >= 2 && parseFloat(s.outlineOffset) <= -2
        )
      }),
    )
  }
  await button('Aktionen').focus()
  await key('Enter')
  await checkRow(role('menuitem', 'Projekt exportieren'))
  await key('Enter')
  await focus(role('combobox', 'Format'))
  await key('Enter')
  await role('option', 'CSV').waitFor()
  await key('End')
  await checkRow(role('option', 'CSV'))
  await esc()
  await focus(role('combobox', 'Format'))
  await esc()
  await focus(button('Aktionen'))
  await button('Aktionen').tap()
  await role('menuitem', 'Projekt exportieren').tap()
  await role('combobox').tap()
  await role('option', 'CSV').tap()
  await click('Exportieren')
  await visible('CSV gewählt · Probe ohne Download')
  await focus(button('Aktionen'))
  await show('contact')
  await click('Details öffnen')
  await focus(button('Details schliessen'))
  assert.equal(await p.getByText('alex@example.org').count(), 2)
  assert.equal(
    await p
      .locator('.fs-contact')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
    'none',
  )
  await click('Details schliessen')
  await show('travel')
  const x = () =>
    p
      .locator('.fs-travel figure span')
      .evaluateAll((xs) => xs.map((x) => parseFloat(getComputedStyle(x).left)))
  assert.deepEqual(await x(), [0, 0, 0])
  await click('Detail öffnen')
  assert.deepEqual(await x(), [16, 80, 80])
  await click('Detail schliessen')
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await click('Detail öffnen')
  await settle(p, 93)
  const opposite = await x()
  assert(opposite[1] > 0 && opposite[1] < 80)
  assert.equal(opposite[2], 80)
  await click('Detail schliessen')
  await settle(p, 400)
  assert.deepEqual(await x(), [0, 0, 0])
  await focus(button('Detail öffnen'))
  await p.emulateMedia({ reducedMotion: 'reduce' })
}
