import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pack } from './pack.mjs'

const out = resolve(process.argv[2] ?? '.runtime/cli-check')
assert(!existsSync(out), 'Choose a new verification directory')
const cwd = join(import.meta.dirname, 'tests')
const rev = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (process.env.GITHUB_SHA) assert.equal(rev, process.env.GITHUB_SHA)
await import('./build.mjs')
mkdirSync(out, { recursive: true })
const report = pack(out)
const selected = readdirSync(cwd).filter((name) => /^[a-z-]+\.(mjs|py)$/.test(name))
const suite = join(out, 'checks.tar.gz')
execFileSync('tar', ['-czf', suite, ...selected, 'fixtures', 'tools'], { cwd })
const npm = execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim()
const state = execFileSync('git', ['status', '--porcelain', '--untracked-files=normal'], { encoding: 'utf8' })
const meta = { ...report, baseCommit: rev, modified: Boolean(state), node: process.version, npm }
if (process.env.GITHUB_ACTIONS) assert(!meta.modified, 'Package a clean checkout')
writeFileSync(join(out, 'inventory.json'), JSON.stringify(meta, null, 2) + '\n')
writeFileSync(
  join(out, 'package.sha256'),
  [report.archive, 'checks.tar.gz', 'inventory.json']
    .map((file) => hash('sha256', readFileSync(join(out, file))) + '  ' + file + '\n')
    .join(''),
)
console.log(
  report.archive,
  report.sha256,
  rev,
  meta.modified ? 'local changes' : 'clean',
  process.version,
  npm,
)
if (process.env.GITHUB_OUTPUT)
  writeFileSync(process.env.GITHUB_OUTPUT, 'sha256=' + report.sha256 + '\narchive=' + report.archive + '\n', {
    flag: 'a',
  })
