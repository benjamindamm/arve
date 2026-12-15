import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { verifyArchive } from '../scripts/public-archive.mjs'

test('An arbitrary local website cannot become the official public archive', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'arve-archive-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  writeFileSync(join(root, 'index.html'), '<!doctype html><title>Local</title>')
  assert.throws(() => verifyArchive(root), /unvollständig oder verändert/)
  symlinkSync(root, join(root, 'workspace'), 'dir')
  assert.throws(() => verifyArchive(root), /Dateityp/)
})
