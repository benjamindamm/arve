import test from 'node:test'
import assert from 'node:assert/strict'
import { changesBetween, compareEvidence } from './model'

test('ignore save metadata and keep the visible text and its target separate', () => {
  const before = {
    title: 'A',
    updatedAt: 1,
    publication: { reviewedAt: 1 },
    externalLinks: [{ id: 'link', url: 'a', label: 'Text' }],
  }
  assert.deepEqual(changesBetween(before, { ...before, updatedAt: 2, publication: {} }), [])
  const changes = changesBetween(before, { ...before, externalLinks: [{ ...before.externalLinks[0], url: 'b' }] })
  assert.equal(changes.length, 1)
  assert.equal(changes[0].before, 'a')
  assert.equal(changes[0].right, 'externalLinks')
})
test('one move, one title change, one insert and no cascade of renumbered rows', () => {
  const content = ['a', 'b', 'c'].map((id) => ({ id, blockType: 'presentationCard', title: id }))
  const changes = changesBetween(
    { content },
    { content: [{ ...content[2], title: 'neu' }, content[0], { id: 'd' }, content[1]] },
  )
  assert.deepEqual(
    changes.map((c) => c.kind),
    ['Verschoben', 'Geändert', 'Hinzugefügt'],
  )
  assert.equal(changes[1].right, 'block:c')
  assert.equal(changes[2].left, undefined)
})
test('only mark removed sections on the left and added sections on the right', () => {
  const changes = changesBetween(
    { template: { component: { example: 'alt' } } },
    { template: { component: { example: '' } }, summary: 'neu' },
  )
  assert.equal(changes[0].left, 'section:example')
  assert.equal(changes[0].right, undefined)
  assert.equal(changes[1].right, 'summary')
})
test('keep URL and rich text changes, even with unchanged link labels', () => {
  const block = (url: string) => ({
    id: 'a',
    blockType: 'text',
    body: { root: { children: [{ type: 'link', fields: { url }, children: [{ type: 'text', text: 'Mehr' }] }] } },
  })
  const [change] = changesBetween({ content: [block('/a')] }, { content: [block('/b')] })
  assert.match(change.after, /\/b/)
  assert.equal(change.left, 'block:a')
})
test('missing duplicate media and a changed example URL remain visible', () => {
  assert.deepEqual(compareEvidence(['svg', 'svg', 'url1'], ['url2', 'svg']), ['− svg', '− url1', '+ url2'])
})
