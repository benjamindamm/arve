module.exports = async function inputs(p, { load, controls, settle, assert }) {
  const { role, button, click, key, esc, visible, focus } = controls(p)
  await load(p, 'button')
  await click('PDF vorbereiten')
  assert.equal(await p.locator('button[aria-busy=true]').count(), 1)
  await visible(/Vorschau bereit/)
  await load(p, 'button', 'states')
  const sizes = await p
    .locator('.sample .cn-button')
    .evaluateAll((buttons) =>
      buttons.map((el) => [el.offsetHeight, el.className.includes('-size-icon') ? el.offsetWidth : null]),
    )
  assert.deepEqual(
    sizes,
    [24, 28, 32, 36].flatMap((size) => [
      [size, null],
      [size, size],
    ]),
  )
  await load(p, 'button', 'compare')
  await click('Löschen …')
  await focus(button('Abbrechen').last())
  await esc()
  await focus(button('Löschen …'))
  await click('Löschen …')
  await click('Entwurf löschen')
  await focus(button('Beispiel zurücksetzen'))
  for (const [part, value] of [
    ['task', '30'],
    ['compare', '    '],
    ['compare', 'Sommerplanung'],
  ]) {
    await load(p, 'input', part)
    const input = role('textbox', /Pflichtfeld/)
    await input.fill(value)
    assert.equal(await p.getByRole('alert').count(), 0)
    const top = (await button('Übernehmen').boundingBox()).y
    await button('Übernehmen').tap()
    await focus(input)
    assert.equal((await button('Übernehmen').boundingBox()).y, top)
    assert.equal(await input.getAttribute('aria-invalid'), 'true')
    assert.equal(await p.getByRole('alert').count(), 1)
  }
  await load(p, 'input')
  const field = p.locator('input').first()
  await field.fill('30')
  assert(!(await p.getByText('Gib vier Ziffern ein.').isVisible()))
  await key('Tab')
  await visible('Gib vier Ziffern ein.')
  await field.fill('3011')
  await click('Übernehmen')
  await visible('Übernommen · 3011')
  await load(p, 'input', 'compare')
  const project = role('textbox', /Projektname/)
  const name = 'a'.repeat(40) + '👨‍👩‍👧'
  await project.fill(name)
  assert.equal(await project.inputValue(), name)
  await visible('41 von 40 Zeichen')
  await visible('Entferne ein Zeichen.')
  await click('Übernehmen')
  await focus(project)
  await project.fill(name.slice(1))
  await click('Übernehmen')
  await visible('Übernommen · ' + name.slice(1))
  await load(p, 'checkbox', 'compare')
  const parent = role('checkbox', 'Alle Projekte')
  assert.equal(await parent.getAttribute('aria-checked'), 'mixed')
  assert.deepEqual(
    await parent.evaluate((el) => [
      el.offsetWidth,
      el.offsetHeight,
      getComputedStyle(el, '::before').content,
    ]),
    [16, 16, 'none'],
  )
  await parent.click()
  await visible('2 von 2 ausgewählt')
  await parent.click()
  await visible('0 von 2 ausgewählt')
  await load(p, 'switch')
  const s = role('switch', 'Wochenbericht')
  await s.tap()
  await s.tap({ force: true })
  await visible(/Speichern fehlgeschlagen/)
  assert.equal(await s.getAttribute('aria-checked'), 'false')
  await s.click()
  await visible('Gespeichert · Ein')
  await load(p, 'switch', 'compare')
  const restricted = p.getByRole('switch', { name: 'Tagesbericht', exact: true })
  assert.equal(await restricted.count(), 2)
  for (const control of await restricted.all()) {
    assert(await control.isDisabled())
    assert.equal(await control.getAttribute('aria-checked'), 'false')
    const message = await control.evaluate((el) => {
      const hint = document.getElementById(el.getAttribute('aria-describedby'))
      return hint.parentElement.innerText
    })
    assert.equal(message, 'Aus · Nur Admins können ihn ändern.')
    assert.equal(
      await control.evaluate(
        (el) => document.getElementById(el.getAttribute('aria-describedby')).textContent,
      ),
      'Nur Admins können ihn ändern.',
    )
  }
  const variants = await role('switch').evaluateAll((switches) =>
    switches.map((el) => [el.offsetWidth, el.offsetHeight, el.getAttribute('aria-checked')]),
  )
  assert.deepEqual(variants, [
    [32, 18, 'true'],
    [32, 18, 'false'],
    [24, 14, 'true'],
    [24, 14, 'false'],
  ])
  await load(p, 'field')
  assert.equal(await field.getAttribute('aria-describedby'), 'delivery problem')
  await field.fill('lea@example.ch')
  assert.equal(await field.getAttribute('aria-describedby'), 'delivery')
  await load(p, 'input-group')
  await click('Leeren')
  await focus(field)
  assert.equal(await field.inputValue(), '')
  await load(p, 'input-otp', 'compare')
  await click('Neuen Code anfordern')
  await focus(field)
  assert.equal(await field.inputValue(), '')
  await load(p, 'native-select', 'compare')
  await click('Region prüfen')
  await visible('Wähle eine verfügbare Region.')
  await p.locator('select').selectOption('Schweiz')
  await visible('Verfügbar · Schweiz')
  await load(p, 'select')
  const shipping = role('combobox', 'Versandart')
  await shipping.focus()
  await key('Enter')
  await role('option', 'Standard').waitFor()
  await key('ArrowDown')
  await key('Enter')
  await focus(shipping)
  assert.equal(await p.locator('#cost').innerText(), 'Zuschlag · CHF 12')
  assert.equal(await p.getByRole('status').textContent(), 'Versandart. Express. Zuschlag · CHF 12')
  await key('Enter')
  await role('option', 'Standard').waitFor()
  await key('End')
  await esc()
  await focus(shipping)
  assert((await shipping.innerText()).includes('Express'))
  await load(p, 'select', 'states')
  await click('Orte aktualisieren')
  await visible(/Bahnhof Bern ist entfallen/)
  await p.locator('#destination').click()
  await role('option', 'Bahnhof · Basel').click()
  await visible('Gewählt · Bahnhof · Basel')
  await load(p, 'radio-group')
  assert.equal(await p.locator('[role=radio][aria-checked=true]').count(), 0)
  await click('Auswahl prüfen')
  await focus(p.locator('[role=radio]').first())
  await key('ArrowRight')
  await visible('Zuschlag · CHF 12')
  // The assistive actions sit on either side of the portalled list. Test both actions
  // by their accessible name without trying to target the visually hidden hit area.
  for (const [index, part] of ['task', 'compare'].entries()) {
    await load(p, 'combobox', part)
    const pick = role('combobox', 'Abholort (Pflichtfeld)')
    await pick.focus()
    await key('ArrowDown')
    await role('listbox').waitFor()
    const close = role('button', 'Trefferliste schliessen')
    await close.first().waitFor({ state: 'attached' })
    assert.equal(await close.count(), 2)
    assert.equal(await role('button', 'Dismiss').count(), 0)
    await close.nth(index).evaluate((action) => action.click())
    await role('listbox').waitFor({ state: 'hidden' })
    // Closing an uncommitted query clears it without selecting any of the hits.
    assert.equal(await pick.inputValue(), '')
    await focus(pick)
    await visible('Noch kein Abholort gewählt')
  }
  await load(p, 'combobox')
  const box = p.getByRole('combobox').first()
  await box.fill('xyz')
  const none = p.getByText('Kein Abholort gefunden. Kürze die Suche.')
  await none.waitFor()
  const inputBox = await box.boundingBox()
  assert((await none.boundingBox()).y >= inputBox.y + inputBox.height)
  await box.fill('Basel')
  await key('ArrowDown')
  await key('Enter')
  await visible(/Gewählt · Basel/)
  await load(p, 'slider')
  await click('5 Prozentpunkte mehr')
  assert.equal(await p.locator('select').inputValue(), '45')
  await load(p, 'textarea')
  const area = p.locator('textarea')
  const v = await area.inputValue()
  assert(v.length > 80)
  await click('Übernehmen')
  await focus(area)
  assert.equal(await area.inputValue(), v)
  for (const letter of ['ä', 'a\u0308', '👩🏽‍💻']) {
    await area.fill(letter.repeat(81))
    await visible('81 von 80 Zeichen')
    await visible('Kürze den Text um ein Zeichen.')
    await area.fill(letter.repeat(80))
    await visible('80 von 80 Zeichen')
    assert.equal(await area.getAttribute('aria-invalid'), 'false')
  }
  await area.fill(v.slice(0, 80))
  await click('Übernehmen')
  await visible('Rückmeldung in der Vorschau übernommen.')
  await load(p, 'field')
  const recipient = role('textbox', /E-Mail/)
  await recipient.fill('alex.@example.com')
  await visible('Entferne den Punkt vor dem @.')
  assert.equal(await recipient.getAttribute('aria-invalid'), 'true')
  await recipient.fill('a.b+post@news.example.ch')
  assert.equal(await recipient.getAttribute('aria-invalid'), 'false')
  await load(p, 'questionnaire', 'compare')
  const address = role('textbox', 'Empfängeradresse')
  await address.fill('alex.@example.com')
  await visible('Vorschau · Mit Risiken · Adresse prüfen')
  await address.fill('a.b+post@news.example.ch')
  await visible('Vorschau · Mit Risiken · An a.b+post@news.example.ch')
  await role('checkbox', 'Per E-Mail senden').click()
  await visible('Vorschau · Mit Risiken · Kein Versand')
  assert.equal(await p.locator('input[type=email]').count(), 0)
}
