import assert from 'node:assert/strict'
import { readManual } from '../scripts/manual.mjs'

export async function testManual(browser, url) {
  const page = await browser.newPage({ viewport: { width: 320, height: 760 } })
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  let article = page.getByRole('article')
  const open = async (slug) => {
    await page.goto(url + '?path=/handbuch/' + slug)
    await article.locator('h1').waitFor()
  }
  const pages = readManual()
  const directories = []
  for (const entry of pages) {
    await page.goto(url + '?path=' + entry.path)
    assert.equal(await article.locator('h1').textContent(), entry.title)
    if (entry.body.includes('arve-demo')) await article.locator('.gd-demo,.color-review').waitFor()
    assert.equal(await article.evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, entry.file)
    assert.equal(await page.locator('iframe').count(), 0)
    if (entry.pageType === 'overview') {
      const links = article.locator('.manual-directory a')
      assert(await links.count(), entry.file)
      assert(
        await links.evaluateAll((rows) =>
          rows.every(
            (a) =>
              a.getBoundingClientRect().height >= 44 &&
              a.querySelector('strong') &&
              new URL(a.href).searchParams.get('path')?.startsWith('/handbuch/'),
          ),
        ),
        entry.file,
      )
      if (entry.file === 'index.md') {
        const tasks = article.locator('.manual-directory').first()
        assert.equal(await tasks.locator('a > svg.topic-symbol[aria-hidden=true]').count(), 6)
        assert.equal(await tasks.locator('a small').count(), 6)
      }
      directories.push(entry.file)
    }
    assert.doesNotMatch(await article.innerText(), /Payload|\bCMS\b|arve-demo/)
    assert.deepEqual(errors, [])
  }
  assert.equal(directories.length, 4)
  await page.setViewportSize({ width: 1280, height: 840 })
  const manualArticle = article
  article = page.frameLocator('iframe[name="arve-manager"]').frameLocator('iframe[src*="refId=shadcn"]').locator('.handbook')
  await open('wissen/felder-und-fehlermeldungen')
  await article.getByText('Fehler im Formular ausprobieren').click()
  await article.locator('#beispiel .gd-demo').waitFor()
  await article.getByText('Projekt erstellen', { exact: true }).click()
  await article.getByText('Zwei Angaben fehlen').waitFor()
  await open('wissen/auswahl-und-suche')
  await article.getByRole('radio', { name: 'Bern' }).first().check()
  await article.getByText('Übernehmen', { exact: true }).first().click()
  await article.getByText('Bestätigt, Bern').waitFor()
  await open('wissen/destruktive-aktionen')
  await article.getByText('Vorlage entfernen', { exact: true }).first().click()
  await article.getByRole('button', { name: 'Abbrechen' }).click()
  await article.getByText(/Abgebrochen/).waitFor()
  await open('wissen/tabellen-und-listen')
  await article.getByLabel('Atlas auswählen').check()
  await article.getByRole('button', { name: /Tage/ }).click()
  assert.ok(await article.getByLabel('Atlas auswählen').isChecked())
  await open('wissen/gestaltungs-pilot')
  await article.getByRole('button', { name: 'Projekt öffnen' }).click()
  await article.getByRole('button', { name: 'Namen bearbeiten' }).click()
  await article.getByLabel('Projektname').fill('Gipfel')
  await article.getByText('Namen speichern').click()
  await article.getByText(/Gipfel, P-101/).waitFor()
  article = manualArticle
  await open('aenderungen-pruefen')
  await article.getByRole('button', { name: 'Korrigierten Entwurf simulieren' }).click()
  await article.getByRole('button', { name: /Wo finde ich/ }).click()
  await article.getByRole('button', { name: /Wie lade ich/ }).click()
  await article.getByText('Beide Antworten konnten gleichzeitig geöffnet werden.').waitFor()
  await open('interaktion-mit-agenten')
  await article.getByRole('radio', { name: 'Noch offen' }).check()
  await article.locator('summary').filter({ hasText: 'Ergebnistext ansehen' }).click()
  assert.match(await article.locator('pre').innerText(), /Entscheidung bleibt offen/)
  await page.getByText('Kapitel öffnen').click()
  await page.getByRole('dialog').getByText('Betrieb und Technik', { exact: true }).click()
  await page.waitForURL(/wissen\/operations/)
  assert.deepEqual(errors, [])
  await page.close()
  console.log(pages.length, 'Markdown-Seiten bei 320 px, Kapitel, Sprungmarken und sieben Übungen OK')
}
