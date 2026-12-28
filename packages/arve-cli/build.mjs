import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { surfaces } from './surfaces.mjs'
import { notices } from './notices.mjs'
import { save, sha } from './src/resources.mjs'
import { projectSchema } from './src/project.mjs'
import { releaseSchema } from './src/release.mjs'
import skills from './skills.json' with { type: 'json' }
import assert from 'node:assert/strict'
import product from './package.json' with { type: 'json' }
import arve from '../../package.json' with { type: 'json' }

assert.equal(product.version, arve.version)
const dir = import.meta.dirname
const repo = resolve(dir, '../..')
const dist = join(dir, 'dist')
const json = (data) => JSON.stringify(data, null, 2) + '\n'
assert.deepEqual(readFileSync(join(repo, 'LICENSE')), readFileSync(join(dir, 'LICENSE')))
rmSync(dist, { recursive: true, force: true })
mkdirSync(dist)
await surfaces(dist)
const entry = join(dir, product.bin.arve)
await build({
  entryPoints: [join(dir, 'src/cli.mjs')],
  outfile: entry,
  platform: 'node',
  format: 'esm',
  target: 'node22.18',
  bundle: true,
  legalComments: 'inline',
  banner: {
    js: "#!/usr/bin/env node\nimport {createRequire as nodeRequire} from 'node:module';const require=nodeRequire(import.meta.url)",
  },
})
chmodSync(entry, 0o755)
save(dist, 'project.schema.json', json(z.toJSONSchema(projectSchema)))
save(dist, 'release.schema.json', json(z.toJSONSchema(releaseSchema)))
// An npm release need not create a GitHub tag. Pin links to the checkout used
// to build the package. A source archive can also be built without Git.
const revision = existsSync(join(repo, '.git'))
  ? execFileSync('git', ['rev-parse', '--verify', 'HEAD'], { cwd: repo, encoding: 'utf8' }).trim()
  : 'main'
const docs = product.homepage.split('/tree/')[0] + '/blob/' + revision + '/docs/'
const guide = readFileSync(join(repo, 'docs/cli.md'), 'utf8')
save(
  dist,
  'cli.md',
  guide.replace(/\]\((?!#)([^)\s]+)\)/g, (_, path) => '](' + new URL(path, docs).href + ')'),
)
save(dist, 'THIRD_PARTY_NOTICES.txt', notices(repo))
save(dist, 'public/arve-mark.svg', readFileSync(join(repo, 'public/arve-mark.svg')))
const icons = 'public/handbook/icons/lucide/'
for (const file of [
  'LICENSE.txt',
  'arrow-right.svg',
  'circle-check.svg',
  'download.svg',
  'info.svg',
  'search.svg',
  'sparkles.svg',
  'triangle-exclamation-point.svg',
]) {
  save(dist, icons + file, readFileSync(join(repo, icons, file)))
}
for (const [file, digest] of Object.entries(skills)) {
  assert.match(file, /^arve-[a-z-]+\/(references\/)?[A-Za-z0-9-]+\.md$/)
  const bytes = readFileSync(join(repo, '.agents/skills', file))
  assert.equal(sha(bytes), digest, 'Skill neu prüfen und Prüfsumme aktualisieren: ' + file)
  save(dist, 'skills/' + file, bytes.toString().replaceAll('](../../../docs/', '](' + docs))
}
const files = {}
for (const item of readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (item.isDirectory()) continue
  assert(item.isFile())
  const path = join(item.parentPath, item.name)
  const key = path.slice(dist.length + 1).replaceAll('\\', '/')
  assert.match(key, /^[a-zA-Z0-9_./@-]+$/)
  files[key] = sha(readFileSync(path))
}
const renderer = JSON.parse(readFileSync(join(dist, 'studio/renderer.json'))).version
save(
  dist,
  'resources.json',
  json({
    format: 1,
    package: product.name,
    version: product.version,
    renderer,
    files: Object.fromEntries(
      Object.keys(files)
        .sort()
        .map((key) => [key, files[key]]),
    ),
  }),
)
