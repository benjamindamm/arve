import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createRegistry, validateModuleDefinitions} from './registry'
import type {ModuleDefinition} from './definition'
import {arveRegistry} from './native'

const base: ModuleDefinition = {id: 'test.base', version: '1.0.0', moduleApiVersion: 1}
const presentation: ModuleDefinition = {
  id: 'test.presentations',
  version: '1.0.0',
  moduleApiVersion: 1,
  presentations: [
    {id: 'test.overview', version: '1.0.0', label: 'Übersicht', supportedPageTypes: ['overview'], input: 'explicit-page-relations', renderer: 'test-overview'},
    {id: 'test.overview', version: '1.1.0', label: 'Übersicht neu', supportedPageTypes: ['overview'], input: 'explicit-page-relations', renderer: 'test-overview-v2'},
    {id: 'test.patterns', version: '1.0.0', label: 'Patterns', supportedPageTypes: ['pattern'], input: 'catalogue', renderer: 'test-patterns'},
  ],
}
const codes = (modules: ModuleDefinition[]) => validateModuleDefinitions(modules).map(issue => issue.code)

test('presentations resolve by exact id and version', () => {
  const registry = createRegistry([base, presentation])
  assert.equal(registry.presentation('test.overview', '1.0.0')?.renderer, 'test-overview')
  assert.equal(registry.presentation('test.overview', '1.1.0')?.renderer, 'test-overview-v2')
  // No latest fallback when several versions exist.
  assert.equal(registry.presentation('test.overview'), undefined)
  assert.equal(registry.presentation('test.overview', '9.9.9'), undefined)
  assert.deepEqual(registry.presentationsFor('pattern').map(item => item.id), ['test.patterns'])
  assert.equal(registry.presentations().length, 3)
})

test('invalid presentation descriptors are rejected', () => {
  for (const change of [
    (value: any) => { value.id = 'Invalid Id' },
    (value: any) => { value.version = 'latest' },
    (value: any) => { value.label = ' ' },
    (value: any) => { value.supportedPageTypes = ['unknown'] },
    (value: any) => { value.supportedPageTypes = [] },
    (value: any) => { value.input = 'database-code' },
    (value: any) => { value.renderer = 'Renderer!' },
    (value: any) => { value.requiredModules = ['missing.module'] },
  ]) {
    const value: any = structuredClone(presentation)
    change(value.presentations[0])
    assert(codes([base, value]).some(code => code.startsWith('invalid-presentation') || code === 'missing-presentation-dependency'))
  }
  const duplicate: any = structuredClone(presentation)
  duplicate.presentations.push({...duplicate.presentations[0]})
  assert(codes([base, duplicate]).includes('duplicate-presentation'))
})

test('the native registry exposes the pilot presentations', () => {
  assert.equal(arveRegistry.presentation('arve.foundations-overview', '1.0.0')?.renderer, 'foundations-overview')
  assert.deepEqual(arveRegistry.presentationsFor('overview').map(item => item.id).sort(), ['arve.color-page', 'arve.component-catalogue', 'arve.content-layout-card-header', 'arve.content-layout-form-layout', 'arve.content-layout-label-value', 'arve.foundations-overview', 'arve.pattern-catalog'])
  assert.equal(arveRegistry.presentation('arve.pattern-catalog', '1.0.0')?.input, 'catalogue')
})
