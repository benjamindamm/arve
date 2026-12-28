import { join } from 'node:path'
import { readBrand } from '../../../storybook/scripts/branding.mjs'
import { writeHandbookRoutes } from '../../../storybook/scripts/assets.mjs'
import { searchPage } from '../../../storybook/portal/search.js'
import { dist } from './paths.mjs'
import { save, sha } from './resources.mjs'
import { ensure } from './options.mjs'

const placeholder = "window['REFS'] = {};"
const htmlText = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const encode = (value) =>
  JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026')
function script(dir, data, live = Boolean(data.reload)) {
  let js = 'globalThis.__ARVE__ = JSON.parse(' + encode(JSON.stringify(data)) + ');\n'
  if (data.reload)
    js +=
      "new EventSource('./__arve_live').onmessage = e => { if(e.data !== globalThis.__ARVE__.reload) location.reload() }\n"
  // The no-store development server can swap trees after serving the HTML
  // but before the browser asks for its data. Only immutable builds use hashes.
  const path = live ? 'assets/arve-live.js' : 'assets/arve-' + sha(js).slice(0, 20) + '.js'
  save(dir, path, js)
  return '<script src="./' + path + '"></script>'
}
function inject(html, head) {
  ensure(html.includes('<head>'), 'Unvollständige HTML-Vorlage.', 1)
  return html.replace('<head>', () => '<head><meta charset="utf-8">' + head)
}

export function client(assets, flavour, dir, brand, settings = {}) {
  const identity = brand ?? readBrand(undefined, join(dist, 'public'))
  assets.copy(flavour, dir, ['index.html'])
  for (const [file, data] of identity.assets) save(dir, file, data)
  const source = assets.read(flavour + '/index.html').toString()
  const markup = source.replace('__BRAND_NAME__', () => htmlText(identity.brand.name))
  const favicon = '<link rel="icon" href="' + identity.favicon + '">'
  save(dir, 'index.html', inject(markup, favicon + script(dir, { ...settings, brand: identity.brand })))
}

function handbook(assets, dir, book, live) {
  assets.copy('handbook', dir, ['iframe.html', 'index.json'])
  const { v, entries } = JSON.parse(assets.read('handbook/index.json'))
  const [template] = Object.values(entries)
  const index = { v, entries: {} },
    pages = {},
    images = new Set()
  // The native manager opens the first entry when it has no explicit path.
  // Keep its sidebar in handbook order even when filenames sort differently.
  const children = Map.groupBy(book.model.nav, (node) => node.parent)
  function* visit(page) {
    yield page
    for (const child of children.get(page.id) ?? []) yield* visit(book.byId.get(child.id))
  }
  for (const { editorial, file, ...page } of visit(book.pages.find((p) => p.role === 'home'))) {
    const { docsId: id, storyTitle: title } = page
    index.entries[id] = { ...template, id, title }
    pages[id] = page
    for (const image of page.images ?? []) images.add(image.path)
  }
  ensure(Object.keys(pages).length === book.pages.length, 'Die Navigation des Handbuchs ist unvollständig.')
  const model = { ...book.model, exampleUrl: book.library?.url }
  for (const name of images) save(dir, name, book.files.get(name))
  const icons = 'public/handbook/icons/lucide'
  if (JSON.stringify(pages).includes('/handbook/icons/lucide/')) {
    assets.copy(icons, join(dir, 'handbook/icons/lucide'))
  }
  const head = script(dir, { pages, model }, live)
  save(dir, 'iframe.html', inject(assets.read('handbook/iframe.html').toString(), head))
  for (const file of ['index.json', 'stories.json']) save(dir, file, JSON.stringify(index))
  save(dir, 'metadata.json', '{}\n')
  writeHandbookRoutes(book.targets, dir)
}

function manager(assets, dir, refs, live) {
  const starts = [],
    entries = {}
  for (const [id, { title, url, start }] of Object.entries(refs)) {
    // Storybook's public-ref mode requests the same anonymous index as the
    // portal. Its "unknown" mode uses credentials, incompatible with a Vite
    // server's normal anonymous CORS response.
    entries[id] = { title, url, id, type: 'server-checked' }
    if (start) starts.push({ title, href: './?path=/docs/' + id + '_' + encodeURIComponent(start) })
  }
  const html = assets.read('manager/index.html').toString()
  ensure(html.split(placeholder).length === 2, 'Unbekannte Storybook-Vorlage. Die Paketversion prüfen.', 1)
  assets.copy('manager', dir, ['index.html', 'iframe.html'])
  save(
    dir,
    'index.html',
    html.replace(placeholder, () => "window['REFS'] = " + encode(entries) + ';'),
  )
  save(
    dir,
    'iframe.html',
    inject(assets.read('manager/iframe.html').toString(), script(dir, { starts }, live)),
  )
}

// Only consume the in-memory snapshots verified by the caller. No directory
// copies from the customer, the workspace, an editor or a live export.
export function render(assets, dir, model, sources, { studio, reload } = {}) {
  const refs = {},
    search = {}
  for (const { system, book, bookUrl, url } of sources) {
    const { id, title, storybook } = system
    if (book) {
      const home = book.pages.find((p) => p.role === 'home')
      refs[id] = { title, url: bookUrl, start: home.docsId, studio: studio ? studio.ids.has(id) : undefined }
      search[id] = Object.fromEntries(
        book.pages.map((page) => [page.docsId, searchPage(page, id, book.categories)]),
      )
      handbook(assets, join(dir, 'bibliotheken', id), book, Boolean(reload))
    }
    if (storybook) {
      refs[storybook.id] = {
        title: title + (book ? ' · Bibliothek' : ''),
        url,
        start: storybook.start,
        studio: studio ? false : undefined,
      }
    }
  }
  manager(assets, join(dir, 'storybook'), refs, Boolean(reload))
  client(assets, studio ? 'portal-studio' : 'portal', dir, model.brand, {
    refs,
    search,
    studio: studio?.origin,
    reload,
  })
  save(dir, 'THIRD_PARTY_NOTICES.txt', assets.read('THIRD_PARTY_NOTICES.txt'))
  return refs
}
