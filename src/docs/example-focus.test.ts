import {test} from 'node:test'
import assert from 'node:assert/strict'
import {focusDelta, focusInterval} from './example-focus'

test('keep the keyboard target and its ring in view without jumping the whole frame', () => {
  assert.equal(focusDelta(10,415,425),0)
  assert.equal(focusDelta(70,112,425),0)
  assert.equal(focusDelta(420,452,425),37)
  assert.equal(focusDelta(464,496,425),81)
  assert.equal(focusDelta(-30,2,425),-40)
  assert.equal(focusDelta(-45,480,425),0)
  assert.equal(focusDelta(42,500,425),42)
  assert.equal(focusDelta(1,35,0),0)
})

test('prefer the active item if the popup would hide its focus or exceed the current frame', () => {
  const target = {type: 'focus', top: 250, bottom: 298} as const
  const popup = {...target, panelTop: 18, panelBottom: 340}
  assert.deepEqual(focusInterval(popup, 342, 400), {top: 18, bottom: 340})
  assert.deepEqual(focusInterval(popup, 300, 400), {top: 250, bottom: 298})
  assert.deepEqual(focusInterval(popup, 720, 320), {top: 250, bottom: 298})
  assert.deepEqual(focusInterval(target, 720, 400), {top: 250, bottom: 298})
})
