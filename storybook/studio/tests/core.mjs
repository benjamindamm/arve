import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
import { root } from '../../scripts/paths.mjs'

const options = { cwd: root, stdio: 'inherit', env: { ...process.env, PATH: '/dev/null' } }
execFileSync(process.execPath, ['studio/build.mjs', '--no-editor'], options)
const assets = join(root, 'dist/studio-core/assets')
for (const file of readdirSync(assets).filter((s) => s.endsWith('.js'))) {
  assert(!file.startsWith('Editor-'))
  assert.doesNotMatch(readFileSync(join(assets, file), 'utf8'), /lexical-editor|@lexical\/|LexicalEditor/)
}
execFileSync(
  process.execPath,
  ['--test', 'studio/tests/service.test.mjs', 'studio/tests/http.test.mjs', 'studio/tests/production.mjs'],
  options,
)
