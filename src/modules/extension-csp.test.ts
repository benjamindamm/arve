import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadPackagesFromEnv} from './package-intake'
import {buildExtensionCsp, exampleOriginPolicy, hostFrameDirective, normalizeOrigins} from './extension-csp'

test('the registered package yields an explicit frame-ancestors policy', async () => {
  const packages = await loadPackagesFromEnv()
  const result = buildExtensionCsp(packages, ['https://arve.example.com', 'https://staging.example.com'], ['https://storybook.company.example'])
  const reference = result.examples.find(item => item.origin === 'https://examples.acme.invalid')
  assert(reference)
  const csp = reference.headers['Content-Security-Policy']
  assert.match(csp, /frame-ancestors https:\/\/arve\.example\.com https:\/\/staging\.example\.com/)
  assert(!csp.includes('*'))
  assert.equal(reference.headers['X-Content-Type-Options'], 'nosniff')
  assert.equal(result.host.directive, 'frame-src')
  assert(result.host.origins.includes('https://examples.acme.invalid'))
  assert(result.host.origins.includes('http://127.0.0.1:3022'))
  const storybook = result.examples.find(item => item.origin === 'https://storybook.company.example')
  assert(storybook)
  assert.match(storybook.headers['Content-Security-Policy'], /frame-ancestors https:\/\/arve\.example\.com/)
})

test('origins are normalized, deduplicated and never wildcarded', () => {
  assert.deepEqual(normalizeOrigins(['https://arve.example.com/', 'https://arve.example.com']), ['https://arve.example.com'])
  for (const value of ['*', 'http://arve.example.com', 'https://arve.example.com/path', 'https://user:pass@arve.example.com']) {
    assert.throws(() => normalizeOrigins([value]), /HTTPS|Origin|Zugangsdaten|Pfad|erlaubt/, value)
  }
  assert.deepEqual(normalizeOrigins(['http://localhost:3010']), ['http://localhost:3010'])
})

test('an empty package set keeps the host directive at none and rejects missing ancestors', () => {
  assert.deepEqual(hostFrameDirective([]), {directive: 'frame-src', value: "'none'", origins: []})
  assert.throws(() => exampleOriginPolicy('https://examples.acme.invalid', []), /Mindestens eine/)
})
