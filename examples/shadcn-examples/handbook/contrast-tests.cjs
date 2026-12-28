module.exports = async function contrast(p, { load, controls, settle, assert }) {
  // A focused current position or completed action can stay in the tab order.
  // Separate its unavailable state from a request in progress.
  const { button, key } = controls(p)
  for (const [entry, part, text, busy] of [
    ['button', 'task', 'PDF vorbereiten', true],
    ['attachment', 'compare', 'Zugriff anfragen', false],
    ['data-table', 'task', 'Weiter', false],
    ['progress', 'compare', 'Übertragung starten', true],
    ['trace', 'task', 'Berechnung wiederholen', false],
  ]) {
    await load(p, entry, part)
    await key('Tab')
    await button(text).focus()
    await key('Enter')
    await settle(p, 240)
    const current = await p.evaluate(() => {
      const node = document.activeElement
      const style = getComputedStyle(node)
      return [
        node.matches(':focus-visible[aria-disabled="true"]'),
        style.opacity,
        style.outlineWidth,
        style.cursor === 'wait',
        node.getAttribute('aria-busy') === 'true',
      ]
    })
    assert.deepEqual(current, [true, '1', '2px', busy, busy], entry + ' disabled focus')
  }
  await load(p, 'switch', 'compare')
  const tracks = await p
    .locator('[data-slot="switch"][data-disabled]')
    .evaluateAll((xs) => xs.map((x) => getComputedStyle(x).opacity))
  assert.deepEqual(tracks, ['1', '1'])
  // Match the local border in the light examples without changing the error state.
  for (const [name, selector] of [
    ['input', '[data-slot="input"]'],
    ['checkbox', '[role="checkbox"][aria-checked="false"]'],
    ['input-group', '[data-slot="input-group"]'],
    ['input-otp', '[data-slot="input-otp-slot"]'],
    ['questionnaire', '[data-slot="questionnaire-choice"]'],
    ['questionnaire', '[data-slot="questionnaire-choice-indicator"]'],
    ['select', '[data-slot="select-trigger"]'],
    ['textarea', '[data-slot="textarea"]'],
    ['button-group', '.cn-button-variant-outline'],
  ]) {
    await load(p, name, name === 'textarea' ? 'compare' : 'task')
    const border = await p
      .locator(selector)
      .first()
      .evaluate((el) => {
        const css = getComputedStyle(el)
        return [css.borderTopColor, css.borderTopStyle, css.borderTopWidth]
      })
    assert.deepEqual(border, ['rgb(115, 115, 115)', 'solid', '1px'], name + ' visible boundary')
  }
  await load(p, 'input', 'states')
  assert.notEqual(
    await p
      .locator('[data-slot="input"][aria-invalid="true"]')
      .first()
      .evaluate((el) => getComputedStyle(el).borderTopColor),
    'rgb(115, 115, 115)',
  )
  await load(p, 'switch')
  assert.equal(
    await p
      .locator('[role="switch"][aria-checked="false"]')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor),
    'rgb(128, 128, 128)',
  )
  await load(p, 'tabs')
  const currentTab = p.locator('[role="tab"][aria-selected="true"]').first()
  assert.match(await currentTab.evaluate((el) => getComputedStyle(el).boxShadow), /inset/)
  await load(p, 'toggle-group')
  const bold = button('Fett')
  const italic = button('Kursiv')
  const fill = (target) => target.evaluate((el) => {
    const { backgroundColor, color, textDecorationLine } = getComputedStyle(el)
    return { backgroundColor, color, textDecorationLine }
  })
  const on = await fill(bold)
  const off = await fill(italic)
  assert.notEqual(on.backgroundColor, off.backgroundColor)
  assert.notEqual(on.color, off.color)
  assert.equal(on.textDecorationLine, 'none')
  await bold.press('Space')
  assert.equal(await bold.getAttribute('aria-pressed'), 'false')
  assert.deepEqual(await fill(bold), off)
  await p.emulateMedia({ forcedColors: 'active' })
  try {
    await bold.press('Space')
    assert.equal(await bold.getAttribute('aria-pressed'), 'true')
    assert.notEqual((await fill(bold)).backgroundColor, (await fill(italic)).backgroundColor)
    const visibleFill = async (selector) => {
      const sample = p.locator(selector).first()
      assert(
        await sample.evaluate((e) => {
          const bg = getComputedStyle(e).backgroundColor
          return (
            bg !== 'rgba(0, 0, 0, 0)' &&
            bg !== getComputedStyle(e.parentElement).backgroundColor &&
            bg !== getComputedStyle(document.body).backgroundColor
          )
        }),
        selector + ' remains visible',
      )
    }
    await load(p, 'switch')
    await visibleFill('[data-slot="switch-thumb"]')
    await load(p, 'radio-group')
    await p.locator('[role=radio]').first().click()
    await visibleFill('.cn-radio-group-indicator-icon')
    await load(p, 'slider')
    await visibleFill('[data-slot="slider-range"]')
    await load(p, 'progress')
    await visibleFill('[data-slot="progress-indicator"]')
    await load(p, 'skeleton')
    assert(
      await p
        .locator('[data-slot="skeleton"]')
        .first()
        .evaluate((e) => getComputedStyle(e).outlineStyle === 'solid'),
    )
    await load(p, 'dataviz', 'light')
    const ramps = await p
      .locator('.dv-sequences figure')
      .evaluateAll((els) =>
        els.map((f) => [...f.querySelectorAll('.dv-ramp i')].map((i) => getComputedStyle(i).backgroundColor)),
      )
    assert.equal(new Set(ramps[0]).size, 5)
    assert.deepEqual(ramps[1], ramps[0].slice().reverse())
  } finally {
    await p.emulateMedia({ forcedColors: 'none' })
  }
}
