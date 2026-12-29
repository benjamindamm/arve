import assert from 'node:assert/strict'
import { test } from 'node:test'
import { portalReferences, references } from '../host/references.mjs'
import { documentItem, loadSystem, quickLinks, scope, search, systemFromIndex } from '../portal/index.js'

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

test('component quick access sorts names and keeps the selected stories and MDX together', () => {
  const extra = { ...docs, id: 'aktionen-freigabe--hilfe', name: 'Hilfe' }
  const first = { ...docs, id: 'aktionen-aktion--docs', title: 'Aktionen/Aktion' }
  const meta = { [docs.id]: { type: 'component', order: 1 }, [first.id]: { type: 'component', order: 2 } }
  const library = index(intro, docs, ready, extra, first)
  const system = systemFromIndex('west', { ...config, start: intro.id }, library, meta)
  const rows = quickLinks(
    system,
    system.items.find((i) => i.id === docs.id),
  )
  assert.deepEqual(
    rows.map((row) => row.item.id),
    [intro.id, first.id, docs.id, ready.id, extra.id],
  )
  const plain = systemFromIndex('west', { ...config, start: intro.id }, library)
  assert.deepEqual(
    quickLinks(
      plain,
      plain.items.find((i) => i.id === docs.id),
    ).map((row) => row.item.id),
    [intro.id, docs.id, ready.id, extra.id, first.id],
  )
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
