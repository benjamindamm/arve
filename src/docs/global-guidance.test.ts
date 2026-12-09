import assert from 'node:assert/strict'
import {test} from 'node:test'
import {checkGuidanceIds, globalGuidance, guidanceChapters, guidanceEntries, guidanceSections} from './global-guidance'
import {validatePageStructure} from './page-structure-validation'

test('global guidance uses canonical page data, global scope and real chapters', () => {
  assert.equal(globalGuidance.length, 14)
  assert.equal(new Set(globalGuidance.map(entry => entry.slug)).size, globalGuidance.length)
  const chapters = new Set(guidanceChapters.map(chapter => chapter.key))
  for (const entry of globalGuidance) {
    assert.equal(entry.pageScope, 'global')
    assert.ok(chapters.has(entry.chapter), entry.slug)
    assert.equal(entry.authoringSkillMode, 'detached')
    assert.deepEqual(validatePageStructure(entry).errors, [], entry.slug)
    assert.ok(guidanceSections(entry).length > 0, entry.slug)
    const text = JSON.stringify(entry.template)
    assert(!text.includes('/systems/'), entry.slug + ' must not link a system')
    assert(!/[a-f0-9]{40}/.test(text), entry.slug + ' must not pin a system revision')
  }
  for (const chapter of guidanceChapters) assert.ok(guidanceEntries(chapter.key).length > 0, chapter.key)
  for (const slug of ['technische-anbindung', 'release-stand']) assert(!JSON.stringify(globalGuidance.find(entry => entry.slug === slug)?.template).includes('shadcn'), slug + ' must stay system-independent')
})

test('guidance selection rejects unknown and duplicate ids', () => {
  assert.deepEqual(checkGuidanceIds(['arve.barrierefreiheit']), ['arve.barrierefreiheit'])
  assert.deepEqual(checkGuidanceIds(undefined), [])
  assert.throws(() => checkGuidanceIds(['arve.unknown']), /Unbekannte Arbeitshilfe/)
  assert.throws(() => checkGuidanceIds(['arve.barrierefreiheit', 'arve.barrierefreiheit']), /doppelt/)
})
