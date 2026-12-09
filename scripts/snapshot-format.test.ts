import assert from 'node:assert/strict'
import {test} from 'node:test'
import {normalizeSnapshot} from '../src/docs/snapshot-format'
import {pageStructures} from '../src/docs/page-structure'

const page = (overrides: Record<string, unknown> = {}) => ({slug: 'shadcn-button', title: 'Button', pageType: 'component', system: 'shadcn', ...overrides})
const system = {name: 'shadcn', slug: 'shadcn', home: 'shadcn-button'}
const formatOne = {format: 1, system, pages: [page()], implementations: [], media: [], contractRevision: 'a'.repeat(64), sourceCommit: 'b'.repeat(40), capturedAt: '2026-01-01T00:00:00.000Z'}
const formatTwo = {format: 2, systems: [{system: {name: 'Bootstrap', slug: 'bootstrap', home: 'bootstrap-button'}, pages: [page({slug: 'bootstrap-button', system: 'bootstrap'})], implementations: []}], media: [], moduleConfiguration: {published: false, revision: null, modules: []}, sourceCommit: 'b'.repeat(40), capturedAt: '2026-01-01T00:00:00.000Z'}

test('format 1 becomes format 3 with canonical empty values', () => {
  const normalized = normalizeSnapshot(formatOne)
  assert.equal(normalized.format, 3)
  assert.equal(normalized.systems.length, 1)
  assert.deepEqual(normalized.catalogueCategories, [])
  assert.deepEqual(normalized.authoringSkills, [])
  assert.deepEqual(normalized.systems[0].system.guidance, [])
  const [first] = normalized.systems[0].pages
  assert.equal(first._status, 'published')
  assert.equal(first.structureRole, 'page')
  assert.equal(first.pathMode, 'flat')
  assert.equal(first.authoringSkillMode, 'inherit')
  assert.equal(first.authoringSkill, null)
  assert.equal(first.chapterRole, null)
  assert.deepEqual(first.catalogue, {})
  assert.equal(first.template.notes, '')
  const component = pageStructures.find(structure => structure.key === 'component')!
  for (const section of component.sections) assert.equal(first.template.component[section.key], '')
  for (const structure of pageStructures.filter(structure => structure.key !== 'component')) assert.deepEqual(first.template[structure.key], {})
})

test('format 2 becomes format 3 and keeps every system and its module state', () => {
  const normalized = normalizeSnapshot(formatTwo)
  assert.equal(normalized.format, 3)
  assert.deepEqual(normalized.systems.map((seed: any) => seed.system.slug), ['bootstrap'])
  assert.equal(normalized.systems[0].pages[0].system, 'bootstrap')
  assert.deepEqual(normalized.systems[0].system.guidance, [])
})

test('format 3 keeps drafts, catalogue fields, skills and guidance references', () => {
  const input = {
    format: 3,
    catalogueCategories: [{key: 'write', title: 'Eingeben', order: 1}],
    authoringSkills: [{skillId: 'custom.check', title: 'Check', scope: 'global', files: []}],
    systems: [{
      system: {...system, guidance: [{id: 'wissen/test'}]},
      pages: [page({_status: 'draft', structureRole: 'chapter', chapterRole: 'component', pathMode: 'chapter', authoringSkillMode: 'override', authoringSkill: 'custom.check', catalogue: {category: 'write'}, template: {component: {usage: 'Nur dieser Abschnitt'}}})],
      implementations: [],
    }],
    media: [],
  }
  const normalized = normalizeSnapshot(input)
  assert.equal(normalized.format, 3)
  assert.deepEqual(normalized.catalogueCategories, input.catalogueCategories)
  assert.deepEqual(normalized.authoringSkills, input.authoringSkills)
  assert.deepEqual(normalized.systems[0].system.guidance, [{id: 'wissen/test'}])
  const [first] = normalized.systems[0].pages
  assert.equal(first._status, 'draft')
  assert.equal(first.structureRole, 'chapter')
  assert.equal(first.chapterRole, 'component')
  assert.equal(first.pathMode, 'chapter')
  assert.equal(first.authoringSkillMode, 'override')
  assert.equal(first.authoringSkill, 'custom.check')
  assert.deepEqual(first.catalogue, {category: 'write'})
  assert.equal(first.template.component.usage, 'Nur dieser Abschnitt')
  for (const section of pageStructures.find(structure => structure.key === 'component')!.sections.filter(section => section.key !== 'usage')) assert.equal(first.template.component[section.key], '')
})

test('normalization is idempotent and never mutates its input', () => {
  const input = structuredClone(formatOne)
  const before = structuredClone(input)
  const once = normalizeSnapshot(input)
  const twice = normalizeSnapshot(once)
  assert.deepEqual(input, before)
  assert.deepEqual(twice, once)
})

test('unknown formats and empty system lists are rejected', () => {
  assert.throws(() => normalizeSnapshot({format: 4, systems: []}), /Unsupported snapshot format/)
  assert.throws(() => normalizeSnapshot({format: 3, systems: []}), /at least one system/)
  assert.throws(() => normalizeSnapshot({format: 3, systems: [{pages: []}]}), /requires a slug/)
})
