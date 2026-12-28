import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { mkdirSync, mkdtempSync, writeFileSync, rmSync, readFileSync, copyFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { destinations, dispatch, seal, verify, filename, publishArgs } from './release-artifacts.mjs'
import product from '../package.json' with { type: 'json' }

const { version } = product
const commit = 'd'.repeat(40)
const blob = (dir) => join(dir, 'arve-pages.tar.gz')
const real = process.env.ARVE_TEST_PACKAGES
const base = join(import.meta.dirname, '..')
const read = (f) => readFileSync(f, 'utf8')
const digest = (f) => hash('sha256', readFileSync(f))
function stage(t) {
  const dir = mkdtempSync(join(tmpdir(), 'arve-release-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const pkgs = {}
  for (const kind of ['mcp', 'cli']) {
    const file = filename(kind, version)
    const path = (pkgs[kind] = join(dir, file))
    const source = join(base, 'packages/arve-' + kind)
    assert.equal(read(join(source, 'LICENSE')), read(join(base, 'LICENSE')))
    if (real) copyFileSync(resolve(real, file), path)
    else {
      mkdirSync(join(dir, 'package'))
      copyFileSync(join(source, 'package.json'), join(dir, 'package/package.json'))
      execFileSync('tar', ['-czf', path, 'package/package.json'], { cwd: dir })
      rmSync(join(dir, 'package'), { recursive: true })
    }
  }
  writeFileSync(blob(dir), 'website')
  writeFileSync(join(dir, 'arve-release-notes.md'), 'Notes')
  writeFileSync(join(dir, 'COMMIT'), commit + '\n')
  const opts = { version, commit, cliSha: digest(pkgs.cli) }
  opts.digest = seal(dir, opts)
  return { dir, pkgs, opts }
}
const permitted = {
  GITHUB_ACTIONS: 'true',
  GITHUB_EVENT_NAME: 'workflow_dispatch',
  GITHUB_REF: 'refs/heads/main',
  GITHUB_REPOSITORY: 'benjamindamm/arve',
  GITHUB_SHA: commit,
}
const auth = {
  cli: {
    PUBLISH_CLI: 'true',
    ACTIONS_ID_TOKEN_REQUEST_TOKEN: 'test',
    ACTIONS_ID_TOKEN_REQUEST_URL: 'isolated',
  },
  mcp: { PUBLISH_MCP: 'true', NODE_AUTH_TOKEN: 'test' },
}
const never = () => assert.fail('Unexpected side effect')
test('The CLI and MCP ship to distinct registries with independent approvals', async (t) => {
  const { dir, opts } = stage(t)
  assert.equal(filename('cli', version), 'arve-cli-' + version + '.tgz')
  assert.equal(filename('mcp', version), 'benjamindamm-arve-mcp-' + version + '.tgz')
  const plans = verify(dir, opts)
  assert.equal(plans.length, 2)
  for (const plan of plans) {
    const { kind, registry, file, name } = plan
    assert.equal(registry, kind === 'cli' ? 'https://registry.npmjs.org/' : 'https://npm.pkg.github.com/')
    assert.equal(name, kind === 'cli' ? 'arve-cli' : '@benjamindamm/arve-mcp')
    const env = { ...permitted, ...auth[kind] }
    const alternate = kind === 'cli' ? 'mcp' : 'cli'
    await assert.rejects(dispatch(dir, alternate, opts, env, never, never), /Missing publication approval/)
    await assert.rejects(
      dispatch(dir, kind, opts, { ...env, GITHUB_REF: 'refs/heads/experiment' }, never, never),
      /main/,
    )
    await assert.rejects(dispatch(dir, kind, opts, { ...env, GITHUB_SHA: 'a'.repeat(40) }, never, never))
    await assert.rejects(
      dispatch(dir, kind, opts, { ...env, [destinations[kind].approval]: 'false' }, never, never),
      /Missing publication approval/,
    )
    if (kind === 'cli') {
      await assert.rejects(
        dispatch(dir, kind, opts, { ...env, ACTIONS_ID_TOKEN_REQUEST_TOKEN: '' }, never, never),
        /OIDC/,
      )
      await assert.rejects(dispatch(dir, kind, opts, { ...env, NPM_TOKEN: 'test' }, never, never), /trusted/)
    }
    const calls = []
    const execute = (...args) => calls.push(args)
    const check = async (url, options) => {
      assert.equal(new URL(registry).origin, url.origin)
      assert.equal(decodeURIComponent(url.pathname), '/' + name)
      assert.equal(options.headers.Authorization, kind === 'cli' ? undefined : 'Bearer test')
      return { status: 404 }
    }
    await dispatch(dir, kind, opts, env, check, execute)
    assert.deepEqual(calls, [['npm', publishArgs(plan), { cwd: dir, stdio: 'inherit' }]])
    const args = calls[0][1]
    assert.equal(args[0], 'publish')
    assert.equal(args[1], './' + file)
    assert(args.includes('--registry=' + registry) && args.includes('--ignore-scripts'))
    assert.equal(args.includes('--access=public'), kind === 'cli')
    assert.equal(args.includes('--provenance'), kind === 'cli')
    await assert.rejects(
      dispatch(dir, kind, opts, env, async () => Response.json({ name, versions: { [version]: {} } }), never),
      /already exists/,
    )
    await assert.rejects(
      dispatch(dir, kind, opts, env, async () => new Response(null, { status: 403 }), never),
      /lookup failed/,
    )
    await assert.rejects(
      dispatch(dir, kind, opts, env, async () => Response.json({ versions: [] }), never),
      /Invalid registry/,
    )
    assert.equal(read(blob(dir)), 'website')
    if (real) {
      // Always offline. Even a locally configured npm login cannot send the tarball.
      const dry = args
        .filter((a) => a !== '--provenance')
        .concat('--dry-run', '--offline', '--no-provenance', '--json')
      const output = JSON.parse(execFileSync('npm', dry, { cwd: dir, encoding: 'utf8' }))
      const details = output[name] ?? output
      assert.equal(details.name, name)
      assert.equal(details.version, version)
      assert.equal(details.integrity, 'sha512-' + hash('sha512', readFileSync(join(dir, file)), 'base64'))
      console.log('Offline npm dry-run', name, details.version, registry, plan.sha256)
    }
  }
})
test('Commit, version, inventory, tested archive and SHA256SUMS are bound to one run', async (t) => {
  const { dir, pkgs, opts } = stage(t)
  const reject = () => dispatch(dir, 'cli', opts, { ...permitted, ...auth.cli }, never, never)
  assert.throws(() => verify(dir, { ...opts, version: '0.0.1' }), /inventory/)
  assert.throws(() => verify(dir, { ...opts, commit: 'e'.repeat(40) }), /commit/)
  assert.throws(() => verify(dir, { ...opts, digest: '0'.repeat(64) }), /checksum list/)
  assert.throws(() => seal(dir, { ...opts, cliSha: '0'.repeat(64) }), /CLI tested/)
  const original = readFileSync(pkgs.cli)
  const other = readFileSync(pkgs.mcp)
  writeFileSync(pkgs.cli, other)
  writeFileSync(pkgs.mcp, original)
  await assert.rejects(reject(), /Wrong package/)
  writeFileSync(pkgs.cli, original)
  writeFileSync(pkgs.mcp, other)
  writeFileSync(join(dir, 'extra.tgz'), '')
  await assert.rejects(reject(), /inventory/)
  rmSync(join(dir, 'extra.tgz'))
  writeFileSync(blob(dir), 'changed')
  await assert.rejects(reject(), /checksum/)
  writeFileSync(blob(dir), 'website')
  writeFileSync(join(dir, 'SHA256SUMS'), 'changed')
  await assert.rejects(reject(), /checksum/)
  rmSync(pkgs.cli)
  await assert.rejects(reject(), /inventory/)
})
