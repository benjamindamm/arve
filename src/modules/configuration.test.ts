import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validateModuleBindings, type ModuleBindingInput} from './configuration'

const binding = (overrides: Partial<ModuleBindingInput> = {}): ModuleBindingInput => ({moduleId: 'arve.color-specimens', moduleVersion: '0.3.0', moduleApiVersion: 1, enabled: true, ...overrides})
const unavailable: ModuleBindingInput = {moduleId: 'arve.unknown', moduleVersion: '1.0.0', moduleApiVersion: 1, enabled: true}

test('enabling an installed compatible module passes', () => {
  assert.doesNotThrow(() => validateModuleBindings([binding()]))
})

test('enabling an unknown module is rejected', () => {
  assert.throws(() => validateModuleBindings([binding({moduleId: 'arve.unknown'})]), /nicht installiert/)
})

test('an incompatible module api is rejected', () => {
  assert.throws(() => validateModuleBindings([binding({moduleApiVersion: 2})]), /Modul-API/)
})

test('unchanged unavailable bindings do not block other edits', () => {
  assert.doesNotThrow(() => validateModuleBindings([unavailable], [unavailable]))
})

test('disabling a missing module is allowed', () => {
  assert.doesNotThrow(() => validateModuleBindings([{...unavailable, enabled: false}]))
})

test('duplicate module bindings are rejected', () => {
  assert.throws(() => validateModuleBindings([binding(), binding()]), /mehrfach/)
})
