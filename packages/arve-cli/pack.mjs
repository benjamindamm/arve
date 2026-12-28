import { execFileSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { mkdirSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { sha } from './src/resources.mjs'
import skills from './skills.json' with { type: 'json' }
import manifest from './package.json' with { type: 'json' }

const source = import.meta.dirname
const required = [
  'cli.mjs',
  'cli.md',
  'project.schema.json',
  'release.schema.json',
  'THIRD_PARTY_NOTICES.txt',
  'public/arve-mark.svg',
  'public/handbook/icons/lucide/LICENSE.txt',
  ...['manager', 'handbook'].flatMap((name) =>
    ['index.html', 'iframe.html', 'index.json'].map((f) => name + '/' + f),
  ),
  ...['portal', 'portal-studio', 'studio', 'studio-core'].map((name) => name + '/index.html'),
  ...['studio', 'studio-core'].flatMap((name) => [name + '/preview.html', name + '/renderer.json']),
  ...Object.keys(skills).map((key) => 'skills/' + key),
]
const ui =
  /^(?:portal(?:-studio)?|studio(?:-core)?|handbook|manager)\/(?:assets|sb-manager|sb-addons|sb-common-assets)\/[\w./@-]+\.(?:svg|woff2|js|css)$/
const common = /^(?:handbook|manager)\/(?:favicon(?:-wrapper)?\.svg|nunito-sans-[a-z-]+\.woff2)$/
const icon = /^public\/handbook\/icons\/lucide\/[a-z-]+\.svg$/

// Compare the contents of the actual tarball with the inventory recorded at build time.
export function verifyPack(result, archive, base = source) {
  assert.equal(result.name, manifest.name)
  assert.equal(result.version, manifest.version)
  assert.equal(result.filename, manifest.name.replace(/^@/, '').replace('/', '-') + '-' + manifest.version + '.tgz')
  const index = JSON.parse(readFileSync(join(base, 'dist/resources.json')))
  assert.equal(index.version, manifest.version)
  assert.equal(index.package, manifest.name)
  const expected = new Map(
    ['package.json', 'LICENSE', 'README.md', 'dist/resources.json'].map((path) => [
      path,
      sha(readFileSync(join(base, path))),
    ]),
  )
  for (const key of required) assert(Object.hasOwn(index.files, key), 'Ressource fehlt: ' + key)
  for (const [key, digest] of Object.entries(index.files)) {
    assert(
      required.includes(key) || ui.test(key) || common.test(key) || icon.test(key),
      'Unerwartete Datei: ' + key,
    )
    expected.set('dist/' + key, digest)
  }
  const files = result.files.map((f) => f.path).sort()
  assert.deepEqual(files, [...expected.keys()].sort(), 'Dateiliste weicht vom Inventar ab')
  assert(
    result.files.find((f) => f.path === manifest.bin.arve).mode & 0o111,
    'Der Einstieg ist nicht ausführbar.',
  )
  const names = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trimEnd().split('\n')
  assert.deepEqual(
    names.slice().sort(),
    files.map((f) => 'package/' + f),
  )
  const bytes = execFileSync('tar', ['-xOzf', archive], { maxBuffer: 128 * 1024 * 1024 })
  let offset = 0
  for (const entry of names) {
    const path = entry.slice('package/'.length)
    const size = result.files.find((f) => f.path === path).size
    const data = bytes.subarray(offset, offset + size)
    offset += size
    assert.equal(sha(data), expected.get(path), 'Inhalt stimmt nicht: ' + path)
    if (path === manifest.bin.arve) assert(data.toString().startsWith('#!/usr/bin/env node\n'))
    if (!path.endsWith('.woff2'))
      assert.doesNotMatch(
        data.toString(),
        /\/(?:home|Users)\/[^/\s]+\/(?:work|workspace|projects)\/|\/tmp\/arve-[^ /]*\/|extension-packages\//i,
        path,
      )
  }
  assert.equal(bytes.length, offset)
  return {
    package: result.name,
    version: result.version,
    archive: result.filename,
    sha256: sha(readFileSync(archive)),
    renderer: index.renderer,
    files,
  }
}

export function pack(folder, base = source) {
  mkdirSync(folder, { recursive: true })
  const output = execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', folder], {
    cwd: base,
    encoding: 'utf8',
  })
  const [result] = JSON.parse(output)
  return verifyPack(result, join(folder, result.filename), base)
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  await import('./build.mjs')
  const report = pack(resolve(process.argv[2] ?? '.runtime'))
  console.log(JSON.stringify(report, null, 2))
}
