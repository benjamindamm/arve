module.exports = async function information(p, { load, controls, settle, assert }) {
  const { role, button, click, key, esc, visible, focus } = controls(p)
  await load(p, 'avatar', 'compare')
  const owner = role('group', 'Nora Keller')
  assert.equal(await owner.locator('[data-slot="avatar"]').count(), 3)
  const unknown = p.getByText('Unbekannte Person', { exact: true })
  assert.equal(await unknown.locator('..').locator('[data-slot="avatar"]').count(), 1)
  assert(
    (await unknown.boundingBox()).y >= (await owner.boundingBox()).y + (await owner.boundingBox()).height,
  )
  const initials = p.locator('[data-slot="avatar-fallback"]').first()
  assert.equal((await initials.textContent()).trim(), 'NK')
  const largeText = await p.addStyleTag({
    content: '[data-slot="avatar-fallback"]{font-size:20px !important}',
  })
  await p.waitForFunction(() => document.querySelector('[data-slot="avatar-fallback"]').innerText === 'N')
  await largeText.evaluate((el) => el.remove())
  await p.waitForFunction(() => document.querySelector('[data-slot="avatar-fallback"]').innerText === 'NK')
  await load(p, 'accordion', 'compare')
  await button('Was bringe ich mit?').first().click()
  await button('Was bringe ich mit?').last().click()
  assert.deepEqual(
    await button('Anreise').evaluateAll((a) => a.map((b) => b.getAttribute('aria-expanded'))),
    ['false', 'true'],
  )
  await load(p, 'alert')
  await click('Erneut speichern')
  await visible('Gespeichert · Sommerfest')
  await p.locator('input').fill('Winterfest')
  await visible('Ungespeichert')
  assert(!(await p.getByText('Änderung abgelehnt').count()))
  await load(p, 'alert', 'compare')
  const locked = role('textbox', 'Projektname (nur lesen)')
  assert.equal(await locked.isEditable(), false)
  assert.equal(await locked.inputValue(), 'Sommerfest')
  await click('Stand prüfen')
  const editable = role('textbox', 'Projektname')
  await focus(editable)
  assert.equal(await editable.isEditable(), true)
  assert.equal(await locked.count(), 0)
  await editable.fill('Herbstfest')
  await visible('Ungespeichert')
  await load(p, 'attachment', 'compare')
  await click('Zugriff anfragen')
  await visible('Anfrage in der Vorschau erfasst.')
  await click(/Entfernen/)
  await focus(button('Rückgängig'))
  await click('Rückgängig')
  await focus(button('Zugriff anfragen'))
  await visible(/Hotelrechnung/)
  await visible('Anfrage in der Vorschau erfasst.')
  await load(p, 'marker', 'compare')
  await click('Als gelesen markieren')
  await visible('Alle Beiträge gelesen')
  assert(!(await p.getByText('Ab hier ungelesen').count()))
  await load(p, 'bubble')
  await click(/Danke für/)
  await visible('2 Reaktionen')
  await load(p, 'bubble', 'compare')
  const [within, between] = await p.locator('[data-slot=bubble]').evaluateAll((items) => {
    const [first, second] = items.map((e) => e.getBoundingClientRect())
    return [
      second.top - first.bottom,
      items[2].closest('article').getBoundingClientRect().top - second.bottom,
    ]
  })
  assert(within > 0 && within < between, JSON.stringify({ within, between }))
  await load(p, 'card', 'compare')
  await click('Details · Kursraum')
  await visible('Raum reservieren')
  await click('Details · Bibliotheksumbau')
  await visible('Raum reservieren')
  await visible(/Grundriss prüfen/)
  await load(p, 'collapsible', 'compare')
  await click('Details schliessen')
  await focus(button('Projektdetails'))
  await load(p, 'code-block')
  await key('Tab')
  await key('Tab')
  const content = role('region', 'Inhalt von bericht.json')
  await focus(content)
  assert(
    await content.evaluate((el) => {
      const style = getComputedStyle(el)
      const frame = getComputedStyle(el.parentElement)
      return (
        style.outlineStyle === 'solid' &&
        parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth) <= 0 &&
        style.borderBottomLeftRadius === frame.borderBottomLeftRadius &&
        style.borderBottomRightRadius === frame.borderBottomRightRadius
      )
    }),
    'Keyboard focus follows the rounded corners of the code box',
  )
  await click('Kopieren')
  await visible(/Kopieren nicht möglich|Kopiert/)
  await load(p, 'code-block', 'compare')
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async () => {
          throw new Error('Unavailable')
        },
      },
    }),
  )
  await click('Kopieren')
  const manual = role('textbox', 'Aktueller Stand · bericht.json')
  await manual.waitFor()
  assert.deepEqual(JSON.parse(await manual.inputValue()), { sprache: 'de', format: 'pdf' })
  assert(await manual.evaluate((el) => el.readOnly))
  await load(p, 'empty', 'compare')
  await click('Zeitraum zurücksetzen')
  await visible(/September/)
  await click('Zugriff anfragen')
  await visible('Anfrage an Sam erfasst.')
  await load(p, 'item')
  await click('Öffnen · Jahresbericht 2024')
  await visible(/Planung des Umbaus/)
  await button('Merken · Jahresbericht 2024').tap()
  await visible(/Planung des Umbaus/)
  assert.equal(await button('Merken · Jahresbericht 2024').getAttribute('aria-pressed'), 'true')
  await load(p, 'message', 'compare')
  await click('Senden')
  await visible('Nicht zugestellt')
  await click('Erneut senden')
  await visible('Zugestellt')
  await load(p, 'message-scroller')
  const viewport = p.getByRole('region', { name: 'Gespräch' })
  const jump = p.getByRole('button', { name: 'Zum Ende' })
  const separateJump = async () => {
    await jump.waitFor({ state: 'visible' })
    const area = await viewport.boundingBox()
    assert((await jump.boundingBox()).y >= area.y + area.height)
  }
  const bottom = () => viewport.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight)
  await viewport.focus()
  await key('End')
  await settle(p)
  await click('Nachricht hinzufügen')
  await settle(p)
  assert((await bottom()) <= 2)
  await viewport.focus()
  await key('Home')
  await settle(p)
  const top = await viewport.evaluate((el) => el.scrollTop)
  await click('Nachricht hinzufügen')
  await settle(p)
  assert.equal(await viewport.evaluate((el) => el.scrollTop), top)
  await separateJump()
  await click('Zum Ende')
  await focus(p.getByRole('article').last())
  assert((await bottom()) <= 2)
  await settle(p)
  assert.equal(await jump.count(), 0)
  await load(p, 'message-scroller', 'compare')
  await click('Zur ersten ungelesenen Nachricht')
  await focus(role('article', 'Lea · 09.02 Uhr'))
  await key('ArrowDown')
  await focus(role('article', 'Nino · 09.03 Uhr'))
  await key('ArrowUp')
  await focus(role('article', 'Lea · 09.02 Uhr'))
  await separateJump()
  await click('Zum Ende')
  await focus(p.getByRole('article').last())
  await settle(p)
  assert.equal(await jump.count(), 0)
  await load(p, 'progress', 'compare')
  await click('Übertragung starten')
  await visible('Grösse wird ermittelt')
  assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'), null)
  await visible('8 von 20 MB übertragen')
  await click('Abbrechen')
  await visible(/Abgebrochen/)
  await load(p, 'scroll-area')
  await key('Tab')
  await key('End')
  await settle(p)
  assert(await p.locator('[data-slot=scroll-area-viewport]').evaluate((el) => el.scrollTop > 0))
  await load(p, 'scroll-area', 'compare')
  await key('Tab')
  await key('ArrowRight')
  await settle(p)
  assert(await p.locator('[data-slot=scroll-area-viewport]').evaluate((el) => el.scrollLeft > 0))
  for (const size of [16, 20, 32]) {
    await load(p, 'skeleton')
    await p.evaluate((value) => (document.documentElement.style.fontSize = value + 'px'), size)
    const row = () =>
      p
        .locator('[aria-busy] > .line')
        .first()
        .evaluate((el) => {
          const [image, name] = el.children
          const avatar = image.getBoundingClientRect()
          const box = name.getBoundingClientRect()
          const origin = el.getBoundingClientRect()
          const style = getComputedStyle(name)
          return [
            origin.y + window.scrollY,
            avatar.width,
            avatar.height,
            avatar.x - origin.x,
            avatar.y - origin.y,
            box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft) - origin.left,
            box.top + box.height / 2 - origin.top,
            origin.height,
          ].map(Math.round)
        })
    const placeholder = await row()
    await click('Laden abschliessen')
    await visible('2 Kontakte geladen')
    assert.deepEqual(await row(), placeholder)
    const reload = button('Neu laden')
    await reload.focus()
    await key('Enter')
    await focus(reload)
    assert.equal(await reload.getAttribute('aria-busy'), 'true')
    assert.equal(await button('Weitere laden').count(), 0)
    assert(await reload.evaluate((el) => getComputedStyle(el).opacity === '1'))
    await visible('2 Kontakte geladen')
  }
  await load(p, 'skeleton', 'compare')
  await click('Weitere laden')
  await click('Nora Keller')
  await visible('Nora Keller · Projektleitung')
  await click('Laden abschliessen')
  await visible('2 Kontakte geladen')
  await load(p, 'spinner', 'compare')
  await click('Kontakte laden')
  await visible(/Verbindung unterbrochen/)
  await click('Erneut laden')
  await visible('2 Kontakte geladen')
  await load(p, 'trace')
  await click('Berechnung wiederholen')
  await visible(/Berechnung fehlgeschlagen/)
  await visible(/Berechnung erfolgreich/)
}
