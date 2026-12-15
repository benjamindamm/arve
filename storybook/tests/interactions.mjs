import assert from 'node:assert/strict'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { generated, json } from '../scripts/paths.mjs'
import { serve } from '../scripts/preview.mjs'
import common from '../../examples/shadcn-examples/handbook/check.cjs'
import inputs from '../../examples/shadcn-examples/handbook/forms-tests.cjs'
import information from '../../examples/shadcn-examples/handbook/information-tests.cjs'
import tables from '../../examples/shadcn-examples/handbook/table-tests.cjs'
import charts from '../../examples/shadcn-examples/handbook/chart-tests.cjs'
import navigation from '../../examples/shadcn-examples/handbook/navigation-tests.cjs'

const suites = { inputs, layers: common.layers, information, tables, charts, navigation }
const queue = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(suites)
const server = serve('shadcn', 6120, '/bibliotheken/shadcn/')
const base = 'http://127.0.0.1:6120/bibliotheken/shadcn/'
process.env.EXAMPLE_URL = base
process.env.HANDBOOK_URL = base + 'handbook/icons/lucide/LICENSE.txt'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const errors = []
const visited = new Set()
const originals = process.env.COMPARE_ORIGINALS === '1'
const nav = json(join(generated, 'docs/navigation.json')).nav

async function load(page, component, part = 'task') {
  const entry = nav.find((p) => p.component === component)
  assert(entry, component)
  const sections = json(join(generated, 'docs', entry.id + '.json')).sections
  const data = sections.find((s) => s.data?.props?.part === part)?.data
  const id = data?.story
  assert(id, component + ' / ' + part)
  visited.add(id)
  const url = originals
    ? data.asset + '&part=' + encodeURIComponent(part)
    : 'iframe.html?viewMode=story&id=' + encodeURIComponent(id)
  await page.goto(base + url)
  await page.locator('main[data-case="' + component + '"][data-part="' + part + '"]').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await common.settle(page, 125)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, id)
  assert.equal(await page.locator('details.compare,[aria-label="Statische Referenzvergleiche"]').count(), 0)
}

async function run() {
  while (queue.length) {
    const name = queue.shift()
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(7000)
    page.on('pageerror', (error) => errors.push([page.url(), error.message]))
    try {
      await suites[name](page, { ...common, load, assert })
      console.log('OK', name)
    } catch (error) {
      console.error(name, page.url(), error.stack.slice(0, 850))
      errors.push([name, page.url()])
    } finally {
      await page.close()
    }
  }
}
try {
  await Promise.all([run(), run(), run()])
  console.log(visited.size, originals ? 'Originale' : 'Stories', 'mit dem bisherigen Browser-Test geprüft')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  server.close()
}
