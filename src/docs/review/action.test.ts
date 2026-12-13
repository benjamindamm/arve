import assert from 'node:assert/strict'
import test from 'node:test'
import { parseAction } from './action'
test('accept explicit decisions only for a comparison stamp', () => {
  const stamp = 'a'.repeat(64)
  for (const action of ['approve', 'publish'])
    assert.deepEqual(parseAction({ action, stamp, title: 'untrusted', note: 'ignored' }), {
      action,
      stamp,
      note: '',
    })
  for (const value of [
    null,
    { stamp },
    { stamp, action: 'delete' },
    { action: 'publish', stamp: 'old' },
    ...['', '   ', 42, 'x'.repeat(2001)].map((note) => ({ stamp, action: 'clarify', note })),
  ])
    assert.equal(parseAction(value), undefined)
  assert.equal(parseAction({ stamp, action: 'clarify', note: ' Text ' })?.note, 'Text')
})
