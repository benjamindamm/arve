module.exports = async function charts(p, { load, controls, settle, assert }) {
  const { key, esc, visible, click, button, focus, role } = controls(p)
  const tip = async () =>
    p.locator('.recharts-tooltip-wrapper').evaluateAll((xs) =>
      xs
        .filter((e) => getComputedStyle(e).visibility === 'visible')
        .map((e) => e.innerText)
        .join(' ')
        .replaceAll('\n', ' '),
    )
  const examples = {
    chart: 'Februar Besuche 305',
    'chart-area': 'Februar Besuche 305',
    'chart-bar': 'Februar Besuche 305',
    'chart-line': 'Februar Besuche 305',
    'chart-pie': 'Telefon 60',
    'chart-radar': 'Suche Punkte 5',
    'chart-radial': 'E-Mail 200',
    'chart-tooltip': '16. Juli · Teilnahmen Laufen 380 Schwimmen 420',
  }
  for (const [name, expect] of Object.entries(examples)) {
    await p.mouse.move(1, 1)
    await load(p, name)
    const svg = p.getByRole('application')
    assert(await svg.getAttribute('aria-label'))
    await key('Tab')
    await focus(svg)
    assert(await tip(), name)
    await key('ArrowRight')
    await settle(p, 190)
    assert.equal(await tip(), expect)
    await esc()
    assert.equal(await tip(), '')
    await key('ArrowRight')
    await p.locator('.recharts-tooltip-wrapper:visible').first().waitFor()
    assert(await tip(), name)
    if (name === 'chart-tooltip') assert.equal(await tip(), '17. Juli · Teilnahmen Laufen 520 Schwimmen 120')
    if (name === 'chart-radial') assert.equal(await tip(), 'Telefon 187')
    if (name === 'chart-pie') await role('row', /Brief 6 3/).waitFor()
    assert(await p.getByRole('table').locator('caption').isVisible())
    await load(p, name, 'compare')
    assert(await p.getByRole('table').locator('caption').isVisible())
    if (name === 'chart') {
      await click('Stand aktualisieren')
      await visible(/Abruf läuft/)
      await visible(/Abruf fehlgeschlagen/)
      await visible(/09.30 Uhr/)
      await role('row', /3. Apr 28/).waitFor()
      await click('Erneut abrufen')
      await visible(/10.00 Uhr/)
      await role('row', /3. Apr 31/).waitFor()
      assert.equal(await button('Stand aktualisieren').getAttribute('aria-disabled'), 'true')
      await key('Tab')
      await focus(svg)
    }
    if (name === 'chart-line' || name === 'chart-area') {
      const path = await p
        .locator(name === 'chart-line' ? '.recharts-line-curve' : '.recharts-area-curve')
        .getAttribute('d')
      assert.equal(path.split('M').length, 3, 'two separate sections, no interpolation across missing values')
      assert.equal(await p.getByText('Nicht erhoben').count(), name === 'chart-area' ? 1 : 2)
    }
    if (['chart-area', 'chart-line', 'chart-radar'].includes(name)) {
      await key('Tab')
      for (let j = 0; j < 3; j++) {
        await key('ArrowRight')
        await settle(p, 150)
      }
      assert.match(await tip(), /Nicht erhoben/, name)
      if (name === 'chart-line') {
        await key('ArrowRight')
        await settle(p, 150)
        assert.match(await tip(), /Mär 2026.*Nicht erhoben/)
      }
    }
    if (name === 'chart-bar') {
      await key('Tab')
      for (const [action, label] of [
        ['ArrowDown', 'Veranstaltungen'],
        ['ArrowRight', 'Öffnungszeiten'],
        ['ArrowLeft', 'Veranstaltungen'],
        ['ArrowUp', 'Kursprogramm'],
      ]) {
        await key(action)
        await settle(p, 180)
        assert((await tip()).includes(label), action + ' ' + (await tip()))
      }
    }
    if (name === 'chart-pie') await role('row', /Weitere 10 5/).waitFor()
    if (name === 'chart-radar') await role('row', /Kontakt Nicht erhoben/).waitFor()
    if (name === 'chart-radial') {
      await role('row', 'Schalter 0').waitFor()
      await role('row', 'Brief Nicht erhoben').waitFor()
      assert.equal(await p.locator('.recharts-radial-bar-sector').count(), 3)
      const zero = p.locator('.zero-track')
      assert.equal(await zero.count(), 1)
      assert.equal(await zero.getAttribute('fill'), 'none')
      assert.equal(await zero.getAttribute('stroke-dasharray'), '3 3')
      assert(Number(await zero.getAttribute('r')) > 8)
      assert.equal(await p.locator('.recharts-radial-bar-background-sector').count(), 4)
    }
  }
  for (const width of [320, 260, 960]) {
    await p.setViewportSize({ width, height: 640 })
    for (const part of ['task', 'compare']) {
      await load(p, 'chart-tooltip', part)
      const column = p.locator('.recharts-bar-rectangle').nth(1)
      const bar = await column.boundingBox()
      await p.touchscreen.tap(bar.x + bar.width / 2, bar.y + bar.height / 2)
      await settle(p, 1300)
      assert.equal(await tip(), examples['chart-tooltip'])
      const box = await p.locator('.recharts-tooltip-wrapper').boundingBox()
      assert(box.x >= 0 && box.x + box.width <= width, part + ' clipped')
      if (part === 'compare') assert(box.y + box.height < bar.y, 'hint above bars')
    }
  }
  await p.setViewportSize({ width: 320, height: 640 })
}
