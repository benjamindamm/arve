import assert from 'node:assert/strict'
import {test} from 'node:test'
import {snapshotAuthoringSkills} from './export-mcp-data'

test('only published database skills reach the static MCP index', () => {
  const skills = snapshotAuthoringSkills({authoringSkills: [
    {skillId: 'custom.published', title: 'P', scope: 'global', status: 'published', revision: 'a'.repeat(64), files: [{path: 'SKILL.md', content: '# P\n', sha256: 'b'.repeat(64)}]},
    {skillId: 'custom.draft', title: 'D', scope: 'global', status: 'draft', files: [{path: 'SKILL.md', content: '# D\n'}]},
  ]})
  assert.equal(skills.length, 1)
  assert.deepEqual(skills[0], {id: 'custom.published', title: 'P', description: '', source: 'database', scope: 'global', designSystem: null, baseSkillId: null, revision: 'a'.repeat(64), status: 'published', files: [{name: 'SKILL.md', content: '# P\n', sha256: 'b'.repeat(64)}]})
})
