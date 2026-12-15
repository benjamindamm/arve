import { strict as assert } from 'node:assert'
import { once } from 'node:events'
import { join } from 'node:path'
import { writeFileSync, readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { chromium } from 'playwright'
import { serve } from '../../scripts/preview.mjs'
import { root, json } from '../../scripts/paths.mjs'
import { catalog } from '../../scripts/catalog.mjs'
import { repository } from './git-helpers.mjs'
import {
  people,
  author,
  reviewer,
  publisher,
  seed,
  page as pageId,
  file,
  temporary,
  png,
} from './helpers.mjs'
import { Studio } from '../server/service.mjs'
import { studioServer } from '../server/http.mjs'
import { FileAdapter, hash, id } from '../server/files.mjs'
import { demoLibrary } from '../demo.mjs'

const port = Number(process.env.TEST_TEAM_PORT ?? 6752)
const origin = 'http://127.0.0.1:' + port
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const servers = [
  serve('fixture', port + 1, '/fixture/', origin),
  serve('shadcn', port + 2, '/bibliotheken/shadcn/', origin),
]
const later = []
const t = { after: (cb) => later.push(cb) }
const keys = Object.fromEntries(people.map((p) => [p.id, randomBytes(24).toString('hex')]))
const users = () => people.map((p) => ({ ...p, tokenHash: hash(keys[p.id]) }))
const errors = []
const story = 'komponenten-button--aufgabe'
const library = catalog({
  ref: 'pilot',
  url: 'http://localhost:' + (port + 1) + '/fixture',
  version: '1.0',
  index: join(root, 'dist/fixture/index.json'),
  controls: { [story]: { label: ['Senden', 'Speichern'] } },
})
const primary = demoLibrary(port + 2)
assert(primary.stories.some((s) => s.id === story))
assert(library.stories.some((s) => s.id === story))
const p95 = (values) => [...values].sort((a, b) => a - b)[Math.ceil(values.length * 0.95) - 1]
async function measure(list, fn) {
  const start = performance.now()
  await fn()
  list.push(Math.round(performance.now() - start))
}

async function run(kind) {
  const work = temporary(t)
  const metric = { input: [], render: [], refresh: [], save: [] }
  const files = seed()
  files.set(file, Buffer.concat([files.get(file), Buffer.from('\n<!-- block: preview -->\n')]))
  const block =
    'preview:\n  type: story\n  title: Prüfmuster\n  ref: pilot\n  version: "1.0"\n  storyId: ' +
    story +
    '\n  props:\n    label: Senden\n'
  files.set('guide/start.yaml', Buffer.from(block))
  const repo = kind === 'git' ? repository(t, { files }) : undefined
  const adapter = repo?.adapter ?? new FileAdapter({ root: join(work, 'handbook'), managed: true })
  if (!repo) adapter.initialize(files)
  const other = new FileAdapter({ root: join(root, 'systems/shadcn/content') })
  const systems = [
    { id: 'pilot', title: 'Beispiel', adapter, library },
    { id: 'shadcn', title: 'shadcn', adapter: other, library: primary },
  ]
  const home = join(work, 'private')
  let studio, server, ctx, page, draft, contributor
  async function stop() {
    await ctx?.close()
    if (server) await new Promise((resolve) => server.close(resolve))
    studio?.close()
  }
  async function start(editor) {
    const publicDir = join(root, 'dist', editor ? 'studio' : 'studio-core')
    const renderer = json(join(publicDir, 'renderer.json')).version
    studio = new Studio({
      root: home,
      project: 'collaboration',
      systems,
      users,
      editor,
      shared: true,
      renderer,
    })
    if (editor)
      draft = (
        await studio.dispatch(author, 'create', {
          op: id(),
          page: pageId,
          title: 'Eingabe und Freigabe',
          system: 'pilot',
          assign: reviewer.id,
        })
      ).draft
    if (!editor)
      contributor = await studio.dispatch(author, 'create', {
        op: id(),
        page: pageId,
        system: 'pilot',
        title: 'Messung',
      })
    server = studioServer({ studio, origin, publicDir }).listen(port, '127.0.0.1')
    await once(server, 'listening')
  }
  const button = (name, area = page) =>
    area.getByRole('button', {
      name: ['Änderungen', 'Bilder', 'Gespräch', 'Meine Notizen'].includes(name)
        ? new RegExp('^' + name + '(?: [0-9]+)?$')
        : name,
      exact: true,
    })
  const click = (name, area) => button(name, area).click()
  const frame = (side) => page.frameLocator('.canvas[data-side=' + side + '] > iframe')
  const wait = () => page.locator('.app[aria-busy=false]').waitFor()
  async function signIn(who, draft) {
    await ctx?.close()
    ctx = await browser.newContext({ viewport: { width: 1430, height: 890 }, hasTouch: true })
    page = await ctx.newPage()
    page.setDefaultTimeout(11000)
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(origin + '/?draft=' + draft + '&page=' + pageId)
    await page.getByLabel('Zugangsschlüssel').fill(keys[who.id])
    await click('Anmelden')
    await frame('incoming')
      .locator('article[data-page=' + pageId + ']')
      .waitFor()
    await wait()
  }
  try {
    await start(true)
    const before = await adapter.target()
    const working = repo?.content ?? draft.folder
    writeFileSync(
      join(working, file),
      files
        .get(file)
        .toString()
        .replace('Welche Aufgabe unterstützt diese Seite?', 'Das neue Beispiel ist bereit.'),
    )
    if (repo) repo.send('Extern geändert', 'arve/draft-' + draft.id)
    await signIn(author, draft.id)
    const sample = frame('incoming').frameLocator('iframe[title=Prüfmuster]')
    await sample.getByRole('button', { name: 'Senden' }).click()
    await click('Weitere Aktionen')
    await click('Stories ausprobieren')
    await page.locator('.story-list button').first().click()
    await page.getByRole('combobox', { name: 'label' }).selectOption({ label: 'Speichern' })
    await page.frameLocator('iframe.story-demo').getByRole('button', { name: 'Speichern' }).click()
    assert.equal(readFileSync(join(working, 'guide/start.yaml'), 'utf8'), block)
    await click('Als Beispiel vorschlagen')
    await frame('incoming')
      .frameLocator('iframe[title="Aufgabe"]')
      .getByRole('button', { name: 'Speichern' })
      .waitFor()
    await click('Vorschlag „Aufgabe“ zurücknehmen')
    await frame('incoming').locator('iframe[title="Aufgabe"]').waitFor({ state: 'detached' })
    assert.equal(readFileSync(join(working, 'guide/start.yaml'), 'utf8'), block)
    await click('Bereich schliessen')
    await click('Korrigieren')
    const input = page.getByRole('textbox', { name: 'Text korrigieren' })
    await input.click()
    await page.keyboard.press('Control+a')
    await click('Link')
    await page.getByLabel('Linkziel').fill('https://example.org/guide')
    await click('Anwenden')
    const live = frame('incoming').locator('a[href="https://example.org/guide"]')
    await live.waitFor()
    await click('Rückgängig')
    await live.waitFor({ state: 'detached' })
    await click('Wiederholen')
    await live.waitFor()
    await input.click()
    await page.keyboard.press('Control+End')
    for (const c of ' Mit weiteren Angaben.') await measure(metric.input, () => page.keyboard.insertText(c))
    await click('Im Entwurf speichern')
    await wait()
    await click('Bild hinzufügen')
    await page
      .locator('input[type=file]')
      .setInputFiles({ name: 'team.png', mimeType: 'image/png', buffer: png })
    await page.getByLabel('Alternativtext').fill('Beispiel im Team')
    await page.getByLabel('Bildquelle und Urheber').fill('Team')
    await page.getByLabel('Die Nutzungsrechte sind geklärt').check()
    await click('Im Entwurf speichern')
    await wait()
    await frame('incoming').getByAltText('Beispiel im Team').waitFor()
    await click('Editor schliessen')
    if (repo) {
      await click('Weitere Aktionen')
      await click('Zusammenarbeit und Übergabe')
      await click('Im Team speichern')
      await wait()
      await page.getByText('Im Team gespeichert', { exact: true }).waitFor()
      assert.match(repo.raw('show', 'arve/draft-' + draft.id + ':' + repo.prefix + '/' + file), /example.org/)
      await click('Bereich schliessen')
    }
    await click('Weitere Aktionen')
    await click('Zur Prüfung geben')
    await page.locator('.app[data-status=review]').waitFor()
    assert.equal((await adapter.target()).stamp, before.stamp)
    await stop()
    await start(false)
    await signIn(reviewer, draft.id)
    assert.equal(await button('Korrigieren').count(), 0)
    await frame('incoming').getByAltText('Beispiel im Team').waitFor()
    await frame('incoming').locator('a[href="https://example.org/guide"]').waitFor()
    await click('Weitere Aktionen')
    await click('Änderungen anfordern')
    await page.getByRole('dialog').getByRole('textbox').fill('Bitte die Beschriftung prüfen.')
    await click('Änderungen anfordern')
    await page.locator('.app[data-status=clarify]').waitFor()
    assert.equal(
      await page.locator('.app').evaluate((el) => getComputedStyle(el, '::after').borderTopColor),
      'rgb(156, 100, 12)',
    )
    await click('Gespräch')
    await click('Erledigen')
    await wait()
    await signIn(publisher, draft.id)
    await click('Original')
    await page.locator('.app[data-status=unassigned]').waitFor()
    await click('Ergebnis')
    await frame('result').locator('.sample-frame[data-state=ready]').waitFor()
    await click('Freigeben')
    await page.getByLabel('Ich habe das Ergebnis geprüft.').check()
    await click('Nur freigeben')
    await page.locator('.app[data-status=checked]').waitFor()
    assert.equal((await adapter.target()).stamp, before.stamp)
    await click('Übernehmen')
    await click('Übernehmen', page.getByRole('dialog'))
    await page.getByText('Übernommen', { exact: false }).first().waitFor()
    const target = await adapter.target()
    assert(target.files.get(file).includes('https://example.org/guide'))
    assert.equal(target.files.get('guide/start.yaml').toString(), block)
    assert(!target.files.get(file).includes('Bitte die Beschriftung prüfen'))
    // API round trips use the authenticated browser session. No direct storage calls.
    const call = (action, payload) =>
      page.evaluate(
        async ({ action, payload }) => {
          const res = await fetch('/api/' + action, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-arve-studio': '1' },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw Error('Messung fehlgeschlagen ' + res.status)
          return (await res.json()).token
        },
        { action, payload },
      )
    for (let i = 0; i < 20; i++) {
      const payload = { draft: contributor.draft.id, page: i % 2 ? pageId : 'pilot-layout-start' }
      await measure(metric.render, async () => {
        const destination = i % 2 ? 'pilot-guide' : 'pilot-layout'
        await page.locator('.nav-item[data-page=' + destination + ']').click()
        await frame('result')
          .locator('article[data-page=' + destination + ']')
          .waitFor()
        await wait()
      })
      await measure(metric.refresh, () => call('open', { ...payload, refresh: true }))
      await measure(metric.save, () => call('note', { ...payload, op: id(), note: 'Messung ' + i }))
    }
    await page.goto(origin + '/?draft=' + contributor.draft.id + '&page=pilot-layout-start')
    await frame('result').locator('article[data-page=pilot-layout-start]').waitFor()
    await click('Weitere Aktionen')
    await click('Seite zur Prüfung aufnehmen')
    await wait()
    await page.locator('.app[data-status=draft]').waitFor()
    await click('Weitere Aktionen')
    await click('Seite aus der Prüfung nehmen')
    await wait()
    await page.locator('.app[data-status=unassigned]').waitFor()
    const ms = Object.fromEntries(Object.entries(metric).map(([k, v]) => [k, p95(v)]))
    console.log(
      kind,
      'zwei Bibliotheken, drei Konten, externe Änderung, Link, Bild, editorfreie Freigabe, p95 in ms',
      ms,
    )
    assert(ms.input < 100 && ms.render < 2000 && ms.refresh < 2000 && ms.save < 5000)
  } catch (e) {
    if (page && !page.isClosed()) {
      console.error((await page.locator('body').innerText()).slice(-650))
      if (process.env.STUDIO_TEST_SHOT) await page.screenshot({ path: process.env.STUDIO_TEST_SHOT })
    }
    throw e
  } finally {
    await stop()
  }
}
try {
  await run('files')
  await run('git')
  assert.deepEqual(errors, [])
} finally {
  for (const s of servers) s.close()
  await browser.close()
  for (const clean of later) clean()
}
