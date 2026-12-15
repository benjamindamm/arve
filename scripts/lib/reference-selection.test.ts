import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolveReferenceSystems} from './reference-selection'

const available = ['pilot', 'shadcn']

test('explicit selection covers none, both and a comma list', () => {
  assert.deepEqual(resolveReferenceSystems('none', '1', available), [])
  assert.deepEqual(resolveReferenceSystems('both', '0', available), ['pilot', 'shadcn'])
  assert.deepEqual(resolveReferenceSystems('pilot', undefined, available), ['pilot'])
  assert.deepEqual(resolveReferenceSystems('shadcn, pilot, shadcn', undefined, available), ['shadcn', 'pilot'])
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
