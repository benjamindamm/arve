import assert from 'node:assert/strict'
import { readManual } from '../scripts/manual.mjs'

export async function testManualDirectory(browser, url) {
  const page = await browser.newPage({ viewport: { width: 320, height: 760 } })
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const article = page.getByRole('article')
  const pages = readManual()
  const chapters = pages.filter(p => !p.skillId)
  const catalog = chapters.find(p => p.file === 'autoren-skills.md')
  for (const entry of chapters) {
    await page.goto(url + '?path=' + entry.path)
    assert.equal(await article.locator('h1').textContent(), entry.title)
    if (entry.body.includes('arve-demo')) await article.locator('.gd-demo,.color-review,.discovery,.builder-guide,.arch-guide,.review-example').first().waitFor()
    assert(await article.evaluate(el => el.scrollWidth <= el.clientWidth + 1), entry.file)
    assert.equal(await page.locator('iframe').count(), 0)
    const nav = page.locator('#sidebar nav a')
    assert.equal(await nav.count(), 6)
    assert.equal(await page.locator('#sidebar nav a[aria-current]').count(), 1)
    if (entry.file === 'redaktion.md') {
      assert.equal(await article.locator('.arch-work li').count(), 3)
      assert.deepEqual(await article.locator('.arch-source h2').allTextContents(), [
        'Welches Problem löst Storybook?', 'Was ergänzt Arve?',
      ])
    }
    if (entry === catalog) {
      await article.locator('.builder-guide').waitFor()
      assert.equal(await article.locator('.builder-guide figure').count(), 3)
      assert(await article.locator('.builder-sample svg').evaluateAll(items => items.length === 2 && items.every(svg => svg.getBoundingClientRect().height > 80)))
      await article.getByText('Builder-Skill', {exact:true}).click()
      await article.locator('.skill-docs select').selectOption({index: 1})
      await article.getByRole('heading', {name:'Arbeitsvorlage für den Seitenplan'}).waitFor()
    }
    if (entry.file === 'einstieg.md') {
      assert.equal(await article.locator('.discovery tbody tr').count(), 3)
      assert.equal(await article.locator('.knowledge-flow li').count(), 5)
      assert.equal(await article.locator('.manual-directory a').count(), 4)
      await article.getByText('Discovery-Skill öffnen',{exact:true}).click()
      await article.locator('.skill-docs select').selectOption({index: 1})
      await article.getByRole('heading', {name:'Vorlage für die Bestandsaufnahme'}).waitFor()
    }
    if (entry.file === 'index.md') {
      assert.equal(await article.locator('.manual-directory a > svg.topic-symbol').count(), 5)
      assert.equal(await article.locator('.manual-directory a small').count(), 5)
    }
    assert.deepEqual(errors, [])
    for (const alias of entry.aliases ?? []) {
      await page.goto(url + '?path=' + alias.path)
      await article.locator('h1').waitFor()
      await page.waitForURL(u => u.searchParams.get('path') === entry.path && decodeURI(u.hash) === '#' + alias.anchor)
      assert(await page.evaluate(id => Boolean(document.getElementById(id)), alias.anchor))
    }
  }
  for (const item of pages.filter(p => p.skillId)) {
    await page.goto(url + '?path=' + item.path)
    await article.locator('.manual-instruction h2').first().waitFor()
    assert.equal(await article.locator('h1').textContent(), catalog.title)
    assert.equal(new URL(page.url()).hash, '#' + item.skillId)
    assert(await article.evaluate(el => el.scrollWidth <= el.clientWidth + 1), item.title)
  }
  assert.deepEqual(errors, [])
  await page.close()
}

export async function testManual(browser, url) {
  await testManualDirectory(browser, url)
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  let article = page.getByRole('article')
  const open = async (slug) => {
    await page.goto(url + '?path=/handbuch/' + slug)
    await article.locator('h1').waitFor()
  }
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
  await page.getByRole('dialog').getByRole('link', { name: 'Betrieb und Zusammenarbeit', exact: true }).click()
  await page.waitForURL(/handbuch\/wissen/)
  assert.deepEqual(errors, [])
  await page.close()
  console.log(readManual().filter(p => !p.skillId).length, 'Handbuchseiten bei 320 px, Kapitel, Sprungmarken und sieben Übungen OK')
}
