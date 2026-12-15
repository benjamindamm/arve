import test from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { system as folder } from '../../scripts/paths.mjs'
import { createBook, scaffold, changedPages } from '../server/book.mjs'
import { changeText, merge, setEditorial, splitPage, joinPage } from '../server/merge.mjs'
import { revision, stableTree } from '../server/files.mjs'
const system = { id: 'shadcn' }
const original = stableTree(join(folder, 'content'))
const base = createBook(original.files, system)
const file = 'komponenten/button.md',
  yaml = file.replace('.md', '.yaml')
const replace = (map, name, from, to) => {
  const text = map.get(name).toString()
  assert(text.includes(from))
  map.set(name, Buffer.from(text.replace(from, to)))
}
function edit(...edits) {
  const files = new Map(original.files)
  for (const args of edits) replace(files, ...args)
  return createBook(files, system)
}

test('all 116 pages stay byte-identical, mixed CRLF and unknown details survive a scoped change', () => {
  assert.equal(base.pages.length, 116)
  for (const p of base.pages) {
    const bytes = original.files.get(p.file)
    assert.deepEqual(joinPage(splitPage(bytes)), bytes)
    assert.deepEqual(
      setEditorial(setEditorial(bytes, { status: 'checked', approval: 'apr_test' }), null),
      bytes,
    )
  }
  const text =
    '---\r\nid: example # keep\r\ncustom: {x: 1}\r\n---\r\n\r\n<!-- section: notes -->\r\n\r\nÄÖ!\r\n'
  assert.equal(
    changeText(Buffer.from(text), 'notes', 'Ein Satz.').toString(),
    text.replace('ÄÖ!', 'Ein Satz.'),
  )
  assert.equal(merge([base, base, base]).stamp, original.stamp)
})
test('a status update preserves the following YAML comments and blank lines', () => {
  const header = '---\r\nid: button\r\n'
  const rest = '\r\n# Beschreibung\r\ntitle: Button\r\n---\r\nText\r\n'
  const before = Buffer.from(header + 'editorial: {status: draft}\r\n' + rest)
  const after = setEditorial(before, { status: 'review' })
  assert.equal(after.toString(), header + 'editorial:\r\n  status: review\r\n' + rest)
  assert.equal(setEditorial(after, null).toString(), header + rest)
})
test('accept a sentence and reject another in the same file, preserving a parallel target edit', () => {
  const incoming = edit([file, 'Ein Button', 'Ein Test'], [file, 'Zeige Fokus', 'Neuer Name'])
  const target = edit([file, 'Im Formular', 'Im Kontaktformular'])
  const all = merge([base, target, incoming])
  assert.equal(all.changes.length, 2)
  const row = all.changes.find((c) => c.section === 'states')
  const next = merge([base, target, incoming], { [row.key]: 'keep' })
  assert.equal(
    next.files.get(file).toString(),
    target.files.get(file).toString().replace('Ein Button', 'Ein Test'),
  )
  assert.deepEqual(changedPages(target, createBook(next.files, system)), ['shadcn-button'])
  assert.equal(revision(original.files), original.stamp)
})
test('choice for a three-way conflict expires when any of its inputs change', () => {
  const theirs = edit([file, 'Ein Button', 'Ein Formular'])
  const mine = edit([file, 'Ein Button', 'Ein Schalter'])
  const row = merge([base, theirs, mine]).changes[0]
  assert.equal(row.decision, 'open')
  const decision = { [row.key]: 'take' }
  assert.deepEqual(merge([base, theirs, mine], decision).files.get(file), mine.files.get(file))
  assert.equal(
    merge([base, theirs, edit([file, 'Ein Button', 'Ein Dritter'])], decision).changes[0].decision,
    'open',
  )
})
test('independent YAML parameters in one block merge without altering formatting', () => {
  const add = (book) => {
    const map = new Map(book.files)
    replace(map, yaml, 'part: task', 'part: task\n    label: "Sichern" # editor\n    size: small')
    return createBook(map, system)
  }
  const doc = add(base)
  const left = new Map(doc.files),
    right = new Map(doc.files)
  replace(left, yaml, 'size: small', 'size: large')
  replace(right, yaml, '"Sichern"', '"Speichern"')
  const result = merge([doc, createBook(left, system), createBook(right, system)])
  assert.equal(result.changes[0].conflict, false)
  assert.equal(
    result.files.get(yaml).toString(),
    left.get(yaml).toString().replace('"Sichern"', '"Speichern"'),
  )
})
test('profile and empty systems share the same chapter roles, no system-specific logic', () => {
  for (const [id, profile] of [
    ['two', 'empty'],
    ['three', 'starter'],
  ]) {
    const book = createBook(scaffold(id, 'Beispiel', profile), { id })
    assert.deepEqual(
      book.pages
        .filter((p) => p.role === 'chapter')
        .map((p) => p.chapterRole)
        .sort(),
      base.pages
        .filter((p) => p.role === 'chapter')
        .map((p) => p.chapterRole)
        .sort(),
    )
    assert(!book.pages.some((p) => p.id.includes('shadcn')))
  }
})
