// Black-box acceptance tests. No import from the product or its checkout.
import assert from 'node:assert/strict'
import { hash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import {
  appendFileSync,
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { registry, run, manifest } from './registry.mjs'
import { clipath, json, port, save, service, token } from './services.mjs'

const archive = resolve(process.argv[2])
const { name, version } = manifest(archive)
const lab = mkdtempSync(join(tmpdir(), 'arve-accept-'))
const { env, requests, close } = await registry([archive], lab)
const root = join(lab, 'workspace')
const marker = 'NO_LOG_' + token()
const read = (file) => readFileSync(file, 'utf8')
function tree(dir) {
  return Object.fromEntries(
    readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) => {
        const file = join(f.parentPath, f.name)
        return [file.slice(dir.length + 1), hash('sha256', readFileSync(file))]
      }),
  )
}
const bin = clipath(root)
const setup = (id, profile = 'empty') => [
  'init',
  '--system',
  id,
  '--title',
  id.toUpperCase(),
  '--content',
  'docs/' + id,
  '--profile',
  profile,
  '--no-install',
  '--yes',
]
const cli = async (cwd, args, status = 0, opts = {}) => {
  const result = await run(cwd, { ...env, ...opts }, bin, args, status)
  assert(!result.out.includes(marker) && !result.err.includes(marker))
  if (status) assert(result.err.trim() && !result.err.includes('at file:'))
  return result
}
function create(dir, id, dev = false) {
  mkdirSync(dir, { recursive: true })
  save(join(dir, 'package.json'), {
    name: id,
    version: '1.0.0',
    private: true,
    ...(dev ? { devDependencies: { [name]: version } } : {}),
  })
}
const pkg = join(root, 'node_modules', name)
const where = (id) => join(root, 'packages', id)
function writable(yes) {
  for (const path of [pkg, ...readdirSync(pkg, { recursive: true }).map((t) => join(pkg, t))])
    if (statSync(path).isDirectory()) chmodSync(path, yes ? 0o755 : 0o555)
    else chmodSync(path, path.endsWith('cli.mjs') ? 0o555 : 0o444)
}
// Hold the HTML while the source changes. A slow browser must still be able
// to retrieve the referenced scripts after the server replaces the snapshot.
async function delayedRequests(cwd, entry, ref) {
  const requests = []
  for (const url of [entry, ref + 'iframe.html', entry + 'storybook/iframe.html']) {
    const html = await (await fetch(url)).text()
    const script = html.match(/<script src="(\.\/assets\/arve-[^"]+\.js)"/)
    assert(script)
    requests.push(new URL(script[1], url))
  }
  const page = join(cwd, 'docs/tal/guide/start.md')
  const original = read(page)
  const revision = 'Handbuchfenster' + token()
  const stream = await fetch(new URL('__arve_live', entry), { signal: AbortSignal.timeout(15000) })
  const events = stream.body.getReader()
  try {
    const initial = await events.read()
    assert(!initial.done)
    appendFileSync(page, '\n\n' + revision + '\n')
    const updated = await events.read()
    assert(!updated.done)
    assert.notDeepEqual(initial.value, updated.value)
    for (const [i, request] of requests.entries()) {
      const data = await fetch(request)
      assert.equal(data.status, 200)
      assert.equal(data.headers.get('cache-control'), 'no-store')
      const body = await data.text()
      assert(body.startsWith('globalThis.__ARVE__'))
      assert.equal(body.includes(revision), i < 2)
    }
  } finally {
    await events.cancel()
    writeFileSync(page, original)
  }
  console.log('OK delayed portal, handbook and manager requests after Markdown edit')
}

async function concurrent() {
  const initial = tree(pkg)
  writable(false)
  const projects = ['berg', 'tal']
  const instances = []
  try {
    for (const [i, id] of projects.entries()) {
      const cwd = where(id)
      const init = setup(id, i ? 'starter' : 'empty')
      await cli(cwd, init)
      const nav = read(join(cwd, 'docs', id, 'navigation.yaml'))
      for (const role of ['home', 'foundation', 'layout', 'pattern', 'guide', 'component'])
        assert(nav.includes(role + ' → arve.'))
      assert(!existsSync(join(cwd, '.agents')))
      const file = join(cwd, 'arve.config.ts')
      const model = JSON.parse(read(file).replace('export default ', ''))
      model.brandFile = 'brand/identity.json'
      mkdirSync(join(cwd, 'brand'))
      save(join(cwd, model.brandFile), { name: 'Marke ' + id, logo: 'bild.svg' })
      writeFileSync(
        join(cwd, 'brand/bild.svg'),
        '<svg xmlns="http://www.w3.org/2000/svg"><title>' + id + '</title></svg>',
      )
      writeFileSync(file, 'export default ' + JSON.stringify(model))
      const source = join(cwd, 'docs', id)
      const stats = JSON.parse((await cli(cwd, ['studio', 'admin', 'validate', 'docs/' + id])).out)
      assert.equal(stats.pages, i ? 15 : 6)
      assert.equal(stats.overviews.length, i ? 10 : 6)
      assert(stats.overviews.every((p) => p.explicit))
      const release = join(lab, id + '.json')
      const handbook = {
        id,
        dir: source,
        stamp: stats.stamp,
        source: 'baseline',
        url: 'https://guides.arve-ci.org/bibliotheken/' + id,
      }
      const list = { schemaVersion: 1, project: id, systems: [{ id, handbook }] }
      save(release, list)
      const instance = service(cwd, bin, ['dev', '--port', '0'], env)
      instances.push({ instance, id, cwd, release, list })
      const log = await instance.ready
      const entry = log.match(/Arve · (http[^\s]+)/)[1]
      const ref = log.match(new RegExp(id + ' · (http[^\\s]+)'))[1]
      Object.assign(instances.at(-1), { entry, ref })
    }
    await Promise.all(
      instances.map(async ({ id, cwd, entry, ref, release, list }) => {
        const label = 'Marke ' + id
        const html = await (await fetch(entry)).text()
        assert(html.includes(label))
        const logo = html.match(/href="(\.\/assets\/brand-[^"]+\.svg)"/)[1]
        assert((await (await fetch(new URL(logo, entry))).text()).includes('<title>' + id + '</title>'))
        const index = await (await fetch(ref + 'index.json')).json()
        assert(Object.hasOwn(index.entries, 'handbuch-start--handbuch'))
        if (id === 'tal') await delayedRequests(cwd, entry, ref)
        const portalPort = new URL(entry).port
        const busy = await cli(cwd, ['dev', '--port', portalPort], 1)
        assert(busy.err.includes(portalPort))
        assert((await fetch(entry)).ok)
        const runBuild = ['build', '--release', release]
        await cli(join(cwd, 'docs'), runBuild)
        const out = join(cwd, 'dist/arve')
        assert(read(join(out, 'index.html')).includes(label))
        assert.match(read(join(out, 'index.html')), /assets\/arve-[a-f0-9]{20}\.js/)
        assert.deepEqual(json(join(out, 'bibliotheken', id, 'index.json')).entries, index.entries)
        const baseline = tree(out)
        const handbook = list.systems[0].handbook
        for (const url of [
          'http://127.0.0.1:8765',
          'https://docs.local',
          'https://preview.team.org',
          'https://docs.example.org/../preview',
          'https://login:secret@docs.team.org',
        ]) {
          save(release, {
            ...list,
            systems: [{ id, handbook: { ...handbook, url: url + '/bibliotheken/' + id } }],
          })
          await cli(cwd, runBuild, 2)
        }
        save(release, list)
        const page = join(cwd, 'docs', id, 'index.md')
        const original = read(page)
        appendFileSync(page, '\n' + marker + '\n')
        await cli(cwd, runBuild, 2)
        writeFileSync(page, original)
        const config = join(cwd, 'arve.config.ts')
        const content = read(config)
        writeFileSync(config, content.replace('"studio":"off"', '"studio":"files"'))
        await cli(cwd, runBuild, 2)
        writeFileSync(config, content)
        await cli(cwd, ['build'], 0, { ARVE_RELEASE_FILE: release })
        assert.deepEqual(tree(out), baseline)
      }),
    )
    assert.deepEqual(tree(pkg), initial)
    console.log(
      'OK read-only installation · 2 workspaces · brands · empty + starter · baseline + rejection · port ownership',
    )
  } finally {
    for (const { instance, entry, ref } of instances) {
      await instance.stop()
      for (const url of [entry, ref]) if (url) await assert.rejects(fetch(url))
    }
    writable(true)
  }
}

async function interruptions() {
  const fresh = join(lab, 'npm-failure')
  create(fresh, 'old-project')
  const unavailable = await registry([], fresh)
  try {
    const result = await cli(
      fresh,
      setup('stadt').filter((q) => q !== '--no-install'),
      1,
      unavailable.env,
    )
    assert(result.err.includes('npm-Installation fehlgeschlagen'))
    assert(unavailable.requests.length)
    assert(!existsSync(join(fresh, '.arve-init')))
    assert(!json(join(fresh, 'package.json')).devDependencies)
    assert(!existsSync(join(fresh, 'arve.config.ts')))
  } finally {
    unavailable.close()
  }
  const cwd = where('fluss')
  const args = setup('fluss')
  const hook = join(lab, 'process-hook.mjs')
  // Inject interruption into the installed binary from outside. No test
  // switch in production. Competing bytes must survive even a rollback.
  writeFileSync(
    hook,
    `import fs from 'node:fs'
    import {syncBuiltinESMExports} from 'node:module'
    const link=fs.linkSync
    fs.linkSync=(file,target)=>{
      link(file,target)
      if(!target.includes('/docs/fluss/'))return
      if(process.env.SCENARIO==='death')process.kill(process.pid,'SIGKILL')
      if(process.env.SCENARIO==='external')fs.writeFileSync(target,'Extern')
      process.emit('SIGINT')
    }
    syncBuiltinESMExports()`,
  )
  for (const scenario of ['abort', 'external', 'death']) {
    const opts = { ...env, SCENARIO: scenario }
    const proc = spawn(process.execPath, ['--import', hook, bin, ...args], {
      env: { ...process.env, ...opts },
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let err = ''
    proc.stderr.on('data', (c) => (err += c))
    proc.stdout.resume()
    const [code, signal] = await once(proc, 'close')
    const journal = join(root, '.arve-init')
    if (scenario === 'death') assert.equal(signal, 'SIGKILL')
    else assert.equal(code, 130, err)
    if (scenario === 'abort') {
      assert(!existsSync(journal))
      assert(!existsSync(join(cwd, 'docs')))
      continue
    }
    const entries = json(join(journal, 'plan.json')).entries
    assert(entries.every((e) => e.path.startsWith('packages/fluss/')))
    if (scenario === 'external') {
      const changed = entries.find((e) => e.path.includes('/docs/') && existsSync(join(root, e.path)))
      assert.equal(read(join(root, changed.path)), 'Extern')
      assert(err.includes('Manuell abgleichen'))
    }
    const before = tree(cwd)
    const blocked = await cli(cwd, args, 2)
    assert(blocked.err.includes('Unvollständige Einrichtung'))
    assert.deepEqual(tree(cwd), before)
    renameSync(journal, join(lab, scenario + '.journal'))
    renameSync(cwd, join(lab, scenario + '.project'))
    create(cwd, 'fluss', true)
  }
  await cli(cwd, args)
  const file = join(cwd, 'arve.config.ts')
  const good = read(file)
  writeFileSync(file, 'export default { project: process.exit(7), secret:"' + marker + '" }')
  await cli(cwd, ['dev', '--port', '0'], 2)
  writeFileSync(file, good)
  for (const bad of [
    ['invalid'],
    ['studio', 'admin', 'key'],
    ['init', '--' + marker],
    ['dev', '--config', 'absent'],
    ['build'],
    ['dev', '--port', 'x'],
    ['init', '--system', 'ort', '--title', 'Ort', '--content', '../escape', '--yes'],
  ])
    await cli(cwd, bad, 2)
  const address = await port()
  const temp = join(lab, 'runs')
  mkdirSync(temp)
  writeFileSync(
    hook,
    `import fs from 'node:fs'
    import {syncBuiltinESMExports} from 'node:module'
    const write=fs.writeFileSync
    fs.writeFileSync=(file,...args)=>{
      write(file,...args)
      if(file.includes('arve-serve-')&&file.endsWith('/index.html'))process.emit('SIGINT')
    }
    syncBuiltinESMExports()`,
  )
  const { out } = await run(
    cwd,
    { ...env, TMPDIR: temp },
    process.execPath,
    ['--import', hook, bin, 'dev', '--port', String(address)],
    130,
  )
  assert(!out.includes('Mit Strg+C'))
  assert(!readdirSync(temp).some((n) => n.startsWith('arve-serve-')))
  await assert.rejects(fetch('http://127.0.0.1:' + address))
  console.log(
    'OK npm failure · interruption · forced death · concurrent edit · restart · no log leaks · exit 0/1/2/130 · interrupted startup',
  )
}

try {
  for (const id of ['berg', 'tal', 'fluss']) create(where(id), id, true)
  save(join(root, 'package.json'), { name: 'teams', private: true, workspaces: ['packages/*'] })
  await run(root, env, 'npm', ['install', '--ignore-scripts'])
  const n = requests.length
  await concurrent()
  await interruptions()
  assert.equal(requests.length, n)
  console.log(process.version, name, version, 'no additional installation')
} finally {
  close()
  if (existsSync(pkg)) writable(true)
  rmSync(lab, { recursive: true, force: true })
}
