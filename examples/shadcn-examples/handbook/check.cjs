const assert = require('node:assert/strict')
const { resolve } = require('node:path')
const fs = require('node:fs')
const root = resolve(__dirname, '../dist/3.0.14')
const url = process.env.EXAMPLE_URL || 'http://examples.test'
const errors = []
const settle = (p, t = 350) => p.waitForTimeout(t)
async function load(p, entry, part = 'task') {
  await p.goto(url + '/3.0.14/index.html?entry=' + entry + '&part=' + part)
  await p.locator('main[data-case="' + entry + '"][data-part="' + part + '"]').waitFor()
  await p.evaluate(() => document.fonts.ready)
  await settle(p, 125)
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    0,
    entry + ' overflow',
  )
  assert.equal(await p.locator('details.compare,[aria-label="Statische Referenzvergleiche"]').count(), 0)
}
function controls(p) {
  const role = (r, name) => p.getByRole(r, { name, exact: typeof name === 'string' })
  const button = (t) => role('button', t)
  const click = (t) => button(t).first().click()
  const key = (t) => p.keyboard.press(t)
  const esc = async () => {
    await key('Escape')
    await settle(p)
  }
  const visible = async (s) => {
    await p
      .getByText(s, { exact: typeof s === 'string' })
      .first()
      .waitFor()
  }
  const focus = async (loc) => {
    await settle(p)
    assert(
      await loc.evaluate((el) => el === document.activeElement),
      'focus ' + loc + ' found ' + (await p.evaluate(() => document.activeElement.outerHTML.slice(0, 200))),
    )
  }
  return { role, button, click, key, esc, visible, focus }
}
async function layers(p, { load, controls, settle, assert }) {
  const { role, button, click, key, esc, visible, focus } = controls(p)
  for (const name of ['dialog', 'sheet']) {
    await load(p, name)
    const label = name === 'dialog' ? 'Bearbeiten' : 'Details'
    await click(label + ' · Lageplan')
    const title = role('textbox', 'Titel')
    await title.fill('Neuer Titel')
    assert(await button('Archivieren').isDisabled())
    await esc()
    await focus(button('Weiterbearbeiten'))
    await esc()
    assert.equal(await title.inputValue(), 'Neuer Titel')
    await focus(title)
    await click('Speichern')
    await focus(button(label + ' · Neuer Titel'))
    await click(label + ' · Neuer Titel')
    await title.fill('Revidiert')
    await click('Abbrechen')
    await click('Verwerfen')
    await settle(p)
    await click(label + ' · Neuer Titel')
    assert.equal(await title.inputValue(), 'Neuer Titel')
    await click('Archivieren')
    await focus(button(label + ' · Protokoll'))
    await click(label + ' · Protokoll')
    await click('Archivieren')
    await focus(role('heading', 'Keine Unterlagen mehr'))
  }
  await load(p, 'alert-dialog', 'compare')
  await click('Löschen · Lageplan')
  await focus(button('Abbrechen'))
  await click('Unterlage löschen')
  await visible(/fehlgeschlagen/)
  await click('Erneut löschen')
  await focus(button('Löschen · Protokoll'))
  await load(p, 'drawer')
  await click('Filter öffnen')
  const filter = role('checkbox', 'Nur offene Aufträge')
  assert.equal(await filter.getAttribute('aria-checked'), 'false')
  await filter.click()
  await esc()
  await visible('28 Aufträge')
  await click('Filter öffnen')
  assert.equal(await filter.getAttribute('aria-checked'), 'false')
  await filter.click()
  await click('12 Aufträge anzeigen')
  await visible('12 Aufträge')
  await load(p, 'popover', 'compare')
  await click('Was bedeutet das?')
  await role('dialog', 'Freigabe ausstehend').waitFor()
  await click('Schliessen')
  await focus(button('Was bedeutet das?'))
  await load(p, 'hover-card')
  await key('Tab')
  await key('Enter')
  await visible('Team Digitale Dienste · Bern')
  assert.equal(new URL(p.url()).hash, '#profil')
  for (const n of ['context-menu', 'dropdown-menu', 'menubar']) {
    await load(p, n)
    if (n === 'menubar') {
      await role('menubar', 'Monatsbericht bearbeiten').waitFor()
      await role('menuitem', 'Datei').click()
    } else await click('Berichtsaktionen')
    await role('menuitem', 'Bericht löschen …').click()
    await focus(button('Abbrechen'))
    await esc()
    await focus(n === 'menubar' ? role('menuitem', 'Datei') : button('Berichtsaktionen'))
    if (n === 'context-menu') {
      await p.getByText('Quartalsbericht').click({ button: 'right' })
      await role('menuitemcheckbox', 'Raster anzeigen').click()
      await esc()
      await visible('Raster ausgeblendet')
      await click('Berichtsaktionen')
      assert.equal(await role('menuitemcheckbox', 'Raster anzeigen').getAttribute('aria-checked'), 'false')
    }
  }
}
const suites = {
  contrast: (p) => require('./contrast-tests.cjs')(p, { load, controls, settle, assert }),
  patterns: (p) => require('./pattern-tests.cjs')(p, { load, controls, settle, assert }),
  layouts: (p) => require('./layout-tests.cjs')(p, { load, controls, settle, assert }),
  dataviz: (p) => require('./dataviz-tests.cjs')(p, { load, controls, settle, assert }),
  projects: (p) => require('./project-tests.cjs')(p, { load, controls, settle, assert }),
  arrangements: (p) => require('./arrangement-tests.cjs')(p, { load, controls, settle, assert }),
  foundations: (p) => require('./foundation-tests.cjs')(p, { load, controls, settle, assert }),
  charts: (p) => require('./chart-tests.cjs')(p, { load, controls, settle, assert }),
  tables: (p) => require('./table-tests.cjs')(p, { load, controls, settle, assert }),
  navigation: (p) => require('./navigation-tests.cjs')(p, { load, controls, settle, assert }),
  review: (p) => require('./review-tests.cjs')(p, { load, controls, settle, assert }),
  layers: (p) => layers(p, { load, controls, settle, assert }),
  information: (p) => require('./information-tests.cjs')(p, { load, controls, settle, assert }),
  inputs: (p) => require('./forms-tests.cjs')(p, { load, controls, settle, assert }),
}
async function run() {
  const { chromium } = require('playwright')
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
  try {
    const p = await b.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(3500)
    p.on('pageerror', (err) => errors.push(p.url() + ' ' + err.message))
    if (!process.env.EXAMPLE_URL)
      await p.route('http://examples.test/3.0.14/**', (r) => {
        const file = resolve(root, '.' + new URL(r.request().url()).pathname.slice('/3.0.14'.length))
        if (!file.startsWith(root + '/') || !fs.existsSync(file)) return r.abort()
        return r.fulfill({ path: file })
      })
    for (const suite of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(suites)) {
      await suites[suite](p)
      console.log('OK', suite)
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
}
// Reuse the interaction checks against native Storybook canvases.
module.exports = { controls, settle, layers }
if (require.main === module) run().catch((e) => {
  console.error(e, errors)
  process.exitCode = 1
})
