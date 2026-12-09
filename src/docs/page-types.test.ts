import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isPageType, pageTypeKeys, pageTypeLabels} from './page-types'
import {pageTemplates} from './page-templates'

test('page types, labels and templates share one definition', () => {
  assert.equal(new Set(pageTypeKeys).size, pageTypeKeys.length)
  for (const key of pageTypeKeys) assert(pageTypeLabels[key], 'missing label for ' + key)
  for (const template of pageTemplates) {
    assert(pageTypeKeys.includes(template.key), 'template outside page types: ' + template.key)
    assert.equal(pageTypeLabels[template.key], template.label)
  }
  assert.deepEqual(pageTemplates.map(template => template.key), ['overview', 'foundation', 'guide', 'layout', 'pattern', 'component'])
  assert.equal(isPageType('component'), true)
  assert.equal(isPageType('unknown'), false)
  assert.equal(isPageType(null), false)
})
