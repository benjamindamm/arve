// Runs against two isolated instances. Credentials and private evidence stay on the operator host.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import assert from 'node:assert/strict'
const [root, ref, refUrl, tip, tipUrl, archive] = process.argv.slice(2)
assert(root && ref && refUrl && tip && tipUrl && process.env.ARVE_CONTINUITY_DIR)
const base = resolve(root)
mkdirSync(base, { mode: 0o700 })
const run = (...args) =>
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/editorial/continuity.ts', ...args], {
    stdio: 'inherit',
  })
const input = (f) => JSON.parse(readFileSync(f, 'utf8'))
const a = input(ref),
  b = input(tip)
assert(a.snapshot && a.snapshot === b.snapshot, 'Sicherungen stimmen nicht überein')
assert.notEqual(a.build, b.build)
const old = join(base, 'reference.json'),
  current = join(base, 'candidate.json')
run('capture', ref, refUrl, old)
run('capture', tip, tipUrl, current)
if (process.env.ARVE_FULL_AUDIT === '1') {
  const next = join(base, 'incremental.json'),
    full = join(base, 'full.json')
  run('capture', tip, tipUrl, next, current)
  run('capture', tip, tipUrl, full)
  run('audit', full, next)
}
const path = join(base, 'report.json')
run('plan', current, old, path, ...(archive ? [archive] : []))
const report = input(path)
assert.equal(report.cases.length + report.excluded, b.rows.length)
if (report.cases.some((c) => c.status === 'Ausgabe ungeklärt')) process.exitCode = 1
