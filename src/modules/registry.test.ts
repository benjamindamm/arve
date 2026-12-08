import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {ModuleDefinition} from './definition'
import {createRegistry, validateModuleDefinitions} from './registry'

const color: ModuleDefinition = {id: 'arve.color-specimens', version: '0.3.0', moduleApiVersion: 1, blocks: ['colorPalette', 'contrastComparison']}
const type: ModuleDefinition = {id: 'arve.typography-specimens', version: '0.3.0', moduleApiVersion: 1, blocks: ['typographySpecimen']}

test('valid registry resolves ids and block owners', () => {
  const registry = createRegistry([color, type])
  assert.equal(registry.get('arve.color-specimens'), color)
  assert.equal(registry.blockOwner('contrastComparison'), 'arve.color-specimens')
  assert.equal(registry.ownsBlock('typographySpecimen'), true)
  assert.equal(registry.ownsBlock('unknown'), false)
})

test('duplicate module id is rejected', () => {
  const issues = validateModuleDefinitions([color, {...type, id: 'arve.color-specimens'}])
  assert.deepEqual(issues.map(issue => issue.code), ['duplicate-id'])
})

test('duplicate block slug names both owners', () => {
  const issues = validateModuleDefinitions([color, {...type, blocks: ['colorPalette']}])
  assert.deepEqual(issues.map(issue => issue.code), ['duplicate-block'])
  assert.match(issues[0].message, /arve\.color-specimens/)
  assert.match(issues[0].message, /arve\.typography-specimens/)
})

test('invalid ids, versions and unsupported api versions are rejected', () => {
  const issues = validateModuleDefinitions([{...color, moduleApiVersion: 2}, {...type, id: 'Bad ID', version: 'latest'}])
  assert.deepEqual(issues.map(issue => issue.code).sort(), ['invalid-id', 'invalid-version', 'unsupported-api-version'])
})

test('missing dependency, self dependency and cycles are detected', () => {
  assert.deepEqual(validateModuleDefinitions([{...color, dependsOn: ['arve.contracts']}]).map(issue => issue.code), ['missing-dependency'])
  assert.deepEqual(validateModuleDefinitions([{...color, dependsOn: ['arve.color-specimens']}]).map(issue => issue.code), ['self-dependency'])
  const a: ModuleDefinition = {id: 'arve.a', version: '0.3.0', moduleApiVersion: 1, dependsOn: ['arve.b']}
  const b: ModuleDefinition = {id: 'arve.b', version: '0.3.0', moduleApiVersion: 1, dependsOn: ['arve.a']}
  const cycle = validateModuleDefinitions([a, b])
  assert.deepEqual(cycle.map(issue => issue.code), ['dependency-cycle'])
  assert.match(cycle[0].message, /arve\.a → arve\.b → arve\.a/)
})

test('createRegistry throws with the collected issues', () => {
  assert.throws(() => createRegistry([color, color]), /Doppelte Modul-ID/)
})

test('contributed blocks must be declared in the ownership list', () => {
  const definition: ModuleDefinition = {
    ...color,
    blocks: ['colorPalette'],
    contentBlocks: [{slug: 'contrastComparison', definition: {slug: 'contrastComparison', fields: []}, semantic: () => ''}],
  }
  assert.deepEqual(validateModuleDefinitions([definition]).map(issue => issue.code), ['undeclared-block'])
})

test('registry exposes contributed blocks, ownership and semantic text', () => {
  const definition: ModuleDefinition = {
    ...color,
    contentBlocks: [
      {slug: 'colorPalette', definition: {slug: 'colorPalette', fields: []}, semantic: () => 'Palette'},
      {slug: 'contrastComparison', definition: {slug: 'contrastComparison', fields: []}, semantic: () => 'Kontrast'},
    ],
  }
  const contributed = createRegistry([definition])
  assert.deepEqual(contributed.contentBlocks().map(block => block.slug), ['colorPalette', 'contrastComparison'])
  assert.equal(contributed.blockContribution('colorPalette')?.slug, 'colorPalette')
  assert.equal(contributed.semanticText({blockType: 'contrastComparison'}), 'Kontrast')
  assert.equal(contributed.semanticText({blockType: 'text'}), undefined)
})

test('example entries are validated and resolved per system', () => {
  const withExamples: ModuleDefinition = {...color, examples: [{system: 'shadcn', value: 'spartan-button', label: 'Button · shadcn'}, {system: 'werkraum', value: 'wk-button', label: 'WK Button'}]}
  const registryWithExamples = createRegistry([withExamples])
  assert.equal(registryWithExamples.exampleOptions('shadcn').length, 1)
  assert.equal(registryWithExamples.example('werkraum', 'wk-button')?.label, 'WK Button')
  assert.equal(registryWithExamples.example('shadcn', 'missing'), undefined)
  for (const mutate of [
    (examples: any[]) => { examples.push({system: 'shadcn', value: 'spartan-button', label: 'Doppelt'}) },
    (examples: any[]) => { examples.push({system: 'Bad System', value: 'x', label: 'Ungültig'}) },
    (examples: any[]) => { examples.push({system: 'shadcn', value: 'Bad Value', label: 'Ungültig'}) },
    (examples: any[]) => { examples.push({system: 'shadcn', value: '', label: 'Leer'}) },
  ]) {
    const examples: any[] = [{system: 'shadcn', value: 'spartan-button', label: 'Button · shadcn'}]
    mutate(examples)
    const issues = validateModuleDefinitions([{...color, examples}])
    assert(issues.some(issue => issue.code === 'duplicate-example' || issue.code === 'invalid-example'), JSON.stringify(issues))
  }
})
