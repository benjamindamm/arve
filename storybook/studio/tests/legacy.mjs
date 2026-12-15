// Exercise the existing client components with a synthetic queue. Browser traffic
// is fulfilled in Playwright. No application server, login or database is involved.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { build } from 'vite'
import { chromium } from 'playwright'
import { root, repo } from '../../scripts/paths.mjs'

const origin = 'http://127.0.0.1:6890'
const system = { id: 1, slug: 'pilot', name: 'Pilot', home: 1 }
const sample = {
  id: 2,
  designSystem: 1,
  title: 'Button',
  _status: 'draft',
  editorialStatus: 'review',
  updatedAt: new Date().toISOString(),
  order: 10,
  pageType: 'component',
  slug: 'button',
  parent: 1,
  publication: 'changes',
}
const tree = {
  editable: true,
  system,
  pages: [
    {
      ...sample,
      title: 'Start',
      slug: 'start',
      editorialStatus: 'checked',
      pageType: 'overview',
      publication: 'published',
      id: 1,
      parent: null,
    },
    sample,
  ],
}
const side = { date: sample.updatedAt, examples: [], media: [] }
const detail = {
  canDecide: true,
  row: {
    id: 2,
    title: 'Button',
    system: 'Pilot',
    chapter: 'Komponenten',
    editorial: 'Im Review',
    date: sample.updatedAt,
    issues: [],
    stamp: 'test',
    count: 1,
    areas: ['Text'],
    stale: false,
  },
  release: 'test',
  changes: [
    {
      kind: 'Text',
      label: 'Beschreibung',
      before: 'Sichern',
      after: 'Speichern',
      left: 'summary',
      right: 'summary',
    },
  ],
  published: { ...side, href: '/original' },
  draft: { ...side, href: '/draft' },
  edit: '/unused',
}
const virtual = {
  'next/navigation': 'export const useRouter=()=>({replace(){}})',
  'next/link': 'export default "a"',
  '@payloadcms/ui':
    'export const useConfig=()=>({config:{routes:{api:"/api",admin:"/admin"}}}),useAuth=()=>({user:{id:1,isAdministrator:true}})',
  'example-entry': `import {createElement as el} from 'react'
import {createRoot} from 'react-dom/client'
import {AuthorDashboard} from '${repo}/src/admin/author-dashboard.tsx'
import {PageTree} from '${repo}/src/admin/page-tree.tsx'
import {Comparison} from '${repo}/src/docs/review/comparison.tsx'
const app=location.pathname==='/admin/handbook'?el(PageTree,{systems:[${JSON.stringify(system)}],initialSystem:"1"})
  :location.pathname==='/redaktion/aenderungen/2'?el(Comparison,{detail:${JSON.stringify(detail)}}):el(AuthorDashboard)
createRoot(document.querySelector('main')).render(app)`,
}
const built = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: 'error',
  resolve: { dedupe: ['react', 'react-dom'] },
  css: { postcss: { plugins: [] } },
  oxc: { jsx: { runtime: 'automatic' } },
  plugins: [
    {
      name: 'isolated-review',
      enforce: 'pre',
      resolveId(name) {
        if (Object.hasOwn(virtual, name)) return '\0' + name
      },
      load(id) {
        return id.startsWith('\0') ? virtual[id.slice(1)] : null
      },
    },
  ],
  build: { minify: false, write: false, rolldownOptions: { input: 'example-entry' } },
})
const bundle = Array.isArray(built) ? built[0] : built
const style = ['admin/editor.css', 'docs/review/review.css']
  .map((path) => readFileSync(repo + '/src/' + path, 'utf8'))
  .join('\n')
const script = bundle.output.find((f) => f.isEntry).code
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage()
  const errors = [],
    requests = []
  page.setDefaultTimeout(5000)
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e.message)
  })
  await page.route('**/*', async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    if (request.method() !== 'GET' || url.origin !== origin) {
      errors.push(request.method() + ' ' + url.pathname)
      return route.abort()
    }
    const path = url.pathname
    requests.push(path)
    const data = {
      '/api/design-systems': { docs: [system] },
      '/api/pages': { docs: [sample, { ...sample, id: 5, title: 'Veröffentlicht', _status: 'published' }] },
      '/api/pages/handbook-tree': tree,
      '/redaktion/aenderungen/2/stand': { stamp: 'test' },
    }
    if (data[path]) return route.fulfill({ json: data[path] })
    if (path === '/ui.js') return route.fulfill({ body: script, contentType: 'text/javascript' })
    if (['/draft', '/original'].includes(path))
      return route.fulfill({
        contentType: 'text/html',
        body:
          '<main><p data-review-field="summary">' +
          (path === '/draft' ? 'Speichern' : 'Sichern') +
          '</p></main>',
      })
    if (['/admin', '/admin/handbook', '/redaktion/aenderungen/2'].includes(path))
      return route.fulfill({
        contentType: 'text/html',
        body:
          '<!doctype html><meta charset="utf-8"><style>' +
          style +
          '</style><main></main><script type="module" src="/ui.js"></script>',
      })
    return route.fulfill({ status: 404 })
  })
  await page.goto(origin + '/admin')
  await page.locator('a[href="/redaktion/aenderungen/2"]').waitFor()
  assert.equal(await page.locator('a[href="/redaktion/aenderungen/5"]').count(), 0)
  await page.getByRole('link', { name: /Seitenbaum öffnen/ }).click()
  await page.getByText('Alle aufklappen').click()
  await page.getByRole('img', { name: /Redaktion: Im Review/ }).waitFor()
  await page.getByText('Button', { exact: true }).first().waitFor()
  await page.goBack()
  await page.locator('a[href="/redaktion/aenderungen/2"]').click()
  await page.getByRole('button', { name: 'Nebeneinander' }).click()
  await page.frameLocator('iframe[name=arve-draft-review]').getByText('Speichern').waitFor()
  await page.frameLocator('iframe[name=arve-public-review]').getByText('Sichern').waitFor()
  await page.getByRole('button', { name: /Felder/ }).click()
  await page.locator('.rv-diff').waitFor()
  await page.getByRole('button', { name: /Entwurf übernehmen/ }).click()
  const dialog = page.getByRole('dialog')
  for (const label of ['Nur freigeben', 'Änderungen anfordern', 'Entwurf veröffentlichen'])
    await dialog.getByRole('radio', { name: new RegExp(label) }).check()
  await dialog.getByRole('button', { name: 'Abbrechen' }).click()
  assert.deepEqual(errors, [])
  assert(requests.includes('/api/pages/handbook-tree'))
  console.log(
    'Bisherige Komponenten · Übersicht, Seitenbaum, Status, beide Vorschauen, Feldvergleich und Entscheidungsdialog isoliert geprüft.',
  )
} finally {
  await browser.close()
}
