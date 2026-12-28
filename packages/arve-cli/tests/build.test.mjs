import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { publishTree } from '../src/build.mjs'

test('Statische Ausgabe übersteht Teilfehler und schützt fremde Ziele und nachträgliche Änderungen', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'arve-build-'))
  t.after(() => rmSync(root, { force: true, recursive: true }))
  const out = join(root, 'handbuch')
  const model = { project: 'studio', out }
  const put = (text, dir) => writeFileSync(join(dir, 'index.html'), text)
  const generate = (dir) => put('freigegeben', dir)
  publishTree(model, generate)
  const original = readFileSync(join(out, 'arve-build.json'))
  assert.throws(
    () =>
      publishTree(model, (dir) => {
        put('unvollständig', dir)
        throw Error('Teilfehler')
      }),
    /Teilfehler/,
  )
  assert.deepEqual(readdirSync(root), ['handbuch'])
  assert.deepEqual(readFileSync(join(out, 'arve-build.json')), original)
  assert.equal(readFileSync(join(out, 'index.html'), 'utf8'), 'freigegeben')
  assert.throws(() => publishTree({ ...model, project: 'fremd' }, generate), /anderen Projekt/)
  assert.throws(
    () =>
      publishTree(model, (dir) => {
        generate(dir)
        put('extern', out)
      }),
    /verändert/,
  )
  assert.equal(readFileSync(join(out, 'index.html'), 'utf8'), 'extern')
  assert.throws(() => publishTree(model, generate), /verändert/)
  put('freigegeben', out)
  mkdirSync(join(out, 'fremd'))
  assert.throws(() => publishTree(model, generate), /verändert/)
  rmSync(join(out, 'fremd'), { recursive: true })
  symlinkSync(root, join(out, 'fremd'))
  assert.throws(() => publishTree(model, generate), /Verknüpfung/)
  rmSync(join(out, 'fremd'))
  publishTree(model, (dir) => put('aktualisiert', dir))
  assert.equal(readFileSync(join(out, 'index.html'), 'utf8'), 'aktualisiert')
})
