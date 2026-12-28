import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { cpSync, mkdtempSync, rmSync, writeFileSync, renameSync } from 'node:fs'
import { pack } from '../pack.mjs'

test('npm pack erkennt einen fehlenden Einstieg und zusätzlich ausgelieferte Dateien', (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'pack-test-'))
  t.after(() => rmSync(folder, { recursive: true, force: true }))
  const copy = join(folder, 'copy')
  for (const path of ['dist', 'package.json', 'README.md', 'LICENSE'])
    cpSync(resolve(import.meta.dirname, '..', path), join(copy, path), { recursive: true })
  const entry = join(copy, 'dist/cli.mjs')
  renameSync(entry, join(copy, 'disabled'))
  assert.throws(() => pack(folder, copy), /Dateiliste/)
  renameSync(join(copy, 'disabled'), entry)
  writeFileSync(join(copy, 'dist/private-notes.txt'), 'UNRELEASED NOTE')
  assert.throws(() => pack(folder, copy), /Dateiliste/)
  rmSync(join(copy, 'dist/private-notes.txt'))
  assert(pack(folder, copy).files.includes('dist/handbook/iframe.html'))
})
