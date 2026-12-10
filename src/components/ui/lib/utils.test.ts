import assert from 'node:assert/strict'
import test from 'node:test'
import { cn } from './utils'

test('cn merged widersprüchliche Utilities', () => {
  assert.equal(cn('px-2', 'px-4'), 'px-4')
})

test('cn ignoriert falsche Werte und verkettet den Rest', () => {
  assert.equal(cn('flex', false, null, undefined, 'gap-2'), 'flex gap-2')
})
