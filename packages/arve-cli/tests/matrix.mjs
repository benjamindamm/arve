// Entrypoint for the isolated native build jobs. Only fixtures, a tgz and
// standard user tooling are available. Each case starts with its own lock.
import { hash } from 'node:crypto'
import assert from 'node:assert/strict'
import { join, resolve, relative } from 'node:path'
import { tmpdir } from 'node:os'
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { manifest, registry, run } from './registry.mjs'
import { clipath, json, save } from './services.mjs'
import { angularFixture } from './angular-fixture.mjs'
import { nextFixture } from './switch.mjs'
import { nativeCheck } from './live.mjs'

const archive = resolve(process.argv[2])
const destination = resolve(process.argv[3])
const product = manifest(archive)
const { version, name } = product
const fixtures = join(import.meta.dirname, 'fixtures')
const names = process.argv.slice(4)
assert(names.length)
const lab = mkdtempSync(join(tmpdir(), 'arve-native-'))
const tools = join(lab, 'tools')
const read = (file) => readFileSync(file, 'utf8')
const sha = (file) => hash('sha256', readFileSync(file))
function tracked(cwd) {
  const rows = {}
  for (const key of ['arve.config.ts', '.agents', 'docs']) {
    const path = join(cwd, key)
    if (!existsSync(path)) continue
    if (key === 'arve.config.ts') rows[key] = sha(path)
    else
      for (const entry of readdirSync(path, { recursive: true, withFileTypes: true }))
        if (entry.isFile()) {
          const file = join(entry.parentPath, entry.name)
          rows[relative(cwd, file)] = sha(file)
        }
  }
  return rows
}
const env = {
  CI: '1',
  NX_DAEMON: 'false',
  NX_CLOUD: 'false',
  NX_NO_CLOUD: 'true',
  NX_INTERACTIVE: 'false',
  NX_TUI: 'false',
  NX_SKIP_NX_CACHE: 'true',
  STORYBOOK_DISABLE_TELEMETRY: '1',
  NEXT_TELEMETRY_DISABLED: '1',
  NG_CLI_ANALYTICS: 'false',
  YARN_ENABLE_TELEMETRY: '0',
  npm_config_audit: 'false',
  npm_config_fund: 'false',
  npm_config_update_notifier: 'false',
  PATH: join(tools, 'node_modules/.bin') + ':' + process.env.PATH,
}
const command = async (cwd, args, status = 0, extra = {}) =>
  (await run(cwd, { ...env, ...extra }, args[0], args.slice(1), status)).out.trim()
const npm = (dir, ...args) => command(dir, ['npm', ...args])
const git = (dir, ...args) => command(dir, ['git', '-c', 'core.quotepath=false', ...args])
const angulars = ['angular', 'angular10', 'angularWebpack', 'angularCurrent', 'angularCurrentPlugin']

function checkLock(lock, old, manager) {
  const current = read(lock)
  if (manager === 'npm') {
    const entries = JSON.parse(current).packages
    for (const [key, item] of Object.entries(JSON.parse(old).packages)) {
      const next = entries[key]
      if (!next && item.extraneous === true) {
        console.log('npm pruned unused extraneous entry', key)
        continue
      }
      assert(next, 'No package removal ' + key)
      for (const key of ['version', 'resolved', 'integrity', 'link']) assert.equal(next[key], item[key])
    }
    assert.equal(entries['node_modules/' + name].version, version)
  } else {
    const resolutions = (text) =>
      text
        .split('\n')
        .filter((line) => {
          if (line.includes(name)) return false
          return manager === 'pnpm'
            ? line.includes('resolution:')
            : line.startsWith('  resolution:') && !line.includes('workspace:')
        })
        .sort()
    const after = resolutions(current)
    for (const resolution of resolutions(old)) assert(after.includes(resolution), 'Lost ' + resolution)
  }
}

async function exercise(variant) {
  console.log('\nNative', variant)
  const react = variant === 'react',
    isAngular = angulars.includes(variant)
  const pnpm = variant === 'vue',
    yarn = variant === 'web'
  const untyped = variant === 'svelteUntyped'
  const manager = pnpm ? 'pnpm' : yarn ? 'yarn' : 'npm'
  const target = join(destination, variant)
  const root = join(lab, react ? 'Büro West' : variant)
  const cwd = react || pnpm ? join(root, 'packages/ui') : root
  const lock = join(root, pnpm ? 'pnpm-lock.yaml' : yarn ? 'yarn.lock' : 'package-lock.json')
  const plugin = ['angular10', 'angularCurrentPlugin'].includes(variant)
  const dir = isAngular
    ? join(root, plugin ? 'libs/ui/storybook-static' : 'dist/storybook/ui')
    : join(cwd, 'build')
  const pkg = join(cwd, 'package.json')
  const original = react ? 'Büro West' : untyped ? 'svelte' : variant
  assert(isAngular || readdirSync(fixtures).includes(original))
  assert(!existsSync(target))
  if (isAngular) angularFixture(root, variant)
  else cpSync(join(fixtures, original), root, { recursive: true })
  if (untyped) {
    const story = join(root, 'Freigabe.stories.js')
    writeFileSync(story, read(story).replace("type: 'string', ", ''))
  }
  if (react) {
    save(join(cwd, 'brand.json'), { name: 'Atelier West', logo: 'zeichen.svg' })
    writeFileSync(
      join(cwd, 'zeichen.svg'),
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect fill="teal" width="24" height="24"/></svg>',
    )
    writeFileSync(
      join(cwd, 'arve.config.ts'),
      "export default {schemaVersion:1, project:'west', brandFile:'brand.json', systems:[{id:'katalog',title:'Katalog',storybook:{id:'katalog',dir:'ausgabe'}}]}\n",
    )
  }
  const skill = join(cwd, '.agents/skills/arve-icons-handbook/SKILL.md')
  const upgrade = variant === 'angular' || react
  if (upgrade) {
    mkdirSync(join(skill, '..'), { recursive: true })
    writeFileSync(skill, 'Eigene Anleitung\n')
  }
  const build = async () => {
    if (existsSync(dir)) rmSync(dir, { recursive: true })
    if (isAngular) {
      await npm(root, 'run', 'check:ui')
      await npm(root, 'run', 'build', '--', '--output-style=static')
      assert(existsSync(join(root, 'dist/apps/demo/browser/index.html')))
      await npm(root, 'run', 'build:stories', '--', '--output-style=static')
    } else await command(cwd, [manager, 'run', 'build'])
    const data = json(join(dir, 'index.json'))
    assert(data.entries['aktionen-freigabe--bereit'])
    return data
  }
  const cli = pnpm ? ['pnpm', 'exec', 'arve'] : yarn ? ['yarn', 'arve'] : [clipath(root)]
  const local = (args, status) =>
    command(cwd, [...(manager === 'npm' && existsSync(clipath(cwd)) ? [clipath(cwd)] : cli), ...args], status)
  const store = ['--store-dir', join(lab, 'store')]
  // Storybook writes its own project.json. A real Nx workspace must already
  // exclude build roots from project discovery before its first native build.
  const ignore =
    'node_modules/\n.nx/\n.angular/\n.next/\ndist/\nbuild/\nstorybook-static/\n.yarn/\n.pnp.*\nausgabe/\n'
  writeFileSync(join(root, '.gitignore'), ignore)
  await git(root, 'init', '-q')
  if (pnpm) await command(root, ['pnpm', 'install', '--frozen-lockfile', ...store])
  else if (yarn) await command(root, ['yarn', 'install', '--immutable'])
  else await npm(root, existsSync(lock) ? 'ci' : 'install', '--prefer-offline')
  const before = await build()
  if (react) cpSync(dir, join(cwd, 'ausgabe'), { recursive: true })
  const initial = json(pkg)
  const locked = read(lock)
  const storyVersion = initial.devDependencies.storybook
  const info = isAngular
    ? 'Nx ' + initial.devDependencies.nx + ' Angular ' + initial.dependencies['@angular/core']
    : ''
  console.log(
    manager,
    await command(root, [manager, '--version']),
    info,
    'Storybook',
    storyVersion,
    'native build OK',
  )
  const graph = async () =>
    JSON.parse(await command(root, [join(root, 'node_modules/.bin/nx'), 'show', 'project', 'ui', '--json']))
  const targets = isAngular ? (await graph()).targets : undefined
  await git(root, 'add', '--', '.gitignore', '.')
  const history = join(cwd, 'ungesichert.md')
  writeFileSync(history, 'Vorhandene Änderung\n')
  if (upgrade) appendFileSync(skill, 'Lokaler Entwurf\n')
  const snapshot = await git(root, 'status', '--porcelain')
  const init = [
    'init',
    '--system',
    'atlas',
    '--title',
    'Atlas',
    '--content',
    'docs/atlas',
    '--ref',
    'ui',
    '--storybook-dir',
    relative(cwd, dir),
  ]
  if (upgrade) init.push('--skills', 'yes')
  const setup = [...init, '--yes', '--no-install']
  if (pnpm || yarn) {
    const boot = join(lab, 'bootstrap-' + variant)
    mkdirSync(boot)
    save(join(boot, 'package.json'), { name: 'first', private: true })
    await npm(boot, 'install', '--ignore-scripts', '-D', archive)
    const probe = await run(cwd, env, clipath(boot), [...init, '--yes'], 2)
    assert(probe.err.includes('--no-install'))
    assert.equal(snapshot, await git(root, 'status', '--porcelain'))
    if (pnpm) await command(root, ['pnpm', '--filter', initial.name, 'add', '-D', archive, ...store])
    else await command(root, ['yarn', 'add', '-D', archive])
    await local(setup)
  } else {
    const npmrc = join(lab, variant + '.npmrc')
    const isolated = await registry([archive], lab)
    writeFileSync(npmrc, '@arve:registry=' + isolated.url + '\n')
    try {
      const extra = {
        npm_config_userconfig: npmrc,
        npm_config_cache: join(lab, 'first-' + variant),
        npm_config_fetch_retries: '0',
      }
      const first = ['npx', '--yes', name + '@' + version, ...init]
      await command(cwd, [...first, '--dry-run'], 0, extra)
      assert.equal(snapshot, await git(root, 'status', '--porcelain'))
      await command(cwd, [...first, '--yes'], 0, extra)
      assert(isolated.requests.length > 0 && isolated.requests.every((r) => r.startsWith('GET @arve/cli')))
      assert.equal(json(pkg).devDependencies[name], version)
    } finally {
      isolated.close()
    }
  }
  assert.equal(await local(['--version']), version)
  const after = json(pkg)
  delete after.devDependencies[name]
  assert.deepEqual(after, initial)
  checkLock(lock, locked, manager)
  if (pnpm || yarn) {
    assert(!existsSync(join(root, 'package-lock.json')))
    assert(!existsSync(join(cwd, 'package-lock.json')))
    if (yarn) {
      assert.equal(await command(root, ['yarn', 'config', 'get', 'nodeLinker']), 'pnp')
      assert(existsSync(join(root, '.pnp.cjs')))
      assert(!existsSync(join(root, 'node_modules', name)))
    }
  }
  const diff = (await git(root, 'diff', '--name-only')).split('\n')
  const allowed = [
    relative(root, pkg),
    relative(root, lock),
    relative(root, skill),
    relative(root, join(cwd, 'arve.config.ts')),
  ]
  for (const file of diff) assert(allowed.includes(file), 'Unintended edit: ' + file)
  const keep = tracked(cwd)
  const again = await local(setup)
  assert(again.includes('Keine Änderungen'))
  assert(again.includes(pnpm ? 'pnpm exec arve dev' : yarn ? 'yarn arve dev' : 'npx arve dev'))
  if (upgrade) {
    assert(again.includes('Konflikt'))
    assert.equal(read(skill), 'Eigene Anleitung\nLokaler Entwurf\n')
  }
  assert.deepEqual(tracked(cwd), keep)
  assert.deepEqual(await build(), before)
  if (isAngular) assert.deepEqual((await graph()).targets, targets)
  console.log(
    'OK installed · same manifest, scripts, existing resolutions, targets and index · no second diff',
  )
  const config = () => JSON.parse(read(join(cwd, 'arve.config.ts')).replace('export default ', ''))
  const configured = isAngular ? config() : null
  if (isAngular || pnpm || yarn)
    await nativeCheck({
      root,
      cwd,
      env,
      dir,
      variant,
      cli,
      isAngular,
      local,
      live: ['angular', 'angularWebpack', 'angular10'].includes(variant),
    })
  if (['angular', 'angularWebpack', 'angular10'].includes(variant)) {
    const extended = config()
    assert.equal(extended.systems.pop().id, 'live')
    assert.deepEqual(extended, configured)
    keep['arve.config.ts'] = sha(join(cwd, 'arve.config.ts'))
  }
  assert.deepEqual(tracked(cwd), keep)
  if (upgrade) {
    const next = nextFixture(archive, join(lab, variant + '-update'))
    for (const target of [next, { file: archive, version }]) {
      await npm(cwd, 'install', '--ignore-scripts', '--save-dev', target.file)
      assert.equal(await local(['--version']), target.version)
      assert.equal(JSON.parse(await local(['studio', 'admin', 'validate', 'docs/atlas'])).system, 'atlas')
      await local(setup)
      assert.deepEqual(tracked(cwd), keep)
    }
    await npm(cwd, 'uninstall', '--ignore-scripts', '--save-dev', name)
    assert.deepEqual(json(pkg), initial)
    assert(!existsSync(clipath(root)) && !existsSync(clipath(cwd)))
    assert.deepEqual(tracked(cwd), keep)
    assert.deepEqual(await build(), before)
    console.log('OK upgrade to local fixture, rollback, removal + clean native rebuild')
  }
  assert.equal(read(history), 'Vorhandene Änderung\n')
  cpSync(dir, target, { recursive: true })
  console.log('PASSED', variant, Object.keys(before.entries).length, 'entries')
  rmSync(root, { recursive: true })
}
try {
  mkdirSync(destination, { recursive: true })
  console.log(process.platform, process.arch, process.version, product.name, version, sha(archive))
  if (names.some((x) => ['vue', 'web'].includes(x))) {
    cpSync(join(import.meta.dirname, 'tools'), tools, { recursive: true })
    await npm(tools, 'ci', '--ignore-scripts')
  }
  for (const variant of names) await exercise(variant)
} finally {
  rmSync(lab, { recursive: true, force: true })
}
