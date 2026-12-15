import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { installTestMedia } from './test-media.mjs'

test('each isolated app gets its own media files and existing uploads survive collisions', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'arve-test-media-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const folder = join(root, 'media')
  const first = join(folder, 'alpha.gif')
  const second = join(folder, 'beta.gif')
  const cleanup = installTestMedia(root)
  assert.equal(readFileSync(first).subarray(0, 3).toString(), 'GIF')
  cleanup()
  assert(!existsSync(folder))
  mkdirSync(folder)
  writeFileSync(second, 'keep')
  assert.throws(() => installTestMedia(root), { code: 'EEXIST' })
  assert(!existsSync(first))
  assert.equal(readFileSync(second, 'utf8'), 'keep')
})
