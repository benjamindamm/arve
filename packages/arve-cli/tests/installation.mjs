// Copy this test and its two siblings outside the checkout before running it.
import { createHash } from 'node:crypto'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { manifest, registry, run } from './registry.mjs'

const archive = resolve(process.argv[2])
const { name, version } = manifest(archive)
assert.equal(name, 'arve-cli')
const dir = mkdtempSync(join(tmpdir(), 'arve-install-'))
const { env, requests, close } = await registry([archive], dir)
const args = ['init', '--system', 'atlas', '--title', 'Atlas', '--content', 'docs/atlas']
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const tree = (dir) => {
  const result = createHash('sha256')
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    result.update(entry.name)
    if (entry.isFile()) result.update(readFileSync(join(entry.parentPath, entry.name)))
  }
  return result.digest('hex')
}
try {
  for (const workspace of [false, true]) {
    const root = join(dir, workspace ? 'workspace' : 'project')
    const cwd = workspace ? join(root, 'packages/ui') : root
    mkdirSync(cwd, { recursive: true })
    const pkg = {
      name: 'fixture',
      private: true,
      scripts: { build: 'node --version', postinstall: 'exit 23' },
    }
    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({ ...pkg, ...(workspace ? { workspaces: ['packages/*'] } : {}) }),
    )
    if (workspace)
      writeFileSync(join(cwd, 'package.json'), JSON.stringify({ ...pkg, name: '@team/ui', version: '1.0.0' }))
    const bin = join(root, 'node_modules/.bin/arve')
    const spec = workspace ? name + '@latest' : name
    const first = (...flags) => run(cwd, env, 'npx', ['--yes', spec, ...args, ...flags])
    const initial = tree(root)
    const dry = await first('--dry-run')
    assert.equal(tree(root), initial)
    const result = await first('--yes')
    assert(result.out.startsWith(dry.out))
    assert.equal(json(join(cwd, 'package.json')).devDependencies[name], version)
    assert.deepEqual(json(join(cwd, 'package.json')).scripts, pkg.scripts)
    if (workspace) assert(!json(join(root, 'package.json')).devDependencies)
    assert.equal(json(join(root, 'package-lock.json')).packages['node_modules/' + name].version, version)
    assert(!workspace || !readdirSync(cwd).includes('package-lock.json'))
    assert.equal((await run(cwd, env, 'npx', ['arve', '--version'])).out.trim(), version)
    const latest = tree(root)
    const n = requests.length
    const again = await run(cwd, env, bin, [...args, '--yes'])
    assert.match(again.out, /Keine Änderungen/)
    assert.equal(tree(root), latest)
    assert.equal(requests.length, n)
    console.log(workspace ? 'npm workspace' : 'npm project', version, 'dry, npx, exact lock, repeat OK')
    for (const failed of [
      ['init'],
      [...args, '--dry-run', '--yes'],
      [...args, '--wrong'],
      [...args, '--non-interactive'],
    ]) {
      const result = await run(cwd, env, bin, failed, 2)
      assert(result.err.trim())
      assert.equal(result.out, '')
    }
    assert.equal(tree(root), latest)
    assert.equal((await run(cwd, env, bin, ['--version'])).out.trim(), version)
    for (const cmd of [[], ['init'], ['dev'], ['build'], ['studio'], ['studio', 'admin']]) {
      const result = await run(dir, env, bin, [...cmd, '--help'])
      assert(result.out.includes('arve'))
      assert.equal(result.err, '')
    }
    if (!workspace) {
      const dialog = join(dir, 'dialog')
      mkdirSync(dialog)
      writeFileSync(join(dialog, 'package.json'), JSON.stringify({ name: 'dialog', private: true }))
      await run(dialog, env, 'npm', ['install', '--ignore-scripts', '-D', '-E', archive])
      const text = await run(dialog, env, 'python3', [
        join(import.meta.dirname, 'dialog.py'),
        join(dialog, 'node_modules/.bin/arve'),
      ])
      for (const file of ['arve.config.ts', 'docs/atlas/index.md', 'docs/atlas/navigation.yaml'])
        assert.deepEqual(readFileSync(join(dialog, file)), readFileSync(join(cwd, file)))
      console.log('PTY 38 columns · NO_COLOR · exit 130, back, correct and apply', text.out)
    }
  }
  // A bare npx command can resolve the project itself before the CLI is installed.
  // A registry tag works even when the root name and version are identical.
  const same = join(dir, 'same-name')
  mkdirSync(same)
  writeFileSync(join(same, 'package.json'), JSON.stringify({ name, version, private: true }))
  await run(same, env, 'npx', ['--yes', name + '@latest', ...args, '--yes'])
  assert.equal(json(join(same, 'package.json')).devDependencies[name], version)
  assert.equal(json(join(same, 'package-lock.json')).packages['node_modules/' + name].version, version)
  assert.equal((await run(same, env, 'npx', ['arve', '--version'])).out.trim(), version)
  console.log('OK same project name and version · @latest init and local npx')
  const archiveName = name.split('/').at(-1) + '-' + version + '.tgz'
  assert.deepEqual(new Set(requests), new Set(['GET ' + name, 'GET ' + name + '/-/' + archiveName]))
  console.log('OK', requests.length, 'local GET requests')
} finally {
  close()
  rmSync(dir, { recursive: true, force: true })
}
