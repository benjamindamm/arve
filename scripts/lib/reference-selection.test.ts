import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolveReferenceSystems} from './reference-selection'

const available = ['bootstrap', 'shadcn']

test('explicit selection covers none, both and a comma list', () => {
  assert.deepEqual(resolveReferenceSystems('none', '1', available), [])
  assert.deepEqual(resolveReferenceSystems('both', '0', available), ['bootstrap', 'shadcn'])
  assert.deepEqual(resolveReferenceSystems('bootstrap', undefined, available), ['bootstrap'])
  assert.deepEqual(resolveReferenceSystems('shadcn, bootstrap, shadcn', undefined, available), ['shadcn', 'bootstrap'])
})

test('unknown systems fail before any database access', () => {
  assert.throws(() => resolveReferenceSystems('werkraum', undefined, available), /nicht im Referenzbestand/)
  assert.throws(() => resolveReferenceSystems(',', undefined, available), /keine Systemkennung/)
})

test('without the new variable the historic switch stays authoritative', () => {
  assert.deepEqual(resolveReferenceSystems(undefined, '1', available), ['shadcn'])
  assert.deepEqual(resolveReferenceSystems('', '0', available), [])
  assert.deepEqual(resolveReferenceSystems('  ', undefined, available), ['shadcn'])
})
