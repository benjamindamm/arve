import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { rendererVersion } from '../studio/renderer-version.mjs'
import { digest, hash } from '../studio/server/files.mjs'

test('a release number alone preserves existing Studio approvals across CLI upgrades', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'arve-preview-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const source = join(dir, 'preview.jsx')
  const file = join(dir, 'package-lock.json')
  const dependency = { version: '0.9.0', integrity: 'original' }
  const root = { version: '0.9.0', devDependencies: { ui: '0.9.0' } }
  const lock = { version: '0.9.0', lockfileVersion: 3, packages: { '': root, 'node_modules/ui': dependency } }
  const bytes = () => JSON.stringify(lock, null, 2) + '\n'
  const build = () => {
    writeFileSync(file, bytes())
    return rendererVersion(dir, new Set([source]), file)
  }
  writeFileSync(source, 'original')
  const original = digest([
    ['package-lock.json', hash(bytes())],
    ['preview.jsx', hash('original')],
  ])
  assert.equal(build(), original)
  lock.version = '0.9.1'
  assert.throws(build, /Lockfile/)
  root.version = lock.version
  assert.equal(build(), original)
  for (const [entry, key] of [
    [dependency, 'version'],
    [dependency, 'integrity'],
    [root.devDependencies, 'ui'],
  ]) {
    const old = entry[key]
    entry[key] = '0.9.1'
    assert.notEqual(build(), original)
    entry[key] = old
  }
  writeFileSync(source, 'changed')
  assert.notEqual(build(), original)
})
