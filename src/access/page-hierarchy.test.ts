import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import {hierarchyIssue} from './page-hierarchy'

const home = {structureRole: 'home', chapterRole: null}
const layoutChapter = {structureRole: 'chapter', chapterRole: 'layout'}
const componentChapter = {structureRole: 'chapter', chapterRole: 'component'}
const subchapter = {structureRole: 'subchapter', chapterRole: 'layout'}
const page = {structureRole: 'page', chapterRole: null}

test('one home per system without a parent', () => {
  assert.equal(hierarchyIssue(home, null), null)
  assert.match(hierarchyIssue(home, page) ?? '', /keine übergeordnete Seite/)
})

test('chapters belong directly to the home page', () => {
  assert.equal(hierarchyIssue(componentChapter, home), null)
  assert.match(hierarchyIssue(componentChapter, componentChapter) ?? '', /direkt unter der Startseite/)
})

test('subchapters exist only below the layout chapter', () => {
  assert.equal(hierarchyIssue(subchapter, layoutChapter), null)
  assert.match(hierarchyIssue(subchapter, componentChapter) ?? '', /nur unter dem Layout-Kapitel/)
})

test('pages belong to a chapter or subchapter, never to a page or the home page', () => {
  assert.equal(hierarchyIssue(page, componentChapter), null)
  assert.equal(hierarchyIssue(page, subchapter), null)
  assert.match(hierarchyIssue(page, page) ?? '', /unter einem Kapitel oder Unterkapitel/)
  assert.match(hierarchyIssue(page, home) ?? '', /unter einem Kapitel oder Unterkapitel/)
  assert.equal(hierarchyIssue(page, null), null)
})

test('unknown roles are rejected', () => {
  assert.match(hierarchyIssue({structureRole: 'invented'}, componentChapter) ?? '', /Unbekannte Strukturrolle/)
})

test('the committed reference seed follows the canonical hierarchy', () => {
  const snapshot = JSON.parse(readFileSync('scripts/content/handbook-snapshot.json', 'utf8'))
  for (const seed of snapshot.systems) {
    const bySlug = new Map(seed.pages.map((page: any) => [page.slug, page]))
    assert.equal(seed.pages.filter((page: any) => (page.structureRole ?? 'page') === 'home').length, 1, seed.system.slug)
    for (const page of seed.pages) {
      const parent = page.parent ? bySlug.get(page.parent) as any : null
      assert.equal(hierarchyIssue(page as any, parent), null, `${seed.system.slug}/${page.slug}`)
    }
  }
})
