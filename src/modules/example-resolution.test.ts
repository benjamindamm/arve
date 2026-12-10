import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolveExampleBlocks} from './example-resolution'
import {normalizeExamplesBase} from './static-example-url'
import type {LoadedPackage} from './package-intake'

const referencePackage: LoadedPackage = {
  manifest: {
    arveApi: {moduleApiVersion: 1},
    id: 'acme-examples',
    version: '1.0.0',
    framework: 'react',
    static: {image: 'examples/acme-examples', root: '/usr/share/nginx/html'},
    entries: [{id: 'button-demo', title: 'Button', propsSchemaVersion: 1, propsSchema: {type: 'object'}, renderUrl: 'https://examples.acme.invalid/render'}],
  },
  manifestHash: 'x',
  directory: '/tmp/acme-examples/1.0.0',
} as any

const pages = [{content: [
  {blockType: 'extensionExample', packageId: 'acme-examples', packageVersion: '1.0.0', entryId: 'button-demo'},
  {blockType: 'extensionExample', packageId: 'missing', packageVersion: '1.0.0', entryId: 'x'},
  {blockType: 'externalEmbed', url: 'https://storybook.example/story'},
  {blockType: 'externalEmbed', url: 'https://other.example/story'},
  {blockType: 'guideline', text: 'unchanged'},
]}]

test('static capture resolves example blocks with the same rule as the live adapter', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: ['https://storybook.example'], blocked: [], packages: [referencePackage]})
  const [packageBound, missing, urlEmbed, otherEmbed, other] = resolved.content as any[]
  assert.equal(packageBound.exampleState, 'enabled')
  assert.equal(packageBound.exampleRenderUrl, 'https://examples.acme.invalid/render')
  assert.equal(missing.exampleState, 'unavailable')
  assert.equal(urlEmbed.embedState, 'enabled')
  assert.equal(otherEmbed.embedState, 'unavailable')
  assert.deepEqual(other, {blockType: 'guideline', text: 'unchanged'})
})

test('a blocked origin marks both block types and drops the render url only when unavailable', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: ['https://storybook.example'], blocked: ['https://storybook.example', 'https://examples.acme.invalid'], packages: [referencePackage]})
  const [packageBound, , urlEmbed] = resolved.content as any[]
  assert.equal(packageBound.exampleState, 'blocked')
  assert.equal(urlEmbed.embedState, 'blocked')
})

test('a static base rewrites package URLs below the publication prefix', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [referencePackage], staticBasePath: '/arve'})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, '/arve/examples/acme-examples/1.0.0/render')
})

test('the package version segment is not duplicated in static URLs', () => {
  const versioned: LoadedPackage = {
    ...referencePackage,
    manifest: {...referencePackage.manifest, entries: [{...referencePackage.manifest.entries[0], renderUrl: 'https://examples.acme.invalid/1.0.0/button.html?entry=button'}]},
  }
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [versioned], staticBasePath: '/arve'})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, '/arve/examples/acme-examples/1.0.0/button.html?entry=button')
})

test('static URL rewriting stays independent of live base validation', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [referencePackage], staticExamplesBase: '/examples'})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, '/examples/acme-examples/1.0.0/render')
})

test('the live CMS can use an absolute examples origin', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [referencePackage], staticExamplesBase: 'https://arve.example.com/examples'})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, 'https://arve.example.com/examples/acme-examples/1.0.0/render')
})

test('the live examples base is validated', () => {
  assert.throws(() => normalizeExamplesBase('/examples/'))
  assert.equal(normalizeExamplesBase('http://127.0.0.1:3024/examples/'), 'http://127.0.0.1:3024/examples')
  assert.equal(normalizeExamplesBase('https://arve.example.com/examples/'), 'https://arve.example.com/examples')
  assert.throws(() => normalizeExamplesBase('//evil.example/examples'))
  assert.throws(() => normalizeExamplesBase('http://arve.example.com/examples'))
})

test('packages without a static artifact keep their registered origin', () => {
  const external: LoadedPackage = {...referencePackage, manifest: {...referencePackage.manifest, static: undefined}}
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [external], staticBasePath: '/arve', staticExamplesBase: '/examples'})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, 'https://examples.acme.invalid/render')
})

test('an empty static base keeps publication URLs root-relative', () => {
  const [resolved] = resolveExampleBlocks(pages as any, {allowed: [], blocked: [], packages: [referencePackage], staticBasePath: ''})
  assert.equal((resolved.content as any[])[0].exampleRenderUrl, '/examples/acme-examples/1.0.0/render')
})

test('pages without content pass through', () => {
  const [resolved] = resolveExampleBlocks([{title: 'x'}] as any, {allowed: [], blocked: []})
  assert.equal(resolved.content, undefined)
})