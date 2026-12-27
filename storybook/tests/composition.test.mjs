import assert from 'node:assert/strict'
import { test } from 'node:test'
import { portalReferences, references } from '../host/references.mjs'
import {
  catalogueGroups,
  documentItem,
  loadSystem,
  quickLinks,
  scope,
  search,
  systemFromIndex,
} from '../portal/index.js'

const docs = { id: 'aktionen-freigabe--docs', type: 'docs', title: 'Aktionen/Freigabe', name: 'Docs' }
const ready = { ...docs, id: 'aktionen-freigabe--bereit', type: 'story', name: 'Bereit' }
const intro = { ...ready, id: 'willkommen--start', title: 'Willkommen', name: 'Start' }
const config = { title: 'Bibliothek', url: 'https://ui.example.org/produkte/west', start: docs.id }
const index = (...items) => ({ v: 5, entries: Object.fromEntries(items.map((item) => [item.id, item])) })

test('The portal uses the configured Docs start and keeps all stories in the original tree', () => {
  const input = [{ id: 'west', ...config, url: config.url + '/' }]
  assert.deepEqual(references('portal', input).west, { title: config.title, url: config.url })
  const ref = portalReferences('portal', input).west
  assert.deepEqual(ref, config)
  const system = systemFromIndex('west', ref, index(intro, docs, ready))
  assert.equal(system.items[0].path, '/docs/west_' + docs.id)
  assert.deepEqual([...system.root.children.keys()], ['Willkommen', 'Aktionen'])
  for (const selected of system.items.filter((item) => item.parts[0] === 'Aktionen')) {
    const paths = quickLinks(system, selected).map(({ item }) => item.path)
    assert.deepEqual(paths, ['/docs/west_' + docs.id, '/story/west_' + ready.id])
  }
})

test('A story-only library stays usable and reports a stale configured start', () => {
  const source = index(intro, ready)
  const system = systemFromIndex('west', { ...config, start: undefined }, source)
  assert.equal(system.items[0].path, '/story/west_' + intro.id)
  assert.equal(system.problem, null)
  const stale = systemFromIndex('west', config, source)
  assert.equal(stale.items[0].path, system.items[0].path)
  assert.match(stale.problem, /Startseite fehlt/)
})

test('quick access groups only complete catalogues and keeps variants with the component', () => {
  const link = (id, title, order) => ({ item: { id, content: { group: { key: title, title, order } } } })
  const primary = link('anzeigen', 'Ergebnisse', 1)
  const variant = { item: ready, variant: true }
  const extra = { item: { ...docs, extraDoc: true } }
  const second = link('absenden', 'Senden', 0)
  assert.deepEqual(catalogueGroups([primary, variant]), [])
  assert.deepEqual(catalogueGroups([primary, variant, second, { item: intro }]), [])
  const groups = catalogueGroups([{ item: intro, back: true }, primary, variant, extra, second])
  assert.deepEqual(
    groups.map((g) => g.title),
    ['Senden', 'Ergebnisse'],
  )
  assert.deepEqual(groups[1].entries, [primary, variant, extra])
  assert.equal(groups[1].count, 1)
})

test('Named MDX beside Autodocs retains its own name, search result and start link', () => {
  const extra = { ...docs, id: 'aktionen-freigabe--anwendung', name: 'Anwendung' }
  const system = systemFromIndex('west', { ...config, start: extra.id }, index(docs, ready, extra))
  const [home] = system.items
  assert.equal(home.label, extra.name)
  assert.deepEqual(search(system.items, 'Freigabe Anwendung'), [home])
  assert.deepEqual(
    quickLinks(system, home).map((link) => link.label),
    ['Freigabe', 'Bereit', 'Anwendung'],
  )
})

test('Identical story IDs and a reference named manual keep independent search scopes', () => {
  const source = index(ready)
  const systems = ['west', 'east', 'manual'].map((ref) => systemFromIndex(ref, config, source))
  const manual = { viewMode: 'manual', path: '/handbuch', parts: ['Anleitung'] }
  const items = [...systems.flatMap((s) => s.items), manual]
  for (const { ref } of systems) {
    const hits = search(items, 'Freigabe Bereit', { system: ref })
    assert.deepEqual(
      hits.map((hit) => hit.path),
      ['/story/' + ref + '_' + ready.id],
    )
  }
  assert.deepEqual(search(items, '', { system: scope(manual) }), [manual])
})

test('Document messages use the right reference on a shared origin and reject unrelated senders', () => {
  const origin = new URL(config.url).origin
  const systems = ['west', 'east'].map((ref) =>
    systemFromIndex(ref, { ...config, url: origin + '/produkte/' + ref }, index(docs, ready)),
  )
  const current = { ref: 'east', id: docs.id }
  assert.equal(documentItem(systems, origin, current, 'west'), systems[1].items[0])
  assert.equal(documentItem(systems, origin, { id: docs.id }, 'east'), systems[1].items[0])
  assert.equal(documentItem(systems, 'https://other.example.org', current, 'east'), undefined)
  assert.equal(documentItem(systems, origin, { ref: 'unknown', id: docs.id }, 'east'), undefined)
  assert.equal(documentItem(systems, origin, { ref: 'west', id: ready.id }, 'east'), undefined)
})

test('Invalid or empty indexes cannot produce broken links', () => {
  for (const source of [
    null,
    { entries: [] },
    index(),
    index({ ...ready, name: null }),
    index({ ...docs, title: ' / ' }),
    { entries: { broken: { type: 'story', title: 'Test', name: 'Fehler' } } },
    { entries: { other: ready } },
  ]) {
    assert.throws(() => systemFromIndex('west', config, source), /Index|Eintrag/)
  }
})

test('A failed index returns a scoped diagnostic without the remote response body', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch')
  for (const [status, message] of [
    [200, /keinen gültigen Storybook-Index/],
    [401, /Berechtigung/],
    [403, /Berechtigung/],
    [404, /404/],
    [503, /503/],
  ]) {
    fetch.mock.mockImplementation(() => new Response('<html>Private Info</html>', { status }))
    const result = await loadSystem(['west', config])
    assert.equal(result.ref, 'west')
    assert.match(result.problem, message)
    assert.doesNotMatch(result.problem, /Private Info/)
  }
})
