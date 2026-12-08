import {test} from 'node:test'
import assert from 'node:assert/strict'
import {diffBlocks} from './enforcement'

const palette = (overrides: Record<string, unknown> = {}) => ({blockType: 'colorPalette', title: 'Tinte', colors: [{name: 'Tinte', value: '#123456'}], source: 'Lokal', ...overrides})

test('unchanged and removed blocks are not reported as new or changed', () => {
  const existing = {...palette(), id: 'row-1', blockId: 'portable-1'}
  const result = diffBlocks([existing], [{...existing}])
  assert.equal(result.added.length, 0)
  assert.equal(result.changed.length, 0)
  assert.equal(result.unchanged.length, 1)
  const removed = diffBlocks([existing], [])
  assert.equal(removed.removed.length, 1)
})

test('edited block content is reported as changed', () => {
  const existing = {...palette(), id: 'row-1', blockId: 'portable-1'}
  const result = diffBlocks([existing], [{...existing, title: 'Korrigiert'}])
  assert.equal(result.changed.length, 1)
  assert.equal(result.added.length, 0)
})

test('new blocks without row id are reported as added, portable ids are ignored', () => {
  const result = diffBlocks([], [{...palette(), blockId: 'portable-new'}])
  assert.equal(result.added.length, 1)
  assert.equal(result.unchanged.length, 0)
})

test('legacy blocks without row id match by block type and content hash', () => {
  const legacy = palette()
  const result = diffBlocks([legacy], [{...palette(), blockId: 'portable-assigned'}])
  assert.equal(result.added.length, 0)
  assert.equal(result.changed.length, 0)
  assert.equal(result.unchanged.length, 1)
})

test('duplicate legacy matches are consumed once', () => {
  const legacy = palette()
  const result = diffBlocks([legacy], [{...palette()}, {...palette()}])
  assert.equal(result.unchanged.length, 1)
  assert.equal(result.added.length, 1)
})
