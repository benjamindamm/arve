import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'
import { stringify } from 'yaml'
import { scaffold } from '../server/book.mjs'
import { FileAdapter, exportTree } from '../server/files.mjs'
import { Studio } from '../server/service.mjs'

const system = 'fjord',
  page = 'fjord-guide-start'
const example = 'dialog-datei--loeschen'
const user = { id: 'redaktion', name: 'Redaktion', roles: ['publisher'], systems: [system] }
const library = {
  ref: system,
  version: '1.0',
  url: 'https://sample.invalid/',
  stories: [
    { id: example, title: 'Dialog/Datei', name: 'Löschen', controls: { wording: ['short', 'precise'] } },
  ],
}
export const index = {
  v: 5,
  entries: { [example]: { id: example, title: 'Dialog/Datei', name: 'Löschen', type: 'story' } },
}

function snapshot(text, wording = 'short') {
  const files = scaffold(system, 'Fjord', 'starter')
  const key = 'guide/start.md'
  const head = files
    .get(key)
    .toString()
    .split('\n---\n')[0]
    .replace('title: Erste Schritte', 'title: Datei löschen')
    .replace(/^summary: .+$/m, 'summary: Vor dem Löschen brauchen Teams eine klare Bestätigung.')
  files.set(
    key,
    Buffer.from(
      head +
        '\n---\n\n' +
        ['<!-- section: rules -->', '## Dialogtext', text, '<!-- block: dialog -->'].join('\n\n') +
        '\n',
    ),
  )
  files.set(
    'guide/start.yaml',
    Buffer.from(
      stringify({
        dialog: {
          type: 'story',
          title: 'Beispiel ausprobieren',
          height: 250,
          ref: system,
          version: library.version,
          storyId: example,
          props: { wording },
        },
      }),
    ),
  )
  return files
}

// Compute the choices using the same three-way merge, binding validation,
// review and approval code as Studio. Only project public, synthetic fields.
export async function scenario() {
  const work = mkdtempSync(join(tmpdir(), 'arve-example-'))
  let service
  try {
    const base = join(work, 'base'),
      root = join(work, 'target'),
      incoming = join(work, 'incoming')
    exportTree(base, snapshot('Frage vor dem Löschen nach einer Bestätigung.'))
    exportTree(root, snapshot('Nenne die Datei im Text. Die Aktion heisst «Löschen».'))
    exportTree(
      incoming,
      snapshot(
        'Nenne die Datei im Titel und die Folgen im Text. Die Aktion heisst «Datei löschen».',
        'precise',
      ),
    )
    const adapter = new FileAdapter({
      root,
      inputs: [{ id: 'proposal', title: 'Vorschlag', root: incoming, base }],
    })
    service = new Studio({
      root: join(work, 'state'),
      project: 'showcase',
      users: () => [user],
      systems: [{ id: system, title: 'Fjord', adapter, library }],
    })
    const call = (action, payload) => service.dispatch(user, action, { op: randomUUID(), page, ...payload })
    let view = await call('create', { system, title: 'Klarer bestätigen', input: 'proposal' })
    const act = async (action, extra) => {
      view = await call(action, { draft: view.draft.id, token: view.token, ...extra })
    }
    const seen = new Map(),
      versions = []
    function store(version) {
      if (!seen.has(version.stamp)) {
        const { editorial, parent, ...data } = version.page
        const sections = data.sections.map((section) => {
          if (!section.data) return section
          const { url, ...story } = section.data
          return { ...section, data: story }
        })
        seen.set(version.stamp, versions.length)
        versions.push({
          stamp: String(versions.length),
          page: { ...data, sections },
          model: { nav: [], categories: [], guidance: [] },
          images: [],
          issues: [],
        })
      }
      return seen.get(version.stamp)
    }
    const changes = view.changes.map(
      ({ key, kind, section, label, before, after, base, conflict, decision }, i) => ({
        key: String(i),
        kind,
        section,
        label,
        before,
        after,
        base,
        conflict,
        decision,
      }),
    )
    assert.equal(changes.length, 2)
    assert.equal(changes.filter((c) => c.conflict).length, 1)
    const keys = view.changes.map((c) => c.key)
    const states = {}
    function record(state) {
      assert.deepEqual(view.errors, [])
      const { selected, open, pending, needed, approved, ready, complete } = view
      const { id, title, chapter, required, status, original, proposed, baseline } = selected
      states[state] = {
        selected: { id, title, chapter, required, status, original, proposed, baseline },
        open,
        pending,
        needed,
        approved,
        ready,
        complete,
        decisions: view.changes.map((c) => c.decision),
        sides: Object.fromEntries(
          Object.entries(view.versions).map(([side, version]) => [side, store(version)]),
        ),
      }
    }
    const reviews = []
    const choose = async (a, b) => {
      for (const [i, choice] of [a, b].entries()) await act('select', { key: keys[i], choice })
    }
    // Two choices can yield identical text. Record every initial state before
    // the first approval, so no approval leaks into another path of the demo.
    for (const a of ['reset', 'take', 'keep'])
      for (const b of ['reset', 'take', 'keep']) {
        const state = a + '-' + b
        await choose(a, b)
        assert.notEqual(view.selected.status, 'checked')
        record(state)
        if (view.needed && !view.open && !view.pending) reviews.push([a, b])
      }
    for (const [a, b] of reviews) {
      await choose(a, b)
      await act('approve', { seen: view.proof })
      assert.equal(view.selected.status, 'checked')
      record(a + '-' + b + '-approved')
    }
    return { changes, states, versions }
  } finally {
    service?.close()
    rmSync(work, { recursive: true, force: true })
  }
}
