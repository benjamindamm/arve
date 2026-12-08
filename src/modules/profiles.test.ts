import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {loadProfiles} from './profile-loader'
import {validateProfile} from './profiles'

const builtin = join(process.cwd(), 'profiles')
const base = {format: 1, id: 'arve.test-profile', version: '1.0.0', chapters: [{key: 'farben', title: 'Farben', pageType: 'foundation', questions: ['Welche Rollen gibt es?']}]}
const changed = (mutate: (value: any) => void) => { const value = structuredClone(base); mutate(value); return value }

test('the standard profile loads and covers all four page types', async () => {
  const profiles = await loadProfiles(builtin)
  assert.equal(profiles.length, 1)
  const profile = profiles[0]
  assert.equal(profile.id, 'arve.standard-handbook')
  assert.equal(profile.version, '1.0.0')
  const types = new Set(profile.chapters.map(chapter => chapter.pageType))
  for (const type of ['foundation', 'layout', 'pattern', 'component']) assert(types.has(type), type)
  assert(profile.chapters.every(chapter => chapter.questions.length >= 1))
})

test('module recommendations are validated against the installed registry', () => {
  const compatible = changed(value => { value.chapters[0].modules = [{moduleId: 'arve.color-specimens', moduleVersion: '0.3.0', moduleApiVersion: 1}] })
  assert.equal(validateProfile(compatible).chapters[0].modules?.length, 1)
  assert.throws(() => validateProfile(changed(value => { value.chapters[0].modules = [{moduleId: 'arve.unknown', moduleVersion: '1.0.0', moduleApiVersion: 1}] })), /nicht installiert/)
  assert.throws(() => validateProfile(changed(value => { value.chapters[0].modules = [{moduleId: 'arve.color-specimens', moduleVersion: '0.3.0', moduleApiVersion: 2}] })), /nicht kompatibel/)
})

test('profiles reject duplicates, invalid page types, versions and unknown fields', () => {
  for (const mutate of [
    (value: any) => { value.chapters.push({...value.chapters[0]}) },
    (value: any) => { value.chapters[0].pageType = 'overview' },
    (value: any) => { value.chapters[0].pageType = 'invented' },
    (value: any) => { value.version = 'latest' },
    (value: any) => { value.id = 'Bad ID' },
    (value: any) => { value.chapters[0].questions = [] },
    (value: any) => { value.owner = 'forbidden' },
    (value: any) => { value.chapters[0].skills = ['Bad Skill'] },
  ]) assert.throws(() => validateProfile(changed(mutate)))
})

test('the loader reads nested profile files and rejects broken or duplicate files', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'arve-profiles-'))
  try {
    const source = await readFile(join(builtin, 'arve.standard-handbook', '1.0.0.json'), 'utf8')
    await writeFile(join(directory, 'standard.json'), source)
    assert.equal((await loadProfiles(directory)).length, 1)
    await writeFile(join(directory, 'duplicate.json'), source)
    await assert.rejects(loadProfiles(directory), /Doppeltes Profil/)
    await rm(join(directory, 'duplicate.json'))
    await writeFile(join(directory, 'broken.json'), '{broken')
    await assert.rejects(loadProfiles(directory), /Ungültiges JSON/)
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})
