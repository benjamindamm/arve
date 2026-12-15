module.exports = async (p, { load, controls, settle, assert }) => {
  const { click, role, button, visible, key, focus } = controls(p)
  const show = (part) => load(p, 'dataviz', part)
  for (const [part, count] of [
    ['visits', 2],
    ['conflict', 2],
    ['orders', 2],
    ['delivery', 2],
    ['distance', 1],
    ['spread', 2],
    ['newyear', 1],
  ]) {
    await show(part)
    assert.equal(await p.locator('[data-slot="chart"] svg.recharts-surface').count(), count, part)
    assert.equal(await p.locator('svg[tabindex="0"]').count(), 0)
    if (part === 'conflict') {
      const bars = await p
        .locator('figure')
        .evaluateAll((figures) =>
          figures.map((f) =>
            Array.from(f.querySelectorAll('g.recharts-bar-rectangle rect')).map((r) =>
              r.getAttribute('fill'),
            ),
          ),
        )
      assert.equal(bars[0].length, 3)
      assert.deepEqual(
        bars[0],
        bars[1].filter((fill) => fill !== 'none'),
      )
      assert.equal(bars[1].length, 4)
    }
    if (part === 'newyear') {
      await visible('17. Dez. 2026')
      await visible('14. Jan. 2027')
      await visible('79.6')
      await visible('96.4')
      await role('checkbox', 'Ziel bei 90 Litern').tap()
      await visible('Ziel ausgeblendet')
      await visible('96.4')
    }
    if (part === 'spread') {
      const dots = await p
        .locator('figure')
        .last()
        .locator('circle')
        .evaluateAll((list) =>
          list.map((el) => [+el.getAttribute('cx'), +el.getAttribute('cy'), +el.getAttribute('r')]),
        )
      assert.equal(dots.length, 6)
      for (const [i, [x, y, r]] of dots.entries())
        for (const [xx, yy, rr] of dots.slice(i + 1)) assert(Math.hypot(xx - x, yy - y) > r + rr)
      await visible('Median 15')
      await visible('Median 16')
      assert(
        await p
          .locator('.dv-reading')
          .evaluateAll((groups) =>
            groups.every(
              (g) =>
                g.lastElementChild.getBoundingClientRect().top >=
                g.firstElementChild.getBoundingClientRect().bottom,
            ),
          ),
      )
    }
  }
  await show('light')
  for (const frame of await p.locator('figure').all()) {
    assert.equal(await frame.locator('.dv-ramp').count(), 5)
    assert.deepEqual(await frame.locator('b').allInnerTexts(), ['4', '8', '12', '16', '20'])
  }
  await show('inspect')
  await key('Tab')
  const north = button('27. Dez. 2026 · Nord · 36 Stück')
  await focus(north)
  await key('Enter')
  await key('ArrowRight')
  const south = button('1. Jan. 2027 · Süd · 54 Stück')
  await key('ArrowDown')
  await focus(south)
  await visible('1. Jan. 2027 · Süd · 54 Stück')
  await key('Escape')
  await focus(south)
  assert(await button('Hinweis schliessen').isHidden())
  await button('6. Jan. 2027 · Nord · 52 Stück').tap()
  await visible('6. Jan. 2027 · Nord · 52 Stück')
  await button('Hinweis schliessen').tap()
  await focus(button('6. Jan. 2027 · Nord · 52 Stück'))
  await key('Tab')
  assert.equal(await p.locator('.dv-hits button:focus').count(), 0)
  await show('amounts')
  const filter = role('checkbox', 'Nur April und Mai')
  await filter.tap()
  await focus(filter)
  await visible(/stieg von April bis Mai um 35 CHF/)
  assert.equal(await role('table', 'Umsatz · April bis Mai 2026').locator('tbody tr').count(), 2)
  await role('link', 'Zu den Monatswerten').tap()
  await focus(role('region', 'Monatswerte'))
  await filter.tap()
  assert.equal(await role('table', 'Umsatz · März bis Mai 2026').locator('tbody tr').count(), 3)
}
