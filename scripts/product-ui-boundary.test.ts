import assert from 'node:assert/strict'
import {test} from 'node:test'
import {allowedSources, findBoundaryViolations} from './check-product-ui-boundary'

const css = [...allowedSources].filter(source => !source.includes('components/ui'))

test('allowed product surfaces may import the UI layer', () => {
  assert.deepEqual(findBoundaryViolations([{path: 'src/docs/copy-value.tsx', content: "import {Button} from '../components/ui/button'"}], css), [])
})

test('content renderers may not import the UI layer', () => {
  const violations = findBoundaryViolations([{path: 'src/docs/page-reworks/demo.tsx', content: "import {Button} from '../../components/ui/button'"}], css)
  assert.equal(violations.length, 1)
  assert.match(violations[0], /Inhaltsschicht/)
})

test('the admin may not load the product CSS', () => {
  const violations = findBoundaryViolations([{path: 'src/app/(payload)/layout.tsx', content: "import '../../app/(docs)/product-ui.css'"}], css)
  assert.equal(violations.length, 1)
  assert.match(violations[0], /Admin darf/)
})

test('only allowlisted files may be scanned by Tailwind', () => {
  const violations = findBoundaryViolations([], [...css, '../../docs/page-reworks/demo.tsx'])
  assert.equal(violations.length, 1)
  assert.match(violations[0], /unerlaubte @source-Angabe/)
})
