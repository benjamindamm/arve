import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolveExampleBlocks} from './example-resolution'
import type {LoadedPackage} from './package-intake'

const referencePackage: LoadedPackage = {
  manifest: {
    arveApi: {moduleApiVersion: 1},
    id: 'acme-examples',
    version: '1.0.0',
    framework: 'react',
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

test('pages without content pass through', () => {
  const [resolved] = resolveExampleBlocks([{title: 'x'}] as any, {allowed: [], blocked: []})
  assert.equal(resolved.content, undefined)
})