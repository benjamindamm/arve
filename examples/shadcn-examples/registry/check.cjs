const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
const host = process.env.EXAMPLE_URL || 'http://127.0.0.1:3022'
const entries = require('../../../extension-packages/dev.arve.shadcn-examples/2.0.0/manifest.json').entries
// Check the running package and the live region separately. The fixed
// comparison panels contain similar markup and must never satisfy these tests.
const bindings = {
  'date-picker': ['popover', 'calendar'],
  'data-table': ['table'],
  'toggle-group': ['toggle-group', 'toggle'],
}
function modulesFor(key) {
  return bindings[key] ?? [key.startsWith('chart-') ? 'chart' : key]
}
const keys = process.argv.slice(2)
if (!keys.length) keys.push(...entries.map((e) => e.id))
;(async () => {
  const inputs = await (await fetch(host + '/2.0.0/registry.json')).json()
  assert.equal(entries.length, 68)
  assert.equal(new Set(entries.map((e) => e.id)).size, 68)
  for (const { id, renderUrl } of entries) {
    assert.equal(renderUrl, 'http://127.0.0.1:3022/2.0.0/index.html?entry=' + id)
    for (const module of modulesFor(id))
      assert(inputs.includes('ui/' + module + '.tsx'), id + ' missing ' + module)
  }
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const failures = []
  const all = [...keys]
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const p = await b.newPage({ viewport: { width: 540, height: 800 } })
      p.setDefaultTimeout(2500)
      let k
      p.on('pageerror', (e) => failures.push([k, e.message]))
      while ((k = all.shift()))
        try {
          const link = new URL(entries.find((e) => e.id === k).renderUrl)
          await p.mouse.move(0, 0)
          await p.goto(host + link.pathname + link.search)
          await p.waitForSelector('#live>div')
          await p.evaluate(() => document.fonts.ready)
          const slot = modulesFor(k)[0]
          if (k !== 'toast' && k !== 'combobox') {
            const markers = await p
              .locator('#live [data-slot]')
              .evaluateAll((els) => els.map((el) => el.dataset.slot))
            assert(
              markers.some((marker) => marker === slot || marker.startsWith(slot + '-')),
              k + ' expected ' + slot,
            )
          }
          for (const w of [540, 290]) {
            await p.setViewportSize({ width: w, height: 800 })
            await p.waitForTimeout(75)
            assert(await p.locator('details.compare [data-comparison-id]').count())
            let r = await p.evaluate(() => [
              document.body.scrollWidth,
              document.querySelector('#live').clientHeight,
              document.querySelector('#live').innerText.slice(0, 62).replaceAll('\n', ' '),
            ])
            if (r[0] > w || r[1] < 55) failures.push(['size', k, w, r])
          }
          const c = await p.evaluate(() => {
            document.querySelectorAll('details.compare, .compare details').forEach((d) => (d.open = true))
            return [
              document.body.scrollWidth,
              document.body.scrollHeight,
              [...document.querySelectorAll('.comparison-specimen')].filter((e) => !e.children.length).length,
            ]
          })
          if (c[0] > 290 || c[1] > 19000 || c[2]) failures.push(['comparison', k, c])
          await p.evaluate(() =>
            document.querySelectorAll('details.compare, .compare details').forEach((d) => (d.open = false)),
          )
          const click = (t) => p.locator('#live').getByText(t, { exact: true }).first().click()
          const has = async (text) => {
            await p.waitForTimeout(100)
            assert((await p.locator('#live').innerText()).includes(text), text)
          }
          const key = (s) => p.keyboard.press(s)
          switch (k) {
            case 'aspect-ratio': {
              const box = () => p.locator('#live figure svg').boundingBox()
              const before = await box()
              await click('4:3')
              assert((await box()).height > before.height)
              break
            }
            case 'avatar':
              await has('Heute erreichbar')
              await has('+3')
              break
            case 'badge':
              await has('In Prüfung')
              await has('Freigegeben')
              break
            case 'bubble':
              await click('Danke · 1')
              await has('Danke · 2')
              break
            case 'card':
              await p.locator('#live a').click()
              await has('Grundriss prüfen')
              break
            case 'carousel':
              await p.locator('#live [data-slot=carousel]').focus()
              await key('ArrowRight')
              await has('Bericht 2 von 3')
              break
            case 'chart-pie':
              await has('50 %')
              await has('30 %')
              await has('20 %')
              break
            case 'chart-radial':
              await has('275')
              await has('173')
              break
            case 'code-block':
              await p.locator('#live button').click()
              await has('sprache')
              break
            case 'message':
              await click('Kopieren')
              await p
                .locator('#live [role=status]')
                .filter({ hasText: /Kopiert|Text markieren/ })
                .waitFor()
              break
            case 'collapsible':
              await click('Projektdetails')
              await p.locator('#live [data-slot=collapsible-content]').waitFor({ state: 'hidden' })
              break
            case 'hover-card':
              await p.locator('#live a').focus()
              await p.getByText('Nora Keller · Projektleitung').waitFor()
              await key('Escape')
              assert(!(await p.locator('#profil').count()))
              break
            case 'item':
              await click('Öffnen')
              await has('Jahresrückblick')
              break
            case 'label':
              await p.locator('#live label').last().click()
              assert(await p.locator('#live input[type=tel]').evaluate((el) => el === document.activeElement))
              break
            case 'marker':
              await has('Ungelesene Nachrichten')
              await has('4 Unterlagen')
              break
            case 'native-select':
              assert.equal(await p.locator('#live option:disabled').innerText(), 'Deutschland')
              await p.locator('#live select').selectOption('Österreich')
              assert.equal(await p.locator('#live select').inputValue(), 'Österreich')
              break
            case 'radio-group': {
              const radios = p.locator('#live [role=radio]')
              await radios.nth(1).click()
              assert(!(await radios.first().isChecked()))
              break
            }
            case 'scroll-area':
              assert(
                await p
                  .locator('#live [data-slot=scroll-area-viewport]')
                  .evaluate((el) => el.scrollHeight > el.clientHeight),
              )
              break
            case 'separator':
              await has('Standardversand')
              await has('Kontakt')
              break
            case 'sidebar':
              await click('Monatsberichte')
              await click('Menü')
              await has('Oktober 2026')
              break
            case 'table':
              await has('1’080')
              await has('Werkraum')
              break
            case 'textarea':
              await p.locator('#live textarea').fill('  ')
              assert(await p.locator('#live button').isDisabled())
              break
            case 'button': {
              const b = p.getByRole('button', { name: 'Rechnung herunterladen' }).first()
              await b.focus()
              await key('Enter')
              await has('Aktivierung 1')
              await key('Space')
              await has('Aktivierung 2')
              await click('Deaktiviert')
              assert(await b.isDisabled())
              break
            }
            case 'button-group':
              await click('Exportieren')
              await has('Aktivierung 1')
              break
            case 'attachment':
              await click('Erneut übertragen')
              assert.equal(
                await p
                  .locator('#live')
                  .getByText(/Gespeichert/)
                  .count(),
                2,
              )
              break
            case 'toggle-group':
              await click('Fett')
              assert.equal(
                await p.locator('#live').getByText('Kursiv', { exact: true }).getAttribute('aria-pressed'),
                'true',
              )
              break
            case 'data-table':
              await p.locator('#live input[type=search]').fill('clara')
              await has('1 Treffer · 1 insgesamt ausgewählt')
              await has('clara@')
              break
            case 'input-group':
              await click('Leeren')
              assert(await p.locator('#report').evaluate((el) => el === document.activeElement && !el.value))
              break
            case 'input':
              await p.locator('#live input[type=text]').fill('')
              await has('Gib einen Projektnamen ein')
              break
            case 'field':
              await p.locator('#live input').fill('lea@example.ch')
              assert.equal(await p.locator('#live [role=alert]').count(), 0)
              break
            case 'message-scroller': {
              const box = p.locator('#live [data-slot=message-scroller-viewport]')
              const y = () => box.evaluate((el) => el.scrollTop)
              await box.evaluate((el) => (el.scrollTop = 0))
              await p.waitForTimeout(300)
              await click('Nachricht hinzufügen')
              assert.equal(await y(), 0)
              await p.locator('#live [aria-label="Zum Ende"]').click()
              await p.waitForTimeout(600)
              assert((await y()) > 0)
              break
            }
            case 'trace':
              await click('Berechnung fehlgeschlagen')
              await click('Berechnung fehlgeschlagen')
              await has('Verbindung')
              await has('Export wartet')
              break
            case 'tooltip':
              await key('Tab')
              await p.locator('[data-slot=tooltip-content]:visible').waitFor()
              await key('Escape')
              await p.locator('[data-slot=tooltip-content]:visible').waitFor({ state: 'hidden' })
              break
            case 'chart-tooltip':
              await key('Tab')
              const tip = p.locator('#live .recharts-tooltip-wrapper')
              await tip.filter({ hasText: '15. Juli' }).waitFor()
              await key('ArrowRight')
              await tip.filter({ hasText: '380' }).waitFor()
              assert((await tip.innerText()).includes('420'))
              await key('Escape')
              await tip.waitFor({ state: 'hidden' })
              break
            case 'chart':
            case 'chart-line':
            case 'chart-area':
            case 'chart-bar':
            case 'chart-radar':
              await has('214')
              await has(k === 'chart-radar' ? '273' : '73')
              break

            case 'tabs':
              await click('Einzelheiten')
              await has('Inland')
              break
            case 'pagination':
              await click('3')
              await has('Seite 3')
              break
            case 'command':
              await p.locator('#live input').fill('expo')
              await key('Enter')
              await has('Export vorbereitet')
              break
            case 'kbd':
              await p.locator('#live button').focus()
              await key('Control+s')
              await has('Gespeichert')
              break
            case 'navigation-menu':
              await click('Berichte')
              await p.getByText('Kostenbericht').first().click()
              await has('CHF 8')
              break
            case 'breadcrumb':
              await click('Bauprojekte')
              await click('Schulhaus Nord')
              await has('Neubau')
              break
            case 'alert':
              await click('Erneut speichern')
              await has('erfolgreich')
              break
            case 'progress':
              await click('Weitere 4 MB')
              await has('60 %')
              break
            case 'empty':
              await click('Dokument hochladen')
              await has('Beispieldatei')
              break
            case 'skeleton':
            case 'spinner':
              await click('Laden abschliessen')
              await has('Neu laden')
              break
            case 'toast':
              await p.locator('[data-slot=toast-action]:visible').first().click()
              await has('Archivieren')
              break
            case 'calendar':
            case 'date-picker':
              if (k === 'date-picker') await p.locator('#live button').first().click()
              await p.locator('[data-slot=calendar]:visible').first().waitFor()
              await p.locator('button[data-day]:visible').filter({ hasText: /^12$/ }).first().click()
              await key('ArrowRight')
              await key('Enter')
              await has('14. November')
              if (k === 'date-picker') {
                await key('Escape')
                await p.waitForTimeout(240)
                assert(
                  await p
                    .locator('#live button')
                    .first()
                    .evaluate((el) => el === document.activeElement),
                )
              }
              break
            case 'alert-dialog':
            case 'drawer':
            case 'popover':
            case 'dialog':
            case 'sheet':
              await p.locator('#live button').first().click()
              await p.locator('[role=dialog],[role=alertdialog]').first().waitFor()
              await key('Escape')
              await p.locator('[role=dialog],[role=alertdialog]').first().waitFor({ state: 'hidden' })
              await p.locator('#live button').first().click()
              if (!['drawer', 'alert-dialog'].includes(k)) await p.locator('form input').fill('Neuer Name')
              if (k === 'alert-dialog')
                await p.locator('[role=alertdialog]').getByText('Projekt löschen', { exact: true }).click()
              else await p.locator('form button[type=submit]').click()
              await has(k === 'drawer' ? '12 offene' : k === 'alert-dialog' ? 'gelöscht' : 'Neuer Name')
              break
            case 'menubar':
            case 'context-menu':
            case 'dropdown-menu':
              await p.locator('#live button').first().click()
              await p.getByRole('menuitem', { name: 'Bericht speichern' }).first().waitFor()
              await key('Escape')
              break
            case 'select':
              await click('Standard')
              await key('ArrowDown')
              await key('Enter')
              await has('Express')
              break
            case 'combobox':
              await p.locator('#pickup').click()
              await p.locator('[data-slot=combobox-content]:visible').first().waitFor()
              await key('ArrowDown')
              await key('Enter')
              await has('Gewählt')
              break
            case 'slider':
              await p.getByRole('slider').focus()
              await key('ArrowRight')
              await has('45')
              break
            case 'input-otp':
              await p.locator('#live input').focus()
              await key('End')
              await p.keyboard.type('391')
              await click('Code prüfen')
              await has('Sechs Ziffern')
              break
            case 'switch':
              await p.getByRole('switch').click()
              await has('Ein')
              break
            case 'checkbox':
              await click('Abbildungen')
              await click('Auswahl übernehmen')
              await has('Tabellen, Erläuterungen, Abbildungen')
              break
            case 'questionnaire':
              await click('Überspringen')
              await p.locator('#live [aria-label="E-Mail"]').fill('a@b.ch')
              await click('Vorschau erstellen')
              await has('Ohne Zusatzinhalte')
              break
          }
        } catch (e) {
          failures.push([k, e.message])
        }
    }),
  )
  await b.close()
  assert.deepEqual(failures, [])
  console.log(keys.length, 'examples passed')
})()
