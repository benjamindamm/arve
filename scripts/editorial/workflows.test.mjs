import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const workflow = (name) => readFileSync('.github/workflows/' + name + '.yml', 'utf8')
test('direct and transitive upgrades, runtime-only changes and the weekly run share a mandatory gate', () => {
  const checks = workflow('publishing'),
    release = workflow('release'),
    container = workflow('container')
  for (const file of [checks, release, container]) {
    assert.match(file, /uses: \.\/\.github\/workflows\/editorial-upgrade.yml/)
    assert.doesNotMatch(file, /same-payload|paths-ignore:|\n\s+paths:/)
  }
  assert.match(release, /publish:\s+needs: \[verify, editorial\]/)
  assert.match(container, /build:\s+needs: editorial/)
  assert.match(container, /examples:\s+needs: editorial/)
  assert.match(container, /publish:\s+needs: build/)
  assert.match(container, /ARVE_VERIFIED_BUILD=.*needs.editorial.outputs.checksum/)
  assert.match(readFileSync('Dockerfile', 'utf8'), /sha256sum --check - &&/)
  const gate = workflow('editorial-upgrade')
  for (const marker of [
    'schedule:',
    'ARVE_EDITORIAL_REFERENCE',
    'git merge-base --is-ancestor',
    'npm ci',
    'npm run check:editorial:compat',
    'scripts/editorial/gate.mjs',
    '::error::',
    'GITHUB_STEP_SUMMARY',
  ])
    assert(gate.includes(marker), marker)
  assert.doesNotMatch(gate, /continue-on-error|same-payload|git diff --name-only/)
})
