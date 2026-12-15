/** Seed matrix: import, export and idempotence across formats and system selections. */
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {bootstrap, connect, seedSystems} from './bootstrap-handbook'
import {captureHandbookSnapshot} from './lib/handbook-capture'
import {exportSystem} from './lib/export-system'
import {prepareTemplate, importTemplate} from './lib/system-template'
import {shadcnSeed, snapshotSeeds} from './lib/snapshot-seeds'
import {allAuthoringSkills} from '../src/docs/authoring-skills'
import {resolveAuthoringSkill} from '../src/docs/authoring-skill-binding'

const uri = process.env.BOOTSTRAP_TEST_DATABASE_URI ?? process.env.DATABASE_URI
assert(uri, 'BOOTSTRAP_TEST_DATABASE_URI is required')
const snapshot = JSON.parse(await readFile('scripts/content/handbook-snapshot.json', 'utf8'))
const seeds = snapshotSeeds(snapshot)
const shadcn = seeds.find((seed: any) => seed.system.slug === 'shadcn')!
// A small independent fixture keeps the multi-system checks out of the public seed.
const pilot = {
  system: {name: 'Pilot', slug: 'pilot', theme: 'neutral', home: 'pilot-start', guidance: []},
  implementations: [],
  pages: [
    {slug: 'pilot-start', title: 'Start', system: 'pilot', pageType: 'overview', structureRole: 'home', _status: 'published'},
    {slug: 'pilot-components', title: 'Komponenten', system: 'pilot', pageType: 'overview', structureRole: 'chapter', chapterRole: 'component', parent: 'pilot-start', _status: 'published'},
    {slug: 'pilot-button', title: 'Button', system: 'pilot', pageType: 'component', component: 'button', parent: 'pilot-components', structureRole: 'page', catalogue: {category: 'write'}, editorialStatus: 'review', _status: 'published'},
  ],
}
const matrix = {...snapshot, systems: [...snapshot.systems, pilot]}

let schemaCount = 0
async function open(name: string) {
  return connect(uri as string, 'handbook_bootstrap_matrix_' + name + '_' + Date.now() + '_' + process.pid + '_' + schemaCount++, true, {key: 'matrix:' + name + ':' + process.pid + ':' + schemaCount})
}

const count = async (payload: any, collection: string, where: any) => (await payload.find({collection, where, pagination: false, depth: 0, draft: true})).totalDocs

test('reference and independent fixture: import, idempotence, bindings, categories, guidance, empty fields, capture', async () => {
  const payload = await open('both')
  try {
    const first = await bootstrap(payload, matrix, true)
    assert.equal(first.pages.create, shadcn.pages.length + pilot.pages.length)
    const second = await bootstrap(payload, matrix, true)
    assert.equal(second.pages.create, 0)
    assert.equal(second.pages.unchanged, shadcn.pages.length + pilot.pages.length)

    const systems = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).docs
    assert.deepEqual(systems.map((system: any) => system.slug).sort(), ['pilot', 'shadcn'])
    const shadcnSystem = systems.find((system: any) => system.slug === 'shadcn')!
    const pilotSystem = systems.find((system: any) => system.slug === 'pilot')!
    assert.equal(await count(payload, 'pages', {and: [{designSystem: {equals: shadcnSystem.id}}, {_status: {equals: 'published'}}]}), 119)
    assert.equal(await count(payload, 'pages', {and: [{designSystem: {equals: pilotSystem.id}}, {_status: {equals: 'draft'}}]}), 0)
    assert.equal(await count(payload, 'pages', {and: [{designSystem: {equals: pilotSystem.id}}, {_status: {equals: 'published'}}]}), pilot.pages.length)
    assert.deepEqual(shadcnSystem.guidance, shadcn.system.guidance)
    assert.deepEqual(pilotSystem.guidance, pilot.system.guidance)

    const button = (await payload.find({collection: 'pages', where: {slug: {equals: 'shadcn-button'}}, depth: 1, limit: 1})).docs[0] as any
    assert.equal(button.catalogue.category.key, 'write')
    assert.equal(button._status, 'published')
    const pilotButton = (await payload.find({collection: 'pages', where: {slug: {equals: 'pilot-button'}}, depth: 1, limit: 1})).docs[0] as any
    assert.equal(pilotButton.catalogue.category.key, 'write')
    assert.equal(pilotButton._status, 'published')
    assert.equal(pilotButton.editorialStatus, 'review')
    const chapter = (await payload.find({collection: 'pages', where: {slug: {equals: 'shadcn-komponenten'}}, depth: 0, limit: 1})).docs[0] as any
    assert.equal(chapter.chapterRole, 'component')
    const implementation = (await payload.find({collection: 'implementations', pagination: false, depth: 0})).docs[0] as any
    assert.equal(implementation.contract.revision, shadcn.implementations[0].contract.revision)

    const before = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).totalDocs
    await assert.rejects(bootstrap(payload, {...snapshot, catalogueCategories: [{key: 'dup', title: 'A'}, {key: 'dup', title: 'B'}]}, true), /Duplicate catalogue category key/)
    await assert.rejects(bootstrap(payload, {...snapshot, authoringSkills: [{skillId: 'custom.dup', title: 'A', scope: 'global', files: []}, {skillId: 'custom.dup', title: 'B', scope: 'global', files: []}]}, true), /Duplicate authoring skill id/)
    const changedLayout = structuredClone(snapshot)
    changedLayout.systems.find((seed: any) => seed.system.slug === 'shadcn').pages.find((page: any) => page.slug === 'shadcn-button').pathMode = 'chapter'
    await assert.rejects(bootstrap(payload, changedLayout, true), /Existing editorial content differs/)
    const changedCategory = structuredClone(snapshot)
    changedCategory.catalogueCategories[0].title += ' geändert'
    await assert.rejects(bootstrap(payload, changedCategory, true), /Catalogue category differs/)

    assert.equal((await payload.find({collection: 'design-systems', pagination: false, depth: 0})).totalDocs, before)

    const empty = {
      format: 3,
      sourceCommit: 'd'.repeat(40),
      capturedAt: '2026-01-01T00:00:00.000Z',
      catalogueCategories: [],
      authoringSkills: [],
      media: [],
      systems: [{
        system: {name: 'Leeres System', slug: 'empty-system', home: 'empty-start', guidance: []},
        implementations: [],
        pages: [
          {slug: 'empty-start', title: 'Start', system: 'empty-system', pageType: 'overview', structureRole: 'home', _status: 'published', template: {notes: ''}, content: []},
          {slug: 'empty-chapter', title: 'Kapitel', system: 'empty-system', pageType: 'foundation', structureRole: 'chapter', chapterRole: 'foundation', authoringSkillMode: 'override', authoringSkill: 'arve-foundation-handbook', _status: 'published', parent: 'empty-start'},
          {slug: 'empty-page', title: 'Seite', system: 'empty-system', pageType: 'foundation', structureRole: 'page', authoringSkillMode: 'detached', _status: 'published', parent: 'empty-chapter'},
        ],
      }],
    }
    const emptyResult = await bootstrap(payload, empty, true)
    assert.equal(emptyResult.pages.create, 3)
    const emptyPages = (await payload.find({collection: 'pages', where: {designSystem: {equals: (await payload.find({collection: 'design-systems', where: {slug: {equals: 'empty-system'}}, limit: 1, depth: 0})).docs[0].id}}, pagination: false, depth: 0, draft: true})).docs
    const emptyChapter = emptyPages.find((page: any) => page.slug === 'empty-chapter') as any
    const emptyPage = emptyPages.find((page: any) => page.slug === 'empty-page') as any
    assert.equal(emptyChapter.authoringSkillMode, 'override')
    assert.equal(emptyChapter.authoringSkill, 'arve-foundation-handbook')
    assert.equal(emptyPage.authoringSkillMode, 'detached')
    assert.equal(resolveAuthoringSkill({mode: emptyPage.authoringSkillMode, override: emptyPage.authoringSkill, chapterSkill: emptyChapter.authoringSkill, pageType: emptyPage.pageType}).skill, null)
    const exportedEmpty = await exportSystem(payload, 'empty-system', 'latest')
    const exportedPages = exportedEmpty.systems[0].pages
    assert.equal(exportedPages.find((page: any) => page.slug === 'empty-chapter').authoringSkillMode, 'override')
    assert.equal(exportedPages.find((page: any) => page.slug === 'empty-chapter').authoringSkill, 'arve-foundation-handbook')
    assert.equal(exportedPages.find((page: any) => page.slug === 'empty-page').authoringSkillMode, 'detached')
    assert.deepEqual(exportedEmpty.systems[0].system.guidance, [])
    assert.equal(exportedEmpty.catalogueCategories.length, 0)
    for (const entry of emptyPages) {
      for (const value of Object.values(entry.template ?? {})) assert.ok(value === '' || typeof value === 'object')
      assert.deepEqual(entry.content ?? [], [])
    }

    const content = '# Matrix-Checkliste\n\n1. Prüfen.\n'
    const sha = createHash('sha256').update(content).digest('hex')
    const skill = await payload.create({collection: 'authoring-skills', data: {skillId: 'custom.matrix', title: 'Matrix-Checkliste', description: 'Nur für den Test', scope: 'global', status: 'published', files: [{path: 'SKILL.md', content, sha256: sha}]}})
    assert.match(String((await payload.findByID({collection: 'authoring-skills', id: skill.id as number})).revision), /^[a-f0-9]{64}$/)
    await assert.rejects(payload.create({collection: 'authoring-skills', data: {skillId: 'custom.too-large', title: 'Zu gross', scope: 'global', status: 'draft', files: [{path: 'SKILL.md', content: 'x'.repeat(262145)}]}}), /überschreitet/)
    await assert.rejects(payload.create({collection: 'authoring-skills', data: {skillId: 'arve-component-handbook', title: 'Kopie', scope: 'global', status: 'published', files: [{path: 'SKILL.md', content: '# Kopie\n', sha256: createHash('sha256').update('# Kopie\n').digest('hex')}]}}), /unveränderlich/)
    const draftContent = '# Entwurf\n'
    const draftSkill = await payload.create({collection: 'authoring-skills', data: {skillId: 'custom.draft', title: 'Entwurf', scope: 'global', status: 'draft', files: [{path: 'SKILL.md', content: draftContent, sha256: createHash('sha256').update(draftContent).digest('hex')}]}})
    assert.equal((await allAuthoringSkills(payload)).some(skill => skill.id === 'custom.draft'), false, 'drafts never reach MCP')
    await payload.update({collection: 'authoring-skills', id: draftSkill.id, data: {status: 'published'}})
    assert.equal((await allAuthoringSkills(payload)).some(skill => skill.id === 'custom.draft'), true)
    const changedSkill = {...snapshot, authoringSkills: [{skillId: 'custom.draft', title: 'Entwurf', description: '', scope: 'global', status: 'published', files: [{path: 'SKILL.md', content: '# Anders\n', sha256: createHash('sha256').update('# Anders\n').digest('hex')}]}]}
    await assert.rejects(bootstrap(payload, changedSkill, true), /Authoring skill differs/)
    const emptySystemId = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'empty-system'}}, limit: 1, depth: 0})).docs[0].id
    const bindingPage = await payload.create({collection: 'pages', data: {slug: 'skill-binding-page', title: 'Gebundene Seite', designSystem: emptySystemId, pageType: 'guide', authoringSkillMode: 'override', authoringSkill: 'custom.draft', _status: 'draft'}})
    await assert.rejects(payload.delete({collection: 'authoring-skills', id: draftSkill.id}), /gebunden/)
    await payload.delete({collection: 'pages', id: bindingPage.id, overrideAccess: true})
    await payload.delete({collection: 'authoring-skills', id: draftSkill.id})

    const {snapshot: captured, mediaIDs} = await captureHandbookSnapshot(payload, {allowlist: ['shadcn'], sourceCommit: 'e'.repeat(40), capturedAt: '2026-01-02T00:00:00.000Z'})
    assert.equal(captured.format, 3)
    assert.equal(mediaIDs.size, 0)
    assert.equal(captured.systems.length, 1)
    assert.equal(captured.systems[0].contractRevision, shadcn.contractRevision)
    assert.deepEqual(captured.systems[0].system.guidance, shadcn.system.guidance)
    const capturedSkill = captured.authoringSkills.find((entry: any) => entry.skillId === 'custom.matrix') as any
    assert.equal(capturedSkill.files[0].sha256, sha)
    assert.equal(captured.systems[0].pages.every((page: any) => page._status === 'published'), true)

    await payload.delete({collection: 'authoring-skills', id: skill.id})
    const reimported = await bootstrap(payload, captured, true)
    assert.equal(reimported.pages.create, 0)
    const withoutRevision = {...captured, authoringSkills: captured.authoringSkills.map(({revision, ...skill}: any) => skill)}
    const tolerant = await bootstrap(payload, withoutRevision, true)
    assert.equal(tolerant.pages.create, 0, 'seed skills without revision stay idempotent')
    const template = prepareTemplate(captured, 'copy-skills', 'Copy skills')
    await importTemplate(payload, template, true)
    const importedSkill = (await payload.find({collection: 'authoring-skills', where: {skillId: {equals: 'custom.matrix'}}, limit: 1, depth: 0})).docs[0] as any
    assert.match(String(importedSkill.revision), /^[a-f0-9]{64}$/)
    assert.equal(((await payload.find({collection: 'authoring-skills', where: {skillId: {equals: 'custom.matrix'}}, limit: 1, depth: 0})).docs[0] as any).files[0].sha256, sha)
  } finally {
    await payload.destroy()
  }
})

test('draft-only fixture remains unpublished through capture and reimport', async () => {
  const payload = await open('pilot')
  try {
    const drafts = structuredClone(matrix)
    for (const page of drafts.systems.find((seed: any) => seed.system.slug === 'pilot').pages) page._status = 'draft'
    const result = await bootstrap(payload, drafts, true, {systems: ['pilot']})
    assert.equal(result.pages.create, pilot.pages.length)
    const systems = (await payload.find({collection: 'design-systems', pagination: false, depth: 0})).docs
    assert.deepEqual(systems.map((system: any) => system.slug), ['pilot'])
    assert.equal(await count(payload, 'pages', {_status: {equals: 'draft'}}), pilot.pages.length)
    assert.equal(await count(payload, 'pages', {_status: {equals: 'published'}}), 0)
    const {snapshot: captured} = await captureHandbookSnapshot(payload, {allowlist: ['pilot'], sourceCommit: 'f'.repeat(40), capturedAt: '2026-01-03T00:00:00.000Z'})
    assert.equal(captured.systems[0].pages.length, pilot.pages.length)
    assert.equal(captured.systems[0].pages.every((page: any) => page._status === 'draft'), true)
    assert.deepEqual(captured.systems[0].system.guidance, pilot.system.guidance)
    const again = await bootstrap(payload, captured, true)
    assert.equal(again.pages.create, 0)
  } finally {
    await payload.destroy()
  }
})

test('only shadcn imports 119 published pages; format 1 reads through the same seed view', async () => {
  const payload = await open('shadcn')
  try {
    const result = await bootstrap(payload, snapshot, true, {systems: ['shadcn']})
    assert.equal(result.pages.create, 119)
    assert.equal(await count(payload, 'pages', {_status: {equals: 'published'}}), 119)
    assert.equal(await count(payload, 'pages', {_status: {equals: 'draft'}}), 0)
  } finally {
    await payload.destroy()
  }
  const formatOne = {format: 1, sourceCommit: snapshot.sourceCommit, capturedAt: snapshot.capturedAt, contractRevision: shadcn.contractRevision, system: shadcn.system, pages: shadcn.pages, implementations: shadcn.implementations, media: []}
  const normalized = seedSystems(formatOne)
  assert.equal(normalized.length, 1)
  assert.equal(normalized[0].pages.length, 119)
  assert.equal(normalized[0].pages[0].template.notes, '')
  assert.equal(normalized[0].system.guidance.length, shadcn.system.guidance.length)
})
