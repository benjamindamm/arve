import assert from 'node:assert/strict'
import {test} from 'node:test'
import {contentHash} from './publication'

test('structure, catalogue and skill binding changes alter the publication hash', () => {
  const base: any = {title: 'Button', slug: 'shadcn-button', system: 'shadcn', designSystem: 1, pageType: 'component', template: {component: {usage: 'Use it.'}}, catalogue: {category: 2}, content: []}
  const original = contentHash('pages', base)
  for (const change of [{structureRole: 'chapter'}, {chapterRole: 'component'}, {pathMode: 'chapter'}, {authoringSkillMode: 'override', authoringSkill: 'arve-component-handbook'}, {catalogue: {category: 3}}]) {
    assert.notEqual(contentHash('pages', {...base, ...change}), original, JSON.stringify(change))
  }
  assert.equal(contentHash('pages', {...base}), original)
})
