// Publishing needs only these checked-in scripts and the sealed archives.
// It never installs or rebuilds the packages or selects a tarball by glob.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { lstatSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { versionParts } from './release.mjs'

export const destinations = {
  cli: {
    name: 'arve-cli',
    registry: 'https://registry.npmjs.org/',
    executable: 'arve',
    entry: 'dist/cli.mjs',
    approval: 'PUBLISH_CLI',
  },
  mcp: {
    name: '@benjamindamm/arve-mcp',
    registry: 'https://npm.pkg.github.com/',
    executable: 'arve-mcp',
    entry: 'dist/cli.js',
    approval: 'PUBLISH_MCP',
  },
}
const order = Object.keys(destinations)
const sha256 = (bytes) => hash('sha256', bytes)
function read(dir, file) {
  const path = join(dir, file)
  const stat = lstatSync(path)
  assert(stat.isFile() && stat.nlink === 1, 'Expected a single, regular file: ' + file)
  return readFileSync(path)
}
export function filename(kind, version) {
  versionParts(version)
  assert(order.includes(kind), 'Unknown target')
  return destinations[kind].name.replace(/^@/, '').replace('/', '-') + '-' + version + '.tgz'
}
function archive(dir, kind, version) {
  const expected = destinations[kind]
  const file = filename(kind, version)
  const path = join(dir, file)
  const bytes = read(dir, file)
  const pkg = JSON.parse(
    execFileSync('tar', ['-xOzf', path, 'package/package.json'], { maxBuffer: 128 * 1024 }),
  )
  assert.equal(pkg.name, expected.name, 'Wrong package in ' + file)
  assert.equal(pkg.version, version, 'Wrong version in ' + file)
  assert.equal(pkg.license, 'MIT')
  assert.equal(pkg.private, undefined)
  assert.deepEqual(pkg.bin, { [expected.executable]: expected.entry })
  assert.deepEqual(pkg.publishConfig, {
    registry: expected.registry,
    ...(kind === 'cli' ? { access: 'public' } : {}),
  })
  assert.equal(pkg.repository?.url, 'git+https://github.com/benjamindamm/arve.git')
  return { kind, file, version, name: expected.name, registry: expected.registry, sha256: sha256(bytes) }
}
function inventory(dir, version, commit) {
  assert.match(commit, /^[a-f0-9]{40}$/)
  const files = order.map((kind) => filename(kind, version))
  const extras = ['arve-pages.tar.gz', 'arve-release-notes.md', 'COMMIT']
  assert.deepEqual(
    readdirSync(dir)
      .filter((f) => f !== 'SHA256SUMS')
      .sort(),
    [...files, ...extras].sort(),
    'Release inventory differs',
  )
  assert.equal(read(dir, 'COMMIT').toString(), commit + '\n', 'Release commit differs')
  const packages = order.map((kind) => archive(dir, kind, version))
  const entries = [...packages, ...extras.map((file) => ({ file, sha256: sha256(read(dir, file)) }))]
  const sums = entries.map((row) => row.sha256 + '  ' + row.file + '\n').join('')
  return { packages, sums, digest: sha256(sums) }
}

export function seal(dir, { version, commit, cliSha }) {
  assert.match(cliSha, /^[a-f0-9]{64}$/)
  const info = inventory(dir, version, commit)
  assert.equal(info.packages.find((p) => p.kind === 'cli').sha256, cliSha, 'Not the CLI tested by the matrix')
  writeFileSync(join(dir, 'SHA256SUMS'), info.sums, { flag: 'wx' })
  return info.digest
}
export function verify(dir, { version, commit, digest }) {
  assert.match(digest, /^[a-f0-9]{64}$/)
  const info = inventory(dir, version, commit)
  assert.equal(read(dir, 'SHA256SUMS').toString(), info.sums, 'Release file checksum differs')
  assert.equal(info.digest, digest, 'Unverified checksum list')
  return info.packages
}
function approved(kind, env) {
  assert(order.includes(kind), 'Unknown target')
  assert.equal(env[destinations[kind].approval], 'true', 'Missing publication approval for ' + kind)
}
export function publishArgs({ file, kind, registry }) {
  return [
    'publish',
    './' + file,
    '--registry=' + registry,
    '--ignore-scripts',
    ...(kind === 'cli' ? ['--access=public', '--provenance'] : []),
  ]
}

async function isAvailable(plan, env, request) {
  const url = new URL(plan.name.replace('/', '%2f'), plan.registry)
  const headers = { Accept: 'application/json' }
  if (plan.kind === 'mcp') {
    assert(env.NODE_AUTH_TOKEN, 'GitHub Packages token missing')
    headers.Authorization = 'Bearer ' + env.NODE_AUTH_TOKEN
  }
  const response = await request(url, { headers, redirect: 'error', signal: AbortSignal.timeout(15000) })
  if (response.status === 404) return
  assert.equal(response.status, 200, 'Registry lookup failed')
  const meta = await response.json()
  assert(
    meta?.name === plan.name &&
      meta.versions &&
      typeof meta.versions === 'object' &&
      !Array.isArray(meta.versions),
    'Invalid registry response',
  )
  assert(
    !Object.hasOwn(meta.versions, plan.version),
    'Package version already exists: ' + plan.name + '@' + plan.version,
  )
}

// Tests supply spies instead of a network and a publisher. The CLI below
// provides the real functions only in the separately approved manual job.
export async function dispatch(dir, kind, opts, env, request, execute) {
  approved(kind, env)
  assert.equal(env.GITHUB_ACTIONS, 'true')
  assert.equal(env.GITHUB_EVENT_NAME, 'workflow_dispatch')
  assert.equal(env.GITHUB_REPOSITORY, 'benjamindamm/arve')
  assert.equal(env.GITHUB_REF, 'refs/heads/main')
  assert.equal(env.GITHUB_SHA, opts.commit)
  if (kind === 'cli') {
    assert(env.ACTIONS_ID_TOKEN_REQUEST_URL && env.ACTIONS_ID_TOKEN_REQUEST_TOKEN, 'OIDC unavailable')
    assert(!env.NODE_AUTH_TOKEN && !env.NPM_TOKEN, 'Use trusted publishing for the CLI')
  }
  const plan = verify(dir, opts).find((p) => p.kind === kind)
  await isAvailable(plan, env, request)
  assert.equal(sha256(read(dir, plan.file)), plan.sha256, 'Changed archive')
  return execute('npm', publishArgs(plan), { cwd: dir, stdio: 'inherit' })
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [op, root, kind] = process.argv.slice(2)
  const env = process.env
  const dir = resolve(root)
  const opts = {
    version: env.RELEASE_VERSION,
    commit: env.RELEASE_COMMIT,
    digest: env.RELEASE_DIGEST,
    cliSha: env.TESTED_CLI_SHA,
  }
  if (op === 'seal') console.log(seal(dir, opts))
  else if (op === 'verify') console.log(JSON.stringify(verify(dir, opts), null, 2))
  else if (op === 'publish') await dispatch(dir, kind, opts, env, fetch, execFileSync)
  else throw Error('Expected seal, verify or publish')
}
