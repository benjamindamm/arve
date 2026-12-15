import { files, inventory, checkInventory, hash } from './inventory.mjs'
import { compareScreens } from './visual.mjs'
// Run only against disposable PostgreSQL containers started by this process.
import { installTestMedia } from './test-media.mjs'
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { createServer } from 'node:net'
import { setTimeout as wait } from 'node:timers/promises'

const docker = (...args) => execFileSync('docker', args, { encoding: 'utf8' }).trim()
const candidate = process.cwd()
const reference = process.env.ARVE_REFERENCE_DIR && resolve(process.env.ARVE_REFERENCE_DIR)
const secret = () => randomBytes(24).toString('hex')
const password = secret()
const report = resolve(process.env.ARVE_TEST_REPORT ?? '.runtime/editorial-report')
mkdirSync(report, { recursive: true })
function versions(root) {
  const read = (name) => readFileSync(resolve(root, name))
  const lock = JSON.parse(read('package-lock.json'))
  const pkg = JSON.parse(read('package.json'))
  const installed = JSON.parse(read('node_modules/payload/package.json')).version
  assert(pkg.dependencies['@payloadcms/ui'])
  for (const [name, version] of Object.entries(pkg.dependencies)) {
    if (name === 'payload' || name.startsWith('@payloadcms/')) {
      assert.equal(version, installed, name)
      assert.equal(lock.packages['node_modules/' + name].version, installed, name)
      assert.equal(JSON.parse(read('node_modules/' + name + '/package.json')).version, installed, name)
    }
  }
  const hash = (name) => createHash('sha256').update(read(name)).digest('hex')
  return {
    installed,
    artifact: createHash('sha256')
      .update(JSON.stringify(['.next/server', '.next/static', 'public'].map((d) => files(resolve(root, d)))))
      .digest('hex'),
    dependencies: Object.fromEntries(
      ['next', 'react', 'react-dom', 'pg', 'drizzle-orm'].map((name) => [
        name,
        lock.packages['node_modules/' + name]?.version,
      ]),
    ),
    lock: hash('package-lock.json'),
    types: hash('src/payload-types.ts'),
    map: hash('src/app/(payload)/admin/importMap.js'),
    build: read('.next/BUILD_ID').toString().trim(),
  }
}
const runs = reference
  ? [
      ['reference', reference],
      ['candidate', candidate],
    ]
  : [['current', candidate]]
const record = {
  commit: process.env.ARVE_TEST_COMMIT ?? process.env.GITHUB_SHA,
  run: process.env.ARVE_RUN_ID ?? secret(),
  runtime: process.version,
  checks: {},
  visual: [],
  referenceCommit: process.env.ARVE_REFERENCE_COMMIT,
  database: 'postgres:16-alpine',
  migration: ['upgradePublishing', '20261213-editorial-evidence'],
  versions: Object.fromEntries(runs.map(([name, path]) => [name, versions(path)])),
  passed: [],
}
const save = () => writeFileSync(report + '/results.json', JSON.stringify(record, null, 2))
save()
const db = docker(
  'run',
  '--rm',
  '-d',
  '--tmpfs',
  '/var/lib/postgresql/data',
  '-e',
  'POSTGRES_PASSWORD=' + password,
  '-p',
  '127.0.0.1::5432',
  'postgres:16-alpine',
)
try {
  const port = docker('port', db, '5432/tcp').split(':').at(-1)
  Object.assign(process.env, {
    PAYLOAD_SECRET: secret(),
    ARVE_FIXTURE_PASSWORD: secret(),
    NEXT_TELEMETRY_DISABLED: '1',
  })
  const run = (dir, ...args) => execFileSync(process.execPath, args, { cwd: dir, stdio: 'inherit' })
  const fixture = (dir, mode) => run(dir, '--import', 'tsx', 'scripts/editorial/fixture.ts', mode)
  const dbexec = (...args) => docker('exec', db, ...args)
  const create = (name) => {
    dbexec('createdb', '-U', 'postgres', name)
    process.env.DATABASE_URI = 'postgres://postgres:' + password + '@127.0.0.1:' + port + '/' + name
  }
  const restore = (name) => {
    create(name)
    dbexec('pg_restore', '--exit-on-error', '-U', 'postgres', '-d', name, '/tmp/reference.dump')
  }
  for (
    let i = 0;
    !dbexec('sh', '-c', 'pg_isready -h 127.0.0.1 -U postgres || true').includes('accepting connections');
    i++
  ) {
    assert(i < 60, 'Postgres startup')
    await wait(500)
  }
  async function serve(dir, check) {
    const cleanup = installTestMedia(dir, process.env.ARVE_BACKUP_MEDIA)
    try {
      for (const [name, digest] of Object.entries(record.media))
        assert.equal(hash(readFileSync(resolve(dir, 'media', name))), digest, name)
      await runServer(dir, check)
    } finally {
      cleanup()
    }
  }
  async function runServer(dir, check) {
    const listener = createServer().listen(0, '127.0.0.1')
    await once(listener, 'listening')
    const port = listener.address().port
    listener.close()
    await once(listener, 'close')
    process.env.ARVE_TEST_PORT = String(port)
    const app = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '-p', String(port)],
      { cwd: dir, stdio: 'ignore' },
    )
    const closed = once(app, 'exit')
    try {
      for (let n = 0; ; n++) {
        assert(app.exitCode === null && n < 100, 'Isolated Next server failed')
        if (
          await fetch('http://127.0.0.1:' + port + '/api/users/me').then(
            (r) => r.ok,
            () => false,
          )
        )
          break
        await wait(400)
      }
      run(candidate, '--input-type=module', '-e', check)
    } finally {
      app.kill()
      await closed
    }
  }
  const fingerprint = () =>
    inventory((sql) =>
      dbexec(
        'psql',
        '-XAt',
        '-v',
        'ON_ERROR_STOP=1',
        '-U',
        'postgres',
        '-d',
        new URL(process.env.DATABASE_URI).pathname.slice(1),
        '-c',
        sql,
      ),
    )
  // The normal publishing job covers the candidate. An upgrade must also prove
  // the previous app's isolated database contracts before testing the pair.
  if (reference) {
    create('arve_stability_contracts')
    for (const name of [
      'page-tree:db',
      'publishing:db',
      'publishing:migration',
      'review-regressions:db',
      'module-configurations:db',
    ]) {
      execFileSync('npm', ['run', 'check:' + name], { cwd: reference, stdio: 'inherit' })
      record.passed.push('reference_' + name)
      save()
    }
  }
  const base = reference || candidate
  create('arve_stability_seed')
  process.env.ARVE_BACKUP_MEDIA = report + '/backup-' + record.run
  fixture(base, 'init')
  record.media = files(process.env.ARVE_BACKUP_MEDIA)
  assert.equal(Object.keys(record.media).length, 2)
  const expected = fingerprint()
  record.inventory = expected
  record.fixture = hash(JSON.stringify([expected, record.media]))
  save()
  dbexec('createdb', '-U', 'postgres', '-T', 'arve_stability_seed', 'arve_stability_loss')
  run(candidate, 'scripts/editorial/check-loss.mjs', db)
  record.passed.push('loss')
  dbexec('pg_dump', '-Fc', '-U', 'postgres', '-f', '/tmp/reference.dump', 'arve_stability_seed')
  for (const [name, dir] of runs) {
    for (const mode of ['new', 'migrated']) {
      assert.deepEqual(versions(dir), record.versions[name], 'Build changed during the compatibility check')
      const key = name + '_' + mode
      console.log('Checking', key)
      const database = 'arve_stability_' + name + mode
      if (mode === 'new') {
        create(database)
        fixture(dir, 'init')
      } else {
        restore(database)
        fixture(dir, 'migrate')
        checkInventory(fingerprint(), expected)
      }
      // Freeze a separate copy of this exact schema and content for HTTP writes.
      dbexec('createdb', '-U', 'postgres', '-T', database, database + 'http')
      process.env.ARVE_TEST_REPORT = report + '/' + key
      record.checks[key] = {
        run: record.run,
        artifact: record.versions[name].artifact,
        fixture: mode === 'migrated' ? record.fixture : null,
      }
      await serve(dir, "import {browserTests} from './scripts/editorial/browser.mjs';await browserTests()")
      record.passed.push(key + '_browser')
      if (mode === 'migrated') {
        await serve(
          dir,
          "import {captureFixture} from './scripts/editorial/output-browser.mjs';await captureFixture()",
        )
        const pages = JSON.parse(readFileSync(resolve(process.env.ARVE_TEST_REPORT, 'output.json'), 'utf8'))
        record.checks[key].output = {
          fixture: record.fixture,
          run: record.run,
          artifact: record.versions[name].artifact,
          pages,
        }
        save()
      }
      if (name === 'candidate') {
        const images = await compareScreens(report + '/reference_' + mode, report + '/' + key)
        record.visual.push(...images.map((image) => ({ ...image, mode })))
        save()
      }
      process.env.DATABASE_URI += 'http'
      await serve(dir, "import {http} from './scripts/editorial/http.mjs';await http()")
      if (mode === 'migrated') {
        restore(database + 'conflict')
        fixture(dir, 'migrate')
        checkInventory(fingerprint(), expected)
        await serve(
          dir,
          "import {checkConflict} from './scripts/editorial/conflict.mjs';await checkConflict()",
        )
        record.passed.push(key + '_conflict')
      }
      assert.deepEqual(versions(dir), record.versions[name])
      record.passed.push(key, key + '_http')
      save()
    }
  }
  restore('arve_stability_recovery')
  checkInventory(fingerprint(), expected)
  fixture(base, 'verify')
  await serve(
    base,
    "import {login,pair} from './scripts/editorial/http.mjs';const api=await login('admin');const {compare}=await pair(api,'alpha');if(!(await api.get(compare)).ok())throw Error('recovery');await api.dispose()",
  )
  assert.deepEqual(versions(base), record.versions[reference ? 'reference' : 'current'])
  record.recovered = record.fixture
  record.passed.push('recovery')
  save()
  assert(
    record.visual.every((v) => v.accepted),
    'Visual changes require review',
  )
  console.log('PASS', record.passed.join(', '))
} finally {
  docker('rm', '-f', db)
}
