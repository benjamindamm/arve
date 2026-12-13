import {test} from 'node:test'
import assert from 'node:assert/strict'
import {arveRegistry} from './index'
import {blockRenderers} from './renderers'

const slugs = ['colorPalette', 'componentSpecimen', 'contrastComparison', 'extensionExample', 'externalEmbed', 'layoutSpecimen', 'motionCurves', 'motionDuration', 'motionRoles', 'presentationCard', 'spacingExample', 'spacingInset', 'spacingRelations', 'spacingScale', 'typographySpecimen']

test('all specimen blocks come from one native registration', () => {
  assert.deepEqual(arveRegistry.contentBlocks().map(block => block.slug).sort(), slugs)
  assert.deepEqual(Object.keys(blockRenderers).sort(), slugs)
  for (const slug of slugs) assert(arveRegistry.blockOwner(slug), `${slug} needs an owner`)
})

test('semantic text for specimen blocks resolves through the registry', () => {
  const text = arveRegistry.semanticText({blockType: 'colorPalette', title: 'Eigene Palette', colors: [{name: 'Tinte', value: '#123456', token: 'text', usage: 'Lesetext'}], source: null})
  assert.match(text ?? '', /Tinte · #123456 · text · Lesetext/)
  const spacing = arveRegistry.semanticText({blockType: 'spacingScale', title: 'Skala', steps: [{name: 's', valueRem: 0.5}], source: null})
  assert.match(spacing ?? '', /Skala/)
})

test('the demo catalog is contributed by the component module', () => {
  assert.equal(arveRegistry.blockOwner('componentSpecimen'), 'arve.component-specimens')
  assert.equal(arveRegistry.exampleOptions('shadcn').length, 4)
  assert.equal(arveRegistry.exampleOptions('werkraum').length, 0)
  assert.equal(arveRegistry.example('shadcn', 'spartan-button')?.label, 'Button · shadcn')
  assert.equal(arveRegistry.example('shadcn', 'unknown'), undefined)
})

test('ui contracts is registered as an integration-only module', () => {
  const module = arveRegistry.get('arve.ui-contracts')
  assert.equal(module?.id, 'arve.ui-contracts')
  assert.equal(module?.contentBlocks, undefined)
  assert.equal(module?.examples, undefined)
  assert.equal(arveRegistry.contentBlocks().some(block => block.slug.toLowerCase().includes('contract')), false)
})
