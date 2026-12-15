import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { readFileSync, writeFileSync, symlinkSync } from 'node:fs'
import { root } from '../../scripts/paths.mjs'
import { temporary, seed, file } from './helpers.mjs'
import { FileAdapter, exportTree, stableTree } from '../server/files.mjs'
const admin = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, [join(root, 'studio/admin.mjs'), ...args], {
      env: { PATH: '/dev/null' },
      stdio: ['ignore', 'pipe', 'pipe'],
      encoding: 'utf8',
    }),
  )
test('CLI validates legacy data and migrates into a fresh copy without changing pages, IDs or status', (t) => {
  const work = temporary(t),
    src = join(work, 'source'),
    dest = join(work, 'migrated')
  const files = seed()
  const original = '# Kommentar\r\ncategories: []\r\naliases: {}\r\n'
  files.set('navigation.yaml', Buffer.from(original))
  exportTree(src, files)
  const report = admin('validate', src)
  assert.equal(report.legacy, true)
  assert.equal(report.editorial, 0)
  assert.deepEqual(admin('migrate', src).changes, ['navigation.yaml'])
  assert.throws(() => admin('migrate', src, join(src, 'new')), /ausserhalb/)
  const copy = admin('migrate', src, dest)
  assert.equal(stableTree(src).stamp, report.stamp)
  assert.equal(stableTree(dest).stamp, copy.output)
  assert.deepEqual(readFileSync(join(dest, file)), files.get(file))
  assert.equal(readFileSync(join(dest, 'navigation.yaml'), 'utf8'), 'version: 1\r\n' + original)
  assert.deepEqual(admin('migrate', dest).changes, [])
  assert.throws(() => admin('migrate', src, dest), /belegt/)
  const target = join(work, 'managed')
  admin('init', dest, target)
  assert.equal(new FileAdapter({ root: target, managed: true }).target().stamp, copy.output)
  writeFileSync(join(dest, 'navigation.yaml'), 'version: 8\n')
  assert.throws(() => admin('validate', dest), /Formatversion/)
  symlinkSync(src, join(work, 'link'))
  assert.throws(() => admin('validate', join(work, 'link')), /Verknüpfung/)
  writeFileSync(
    join(src, file),
    files.get(file).toString().replace('---\n', '---\neditorial: {status: red}\n'),
  )
  assert.throws(() => admin('validate', src), /Redaktionsstatus/)
})
