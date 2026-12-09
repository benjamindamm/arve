import {test} from 'node:test'
import assert from 'node:assert/strict'
import {pagePath} from './systems'

const pages: any[] = [
  {id: 1, slug: 'shadcn-uebersicht', structureRole: 'home'},
  {id: 2, slug: 'shadcn-layout', structureRole: 'chapter', parent: 1},
  {id: 3, slug: 'shadcn-page-layouts', structureRole: 'subchapter', parent: 2},
  {id: 4, slug: 'shadcn-main-sidebar', structureRole: 'page', parent: 3, pathMode: 'ancestry'},
  {id: 5, slug: 'shadcn-farben', structureRole: 'page', parent: 2, pathMode: 'flat'},
  {id: 6, slug: 'shadcn-detail', structureRole: 'page', parent: 2, pathMode: 'chapter'},
  {id: 7, slug: 'shadcn-button', structureRole: 'page', component: 'button', parent: 2},
]

test('pathMode controls URLs without system special cases and excludes the home root', () => {
  assert.equal(pagePath('shadcn', pages[3], pages), '/systems/shadcn/layout/page-layouts/main-sidebar')
  assert.equal(pagePath('shadcn', pages[4], pages), '/systems/shadcn/farben')
  assert.equal(pagePath('shadcn', pages[5], pages), '/systems/shadcn/layout/detail')
  assert.equal(pagePath('shadcn', pages[6], pages), '/systems/shadcn/components/button')
})

test('pages without pathMode keep the historic layout/datenvisualisierung ancestry', () => {
  const legacy = {...pages[3], pathMode: undefined}
  assert.equal(pagePath('shadcn', legacy, pages), '/systems/shadcn/layout/page-layouts/main-sidebar')
  const flat = {...pages[4], pathMode: undefined, parent: 1}
  assert.equal(pagePath('shadcn', flat, pages), '/systems/shadcn/farben')
})
