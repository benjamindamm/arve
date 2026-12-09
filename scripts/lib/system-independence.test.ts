import {test} from 'node:test'
import assert from 'node:assert/strict'
import {findSystemSpecials} from './system-independence'

test('detects system branches, fixed system paths and slug-based section branches', () => {
  const source = [
    "if (system === 'shadcn') return {}",
    "const link = '/systems/shadcn/components/button'",
    "if (section === 'komponenten') return <Catalogue/>",
    "const label = system === designSystem ? 'x' : 'y'",
  ].join('\n')
  const found = findSystemSpecials('example.tsx', source)
  assert.deepEqual(found.map(item => item.kind), ['system-branch', 'systems-path', 'section-slug-branch'])
})

test('ignores ordinary comparisons and test files in the scan contract', () => {
  assert.deepEqual(findSystemSpecials('example.tsx', "if (status === 'published') return true"), [])
})


test('detects slug branches, object literals, slug maps and JSX system text', () => {
  const vocabulary = {systems: new Set(['shadcn']), sections: new Set(['komponenten'])}
  const source = [
    "if (page.slug === 'shadcn') return null",
    "const entry = {system: 'shadcn', section: 'x'}",
    "const map = {'shadcn-button': 1}",
    "return <p>Lokales Beispiel · shadcn</p>",
    "if (entry.system === 'shadcn') return true",
  ].join('\n')
  const found = findSystemSpecials('example.tsx', source, vocabulary)
  assert.deepEqual(found.map(item => item.kind), ['slug-branch', 'object-system', 'slug-map-key', 'jsx-system-text', 'system-branch'])
})
