import {test} from 'node:test'
import assert from 'node:assert/strict'
import {pageStructures, identityFields, sectionsFor, structureFor} from './page-structure'
import {pageTemplates, readTemplate} from './page-templates'
import {reviewPageStructure} from './page-structure-validation'

test('canonical structures cover all page types with unique sections and universal notes', () => {
  assert.deepEqual(pageStructures.map(structure => structure.key), ['overview', 'foundation', 'guide', 'layout', 'pattern', 'component'])
  for (const structure of pageStructures) {
    assert.equal(new Set(structure.sections.map(section => section.key)).size, structure.sections.length, structure.key)
    assert(!structure.sections.some(section => section.key === 'notes'), 'notes is universal, not per type')
  }
  assert.deepEqual(pageTemplates.map(template => template.key), pageStructures.map(structure => structure.key))
  assert.deepEqual(identityFields, ['title', 'slug', 'designSystem', 'pageType'])
})

test('component pages use the nine canonical sections in order', () => {
  assert.deepEqual(structureFor('component')!.sections.map(section => section.key), ['usage', 'example', 'anatomy', 'variants', 'states', 'labels', 'keyboard', 'semantics', 'sources'])
  assert.deepEqual(sectionsFor('component').at(-1), {key: 'notes', label: 'Weitere Hinweise', help: 'Freitext für Besonderheiten. Gilt für jedes System; darf leer bleiben.', required: false})
})

test('empty sections are omitted and universal notes render last', () => {
  const type = 'component'
  assert.deepEqual(readTemplate(type, {component: {}, notes: '  '}), [])
  const sections = readTemplate(type, {component: {usage: 'Nur wenn nötig.'}, notes: 'Spezifisch für dieses System.'})
  assert.deepEqual(sections.map(section => section.key), ['usage', 'notes'])
  assert.equal(sections[0].text, 'Nur wenn nötig.')
  assert.equal(sections[1].text, 'Spezifisch für dieses System.')
})


test('structure review is advisory: empty sections are warnings, not errors', () => {
  const empty = reviewPageStructure({pageType: 'component', template: {component: {}}})
  assert.deepEqual(empty.errors, [])
  assert.equal(empty.warnings.length, 10)
  assert(empty.warnings.every(warning => warning.endsWith('(erlaubt).')))
  assert.deepEqual(reviewPageStructure({pageType: 'invented'}).errors, ['Unbekannter Seitentyp.'])
})
