// Read the guide that actually ships. Only pass recognised arve commands
// as arguments, never run a Markdown block in a shell.
import assert from 'node:assert/strict'
import { basename, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { manifest, run } from './registry.mjs'
import { clipath, port, save, service, token } from './services.mjs'

const archive = resolve(process.argv[2])
const { name: packageName, version } = manifest(archive)
const built = resolve(process.argv[3])
const lab = mkdtempSync(join(tmpdir(), 'arve-guide-'))
const env = {
  npm_config_offline: 'true',
  npm_config_audit: 'false',
  npm_config_fund: 'false',
  ARVE_RELEASE_FILE: '',
  ARVE_STUDIO_CONFIG: '',
}
async function project(name) {
  const cwd = join(lab, name)
  mkdirSync(cwd)
  const file = basename(archive)
  cpSync(archive, join(cwd, file))
  const cli = (...args) => run(cwd, env, 'npx', ['arve', ...args])
  await run(cwd, env, 'npm', ['init', '-y'])
  await run(cwd, env, 'npm', ['install', '-D', './' + file])
  assert.equal((await cli('--version')).out.trim(), version)
  const guide = readFileSync(join(cwd, 'node_modules', packageName, 'dist/cli.md'), 'utf8')
  assert(guide.includes('npm install -D ./' + file))
  assert(guide.includes('\nnpx ' + packageName + ' init\nnpx arve dev\n'))
  if (process.env.GITHUB_SHA) {
    const releaseGuide = '/blob/' + process.env.GITHUB_SHA + '/docs/releases.md#'
    assert(guide.includes(releaseGuide + encodeURI('paket-lokal-prüfen')))
  }
  const blocks = (language) =>
    [...guide.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)\\n```', 'g'))].map((m) => m[1])
  const lines = blocks('sh').flatMap((text) => text.replace(/\\\n\s+/g, ' ').split('\n'))
  const example = async (line) => {
    assert(/^npx arve (init|build|studio admin (validate|init|check|export)) /.test(line))
    return (await cli(...line.trim().split(/\s+/).slice(2))).out
  }
  return { cwd, blocks, lines, example, cli }
}

try {
  const first = await project('atelier')
  for (const line of first.lines.filter((s) => s.startsWith('npx arve init --system atelier'))) {
    await first.example(line)
    assert.equal(existsSync(join(first.cwd, 'arve.config.ts')), line.endsWith('--yes'))
  }
  const check = JSON.parse(await first.example('npx arve studio admin validate docs/atelier'))
  assert.equal(check.pages, 6)
  const list = join(lab, 'atelier.json')
  save(list, {
    schemaVersion: 1,
    project: 'atelier',
    systems: [
      {
        id: 'atelier',
        handbook: {
          id: 'atelier',
          source: 'baseline',
          stamp: check.stamp,
          dir: 'atelier/docs/atelier',
          url: 'https://manual.arve-ci.dev/bibliotheken/atelier',
        },
      },
    ],
  })
  await first.cli('build', '--release', list)
  assert(existsSync(join(first.cwd, 'dist/arve/index.html')))
  console.log('OK package guide · npm init, tarball, npx arve, empty handbook + baseline')

  const { cwd, blocks, lines, example, cli } = await project('atlas')
  cpSync(built, join(cwd, 'dist/storybook/ui'), { recursive: true })
  const starts = lines.filter((s) => s.startsWith('npx arve init --root .'))
  assert.equal(starts.length, 3)
  for (const line of starts) await example(line)
  const [config] = blocks('ts')
  writeFileSync(join(cwd, 'arve.config.ts'), config)
  const secret = join(lab, 'privat')
  mkdirSync(join(secret, 'arbeit'), { recursive: true, mode: 0o700 })
  assert.equal(JSON.parse(await example('npx arve studio admin validate docs/atlas')).pages, 15)
  await example('npx arve studio admin init docs/atlas ../privat/original')
  const [accounts, settings, git, release] = blocks('json').map((text) =>
    JSON.parse(text.replaceAll('/srv/', lab + '/')),
  )
  for (const account of accounts) account.tokenHash = token() + token()
  save(join(secret, 'konten.json'), accounts)
  settings.port = await port()
  settings.origin = 'http://127.0.0.1:' + settings.port
  const localPort = await port()
  settings.portalOrigin = 'http://127.0.0.1:' + localPort
  save(join(secret, 'studio.json'), settings)
  const params = ['--settings', '../privat/studio.json']
  const studio = service(cwd, clipath(cwd), ['studio', ...params], env)
  try {
    await studio.ready
    const portal = service(cwd, clipath(cwd), ['dev', '--port', String(localPort), ...params], env)
    try {
      await portal.ready
      assert((await fetch(settings.portalOrigin + '/handbuch/')).ok)
    } finally {
      await portal.stop()
    }
  } finally {
    await studio.stop()
  }
  assert.equal(git.prefix, 'docs/atlas')
  const { stamp } = JSON.parse(await example(lines.find((s) => s.startsWith('npx arve studio admin check '))))
  const result = JSON.parse(await example(lines.find((s) => s.startsWith('npx arve studio admin export '))))
  assert.equal(stamp, result.stamp)
  const item = release.systems[0]
  for (const key of ['stamp', 'receipt', 'catalog']) {
    const source = key === 'catalog' ? item.storybook : item.handbook
    assert.equal(source[key], '<' + key + '>')
    source[key] = result[key]
  }
  save(join(secret, 'release.json'), release)
  await example(lines.find((s) => s.startsWith('npx arve build ')))
  const index = JSON.parse(readFileSync(join(cwd, 'dist/arve/bibliotheken/atlas/index.json')))
  assert.equal(Object.keys(index.entries)[0], 'handbuch-start--handbuch')
  assert.equal(Object.keys(index.entries).length, 15)
  assert.equal((await cli('--version')).out.trim(), version)
  console.log(
    'OK package guide · Angular setup, live ref, documented project, Studio, access, export + release file',
  )
} finally {
  rmSync(lab, { recursive: true, force: true })
}
