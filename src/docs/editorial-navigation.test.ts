import assert from 'node:assert/strict'
import test from 'node:test'
import {withEditorialNavigation, type NavigationEntry} from './editorial-navigation'

function entry(path: string): NavigationEntry {
  return {path, slug: path, title: path, kind: 'section'}
}

test('draft-only pages attach to their chapter without changing the published tree', () => {
  const chapter = '/systems/example/foundations'
  const published = '/systems/example/foundations/typography'
  const draft = '/redaktion/vorschau/11'
  const tree = [{...entry(chapter), children: [entry(published)]}]
  const result = withEditorialNavigation(tree, [
    {parentPath: chapter, entry: {...entry(draft), draft: true}},
  ])
  assert.deepEqual(result[0].children?.map(item => item.path), [published, draft])
  assert.equal(result[0].children?.[1].draft, true)
  assert.deepEqual(tree[0].children, [entry(published)])
  assert.strictEqual(withEditorialNavigation(tree, []), tree)
})

test('a draft under an unpublished chapter is attached regardless of input order', () => {
  const chapter = '/redaktion/vorschau/12'
  const draft = '/redaktion/vorschau/13'
  const result = withEditorialNavigation([], [
    {parentPath: chapter, entry: {...entry(draft), draft: true}},
    {entry: {...entry(chapter), draft: true}},
  ])
  assert.deepEqual(result[0].children?.map(item => item.path), [draft])
})
