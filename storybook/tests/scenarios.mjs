import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { join } from 'node:path'
import { generated, json } from '../scripts/paths.mjs'
import { serve } from '../scripts/preview.mjs'

const url = 'http://127.0.0.1:6118/bibliotheken/shadcn/'
const server = serve('shadcn', 6118, '/bibliotheken/shadcn/')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const definitions = join(generated, 'docs')
const samples = json(join(definitions, 'navigation.json'))
  .nav.flatMap((item) => json(join(definitions, item.id + '.json')).sections)
  .map((s) => s.data)
  .filter((block) => block?.story)
const total = samples.length
const differences = []

async function extract(page, path) {
  await page.goto(url + path)
  const live = page.locator('#live')
  await live.waitFor({ timeout: 8000 })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  )
  return live.evaluate((el) => ({
    title: el.dataset.case,
    part: el.dataset.part,
    text: el.innerText.replace(/\s+/g, ' ').trim(),
    controls: Array.from(el.querySelectorAll('input,button,select,textarea,[role],a')).map((c) => [
      c.tagName,
      c.getAttribute('role'),
      c.getAttribute('aria-label'),
      c.disabled,
    ]),
    scroll: Array.from(el.querySelectorAll('[role="region"]')).map((c) => c.scrollTop),
  }))
}

// Preserve the archived example verbatim. Only its former separators differ
// from the current German labels. Compare all other text and controls exactly.
function currentLabels(snapshot) {
  const update = text => text
    .replaceAll('Lieferort Zürich · Am 2.', 'Lieferort Zürich. Am 2.')
    .replaceAll('Kosten in CHF · Für die Leitung', 'Kosten in CHF. Für die Leitung')
    .replaceAll(' · ', ', ')
  return {
    ...snapshot,
    text: update(snapshot.text),
    controls: snapshot.controls.map(([tag, role, label, disabled]) => [
      tag, role, label == null ? null : update(label), disabled,
    ]),
  }
}

async function worker() {
  const opts = { viewport: { width: 620, height: 640 }, reducedMotion: 'reduce', locale: 'de-CH' }
  const original = await browser.newPage(opts)
  const native = await browser.newPage(opts)
  while (samples.length) {
    const data = samples.shift()
    try {
      const [before, after] = await Promise.all([
        extract(original, data.asset + '&part=' + data.props.part),
        extract(native, 'iframe.html?viewMode=story&id=' + data.story),
      ])
      assert.deepEqual(after, currentLabels(before))
    } catch (error) {
      console.error(data.story, error.message.slice(0, 1500))
      differences.push(data.story)
    }
  }
  await original.close()
  await native.close()
}
try {
  await Promise.all([worker(), worker()])
  console.log(total, 'Vergleiche der Startansicht,', differences.length, 'Abweichungen')
  assert.equal(total, 144)
  assert.deepEqual(differences, [])
} finally {
  await browser.close()
  server.close()
}
