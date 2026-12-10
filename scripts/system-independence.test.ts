import assert from 'node:assert/strict'
import {test} from 'node:test'
import {findSystemSpecials} from './lib/system-independence'

const vocabulary = {systems: new Set(['shadcn', 'bootstrap']), sections: new Set(['button', 'components'])}

test('design-system branches remain violations', () => {
  const found = findSystemSpecials('src/docs/example.tsx', 'if (system === "shadcn") return null', vocabulary)
  assert.equal(found.length, 1)
  assert.equal(found[0].kind, 'system-branch')
})

test('product UI imports are not system special cases', () => {
  const found = findSystemSpecials('src/docs/copy-value.tsx', "import {Button} from '../components/ui/button'", vocabulary)
  assert.deepEqual(found, [])
})
