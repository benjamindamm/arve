import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renameSync, writeFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { author, fixture, seed, file, page, reviewer } from './helpers.mjs'
import { createBook } from '../server/book.mjs'
import { merge } from '../server/merge.mjs'
const book = (files) => createBook(files, { id: 'pilot' })
const edit = (files, name, a, b) => files.set(name, Buffer.from(files.get(name).toString().replace(a, b)))

test('foundation cards, targets and template changes stay in the draft until reviewed', async (t) => {
  const ctx = fixture(t)
  const original = ctx.system.adapter.target()
  let v = await ctx.run(author, 'create', { system: 'pilot', page: 'pilot-foundation', title: 'Grundlagen' })
  const path = join(v.draft.folder, 'foundation/index.md')
  const text = readFileSync(path, 'utf8') + '\n<!-- block: symbols -->\n'
  const blocks = join(v.draft.folder, 'foundation/index.yaml')
  const card = 'symbols:\n  type: presentationCard\n  preview: icons\n  title: Zeichen\n  pageSlug: '
  writeFileSync(path, text)
  writeFileSync(blocks, card + 'pilot-foundation-start\n')
  v = await ctx.open(v)
  const symbols = (side) => v.versions[side].page.sections.find((s) => s.name === 'symbols')?.data
  assert.deepEqual(v.errors, [])
  assert.equal(symbols('target'), undefined)
  assert.equal(symbols('incoming').title, 'Zeichen')
  assert.equal(symbols('result').pageSlug, 'pilot-foundation-start')
  assert.ok(v.selected.required)
  writeFileSync(blocks, card + 'unknown-id\n')
  v = await ctx.open(v)
  assert.match(v.errors.join(), /foundation\/index.md.*unknown-id/)
  assert.deepEqual(v.versions.target.issues, [])
  writeFileSync(blocks, card + 'pilot-foundation-start\n')
  writeFileSync(path, text.replace('version: 1.0.0', 'version: 2.0.0'))
  v = await ctx.open(v)
  assert.match(v.errors.join(), /foundation\/index.md.*arve\.foundations-overview/)
  assert.equal(v.versions.target.page.presentation.version, '1.0.0')
  assert.equal(v.versions.incoming.page.presentation.version, '2.0.0')
  assert.equal(ctx.system.adapter.target().stamp, original.stamp)
  assert.deepEqual(ctx.system.adapter.target().files, original.files)
})

test('move, copy and rename preserve the original identity, require redirects and retain comments only on the original', async (t) => {
  const ctx = fixture(t)
  let v = await ctx.run(author, 'create', { system: 'pilot', page, title: 'Struktur', assign: 'reviewer' })
  const root = v.draft.folder
  const raw = readFileSync(join(root, file), 'utf8')
  v = await ctx.act(reviewer, 'comment', v, { text: 'Beim Original', section: 'notes' })
  const moved = join(root, 'guide/renamed.md')
  renameSync(join(root, file), moved)
  writeFileSync(moved, raw.replace('Erste Schritte', 'Neuer Titel').replace('/guide/start', '/guide/new'))
  v = await ctx.open(v)
  assert.match(v.errors.join(), /Weiterleitung/)
  assert.equal(v.comments.length, 1)
  assert.equal(v.comments[0].page, page)
  writeFileSync(
    join(root, 'navigation.yaml'),
    'version: 1\ncategories: []\naliases:\n  /systems/pilot/guide/start: /systems/pilot/guide/new\n',
  )
  const copy = join(root, 'guide/copy.md')
  writeFileSync(copy, raw.replace('Erste Schritte', 'Kopie').replace('/guide/start', '/guide/copy'))
  v = await ctx.open(v)
  assert.match(v.errors.join(), /Doppelte Kennung/)
  writeFileSync(
    copy,
    readFileSync(copy, 'utf8')
      .replace('id: ' + page, 'id: pilot-duplicate')
      .replace('order: 10', 'order: 20'),
  )
  v = await ctx.open(v)
  assert.deepEqual(v.errors, [])
  assert.equal(v.selected.title, 'Neuer Titel')
  assert.equal(v.selected.id, page)
  assert(v.rows.find((row) => row.id === 'pilot-duplicate').required)
  assert.equal(v.comments[0].stale, true)
  assert(!v.comments.some((c) => c.page === 'pilot-duplicate'))
  assert.equal(v.versions.result.page.file, 'guide/renamed.md')
  assert.equal(v.versions.base.page.file, file)
  assert.equal(ctx.system.adapter.target().files.get(file).toString(), raw)
})
test('deletion against edit, concurrent ordering, invalid targets and filename collisions are explicit', () => {
  const base = book(seed())
  const removed = seed()
  removed.delete(file)
  const updated = seed()
  edit(updated, file, 'Welche', 'Was für eine')
  const conflict = merge([base, book(updated), book(removed)])
  assert.equal(conflict.changes[0].decision, 'open')
  assert(conflict.files.get(file).equals(updated.get(file)))
  const rejected = merge([base, book(updated), book(removed)], { [conflict.changes[0].key]: 'take' })
  assert(!rejected.files.has(file))
  const [a, b] = [seed(), seed()]
  edit(a, file, 'order: 10', 'order: 15')
  edit(b, file, 'order: 10', 'order: 20')
  const order = merge([base, book(a), book(b)])
  assert(order.changes.some((c) => c.label.includes('Reihenfolge') && c.conflict))
  edit(a, file, 'Welche', '[Fehlende Seite](wrong.md) · Welche')
  assert.throws(() => book(a), /unbekannter Link/)
  const left = seed(),
    right = seed()
  left.set('shared.md', left.get(file))
  left.delete(file)
  right.set('shared.md', right.get('pattern/start.md'))
  right.delete('pattern/start.md')
  edit(right, 'component/index.md', '../pattern/start.md', '../shared.md')
  assert.match(merge([base, book(left), book(right)]).errors.join(), /Dateinamen/)
})
test('strict headers, sections, duplicate keys and conflict markers block approval without destroying the last complete copy', async (t) => {
  const ctx = fixture(t)
  let v = await ctx.run(author, 'create', { system: 'pilot', title: 'Schutz', page })
  const path = join(v.draft.folder, file)
  const original = readFileSync(path, 'utf8')
  for (const text of [
    original.replace('---\n', '---\nnewField: 1\n'),
    original.replace('---\n', '---\nid: twice\n'),
    original + '\n<<<<<<< LEFT\nNicht für die Vorschau\n=======\n>>>>>>> RIGHT\n',
    original + '\n<!-- section: notes -->\nDoppelt',
    original + '\n<!-- block: future -->',
    original + '\n<!-- section: task -->\nFalsche Reihenfolge',
    original + '\n<!-- section: INVALID!',
  ]) {
    writeFileSync(path, text)
    v = await ctx.open(v)
    assert(v.draft.blocked)
    assert(!JSON.stringify(v.versions).includes('<<<<<<<'))
    assert.equal(readFileSync(path, 'utf8'), text)
    await assert.rejects(ctx.approve(v))
  }
})
