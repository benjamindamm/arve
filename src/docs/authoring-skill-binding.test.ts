import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolveAuthoringSkill, resolvePageAuthoringSkill} from './authoring-skill-binding'

test('authoring skills resolve override, chapter, page type and detached', () => {
  assert.deepEqual(resolveAuthoringSkill({mode: 'override', override: 'custom.skill', chapterSkill: 'arve-component-handbook', pageType: 'component'}), {skill: 'custom.skill', source: 'override'})
  assert.deepEqual(resolveAuthoringSkill({mode: 'inherit', chapterSkill: 'custom.chapter', pageType: 'component'}), {skill: 'custom.chapter', source: 'chapter'})
  assert.deepEqual(resolveAuthoringSkill({mode: 'inherit', pageType: 'component'}), {skill: 'arve-component-handbook', source: 'page-type'})
  assert.deepEqual(resolveAuthoringSkill({mode: 'inherit', pageType: 'foundation'}), {skill: null, source: 'none'})
  assert.deepEqual(resolveAuthoringSkill({mode: 'detached', override: 'custom.skill', pageType: 'component'}), {skill: null, source: 'detached'})
})

test('a page resolves its nearest chapter default in the published tree', () => {
  const pages: any[] = [
    {id: 1, structureRole: 'home'},
    {id: 2, parent: 1, authoringSkillMode: 'inherit', authoringSkill: 'custom.chapter'},
    {id: 3, parent: 2, pageType: 'component', authoringSkillMode: 'inherit'},
    {id: 4, parent: 2, pageType: 'component', authoringSkillMode: 'detached'},
    {id: 5, parent: 2, pageType: 'component', authoringSkillMode: 'override', authoringSkill: 'custom.page'},
  ]
  assert.deepEqual(resolvePageAuthoringSkill(pages[2], pages), {skill: 'custom.chapter', source: 'chapter'})
  assert.deepEqual(resolvePageAuthoringSkill(pages[3], pages), {skill: null, source: 'detached'})
  assert.deepEqual(resolvePageAuthoringSkill(pages[4], pages), {skill: 'custom.page', source: 'override'})
})
