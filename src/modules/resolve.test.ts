import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {ModuleDefinition} from './definition'
import {createRegistry} from './registry'
import {resolveModules, type ModuleBinding} from './resolve'

const color: ModuleDefinition = {id: 'arve.color-specimens', version: '0.3.0', moduleApiVersion: 1, blocks: ['colorPalette']}
const registry = createRegistry([color])
const binding = (overrides: Partial<ModuleBinding> = {}): ModuleBinding => ({moduleId: 'arve.color-specimens', moduleVersion: '0.3.0', moduleApiVersion: 1, enabled: true, ...overrides})

test('legacy mode enables installed modules without a published configuration', () => {
  assert.deepEqual(resolveModules({registry, configurationPublished: false}), [{moduleId: 'arve.color-specimens', state: 'enabled', reason: 'legacy'}])
})

test('native bindings resolve by module api compatibility, not exact version', () => {
  const upgraded = resolveModules({registry, configurationPublished: true, bindings: [binding({moduleVersion: '0.2.0'})]})[0]
  assert.equal(upgraded.state, 'enabled')
  assert.equal(upgraded.reason, 'api-compatible')
  const mismatch = resolveModules({registry, configurationPublished: true, bindings: [binding({moduleApiVersion: 2})]})[0]
  assert.equal(mismatch.state, 'unavailable')
  assert.equal(mismatch.reason, 'api-version-mismatch')
})

test('disabled, unbound and missing modules resolve distinctly', () => {
  const disabled = resolveModules({registry, configurationPublished: true, bindings: [binding({enabled: false})]})[0]
  assert.equal(disabled.state, 'disabled')
  assert.equal(disabled.reason, 'disabled')
  const unbound = resolveModules({registry, configurationPublished: true, bindings: []})[0]
  assert.equal(unbound.state, 'disabled')
  assert.equal(unbound.reason, 'not-bound')
  const resolutions = resolveModules({registry, configurationPublished: true, bindings: [binding({moduleId: 'arve.unknown'})]})
  assert.deepEqual(resolutions.map(resolution => [resolution.moduleId, resolution.state]), [['arve.color-specimens', 'disabled'], ['arve.unknown', 'unavailable']])
})

test('package modules require the exact pinned version', () => {
  const pkg: ModuleDefinition = {id: 'com.acme.examples', version: '1.4.2', moduleApiVersion: 1, kind: 'package', origin: 'https://examples.acme.com'}
  const packageRegistry = createRegistry([pkg])
  const exact = resolveModules({registry: packageRegistry, configurationPublished: true, bindings: [{moduleId: 'com.acme.examples', moduleVersion: '1.4.2', moduleApiVersion: 1, enabled: true}]})[0]
  assert.equal(exact.state, 'enabled')
  assert.equal(exact.reason, 'pinned-version')
  const other = resolveModules({registry: packageRegistry, configurationPublished: true, bindings: [{moduleId: 'com.acme.examples', moduleVersion: '1.5.0', moduleApiVersion: 1, enabled: true}]})[0]
  assert.equal(other.state, 'unavailable')
  assert.equal(other.reason, 'version-mismatch')
})

test('operational origin blocks override package bindings', () => {
  const pkg: ModuleDefinition = {id: 'com.acme.examples', version: '1.4.2', moduleApiVersion: 1, kind: 'package', origin: 'https://examples.acme.com'}
  const packageRegistry = createRegistry([pkg])
  const blocked = resolveModules({registry: packageRegistry, configurationPublished: true, blockedOrigins: ['https://examples.acme.com'], bindings: [{moduleId: 'com.acme.examples', moduleVersion: '1.4.2', moduleApiVersion: 1, enabled: true}]})[0]
  assert.equal(blocked.state, 'blocked')
  assert.equal(blocked.reason, 'origin-blocked')
})

test('enabled modules become unavailable when a dependency is not enabled', () => {
  const dependent: ModuleDefinition = {id: 'arve.dependent', version: '0.3.0', moduleApiVersion: 1, dependsOn: ['arve.color-specimens']}
  const dependentRegistry = createRegistry([color, dependent])
  const resolutions = resolveModules({registry: dependentRegistry, configurationPublished: true, bindings: [binding({enabled: false}), {moduleId: 'arve.dependent', moduleVersion: '0.3.0', moduleApiVersion: 1, enabled: true}]})
  assert.equal(resolutions.find(resolution => resolution.moduleId === 'arve.dependent')?.state, 'unavailable')
  assert.match(resolutions.find(resolution => resolution.moduleId === 'arve.dependent')?.reason ?? '', /dependency-unavailable:arve\.color-specimens/)
})

test('duplicate bindings are rejected', () => {
  assert.throws(() => resolveModules({registry, configurationPublished: true, bindings: [binding(), binding()]}), /Doppelte Bindung/)
})
