import assert from 'node:assert/strict'
import {test} from 'node:test'
import {validatePageStructure, reviewPageStructure} from './page-structure-validation'

const component = (template: any = {}, content: any[] = []) => ({pageType: 'component', template, content})

test('empty canonical sections are valid and only advisory', () => {
  const review = validatePageStructure(component())
  assert.deepEqual(review.errors, [])
  assert(review.warnings.length > 0)
  assert.deepEqual(reviewPageStructure(component()).errors, [])
})

test('missing or unknown page types are structure errors', () => {
  assert.match(validatePageStructure({pageType: null}).errors.join(' '), /Seitentyp fehlt/)
  assert.match(validatePageStructure({pageType: 'invented'}).errors.join(' '), /Unbekannter Seitentyp/)
})

test('foreign template groups and unknown sections are rejected', () => {
  assert.match(validatePageStructure(component({layout: {purpose: 'Gehört hier nicht'}})).errors.join(' '), /gehört nicht zum Seitentyp/)
  assert.deepEqual(validatePageStructure(component({layout: {}})).errors, [])
  assert.match(validatePageStructure(component({component: {invented: 'x'}})).errors.join(' '), /Unbekannter Abschnitt/)
  assert.match(validatePageStructure(component({unknownGroup: {x: 'y'}})).errors.join(' '), /Unbekannter Abschnittsbereich/)
})

test('blocks may bind a canonical section, never a foreign one', () => {
  assert.deepEqual(validatePageStructure(component({}, [{blockType: 'text', sectionKey: 'usage'}])).errors, [])
  assert.deepEqual(validatePageStructure(component({}, [{blockType: 'text', sectionKey: 'notes'}])).errors, [])
  assert.match(validatePageStructure(component({}, [{blockType: 'text', sectionKey: 'layout'}])).errors.join(' '), /unbekannten Abschnitt/)
})
