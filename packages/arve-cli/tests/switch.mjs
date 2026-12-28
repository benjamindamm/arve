import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { json, save } from './services.mjs'

// The second artifact is purely a local rehearsal. It can never be confused
// with a publishable candidate. No source tree or bundler needed in the job.
export function nextFixture(file, lab) {
  const out = join(lab, 'versions')
  mkdirSync(out, { recursive: true })
  execFileSync('tar', ['xzf', file, '-C', out])
  const cwd = join(out, 'package')
  const pkg = join(cwd, 'package.json')
  const entry = join(cwd, 'dist/cli.mjs')
  const inventory = join(cwd, 'dist/resources.json')
  const product = json(pkg)
  const resources = json(inventory)
  const { version } = product
  const mock = version.replace(/\d+$/, (n) => String(Number(n) + 1)) + '-local.1'
  const find = 'version: "' + version + '"'
  const text = readFileSync(entry, 'utf8')
  assert.equal(text.split(find).length, 2)
  writeFileSync(entry, text.replace(find, 'version: "' + mock + '"'))
  chmodSync(entry, 0o755)
  resources.files['cli.mjs'] = hash('sha256', readFileSync(entry))
  resources.version = mock
  resources.renderer = hash('sha256', resources.renderer + mock)
  for (const key of ['studio/renderer.json', 'studio-core/renderer.json']) {
    save(join(cwd, 'dist', key), { version: resources.renderer })
    resources.files[key] = hash('sha256', readFileSync(join(cwd, 'dist', key)))
  }
  save(inventory, resources)
  save(pkg, { ...product, private: true, version: mock, scripts: {} })
  const result = JSON.parse(
    execFileSync('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', out], {
      cwd,
      encoding: 'utf8',
    }),
  )
  return { file: join(out, result[0].filename), version: mock }
}
