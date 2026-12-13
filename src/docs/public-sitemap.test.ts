import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { DesignSystem, Page } from '../payload-types'
import { systemSitemap, sitemapXML } from './public-sitemap'

const system = { slug: 'demo', name: 'Demo', home: 1 } as DesignSystem
const page = (
  id: number,
  slug: string,
  parent: number | null,
  extra: Partial<Page> = {},
) =>
  ({
    id,
    slug,
    title: slug,
    parent,
    _status: 'published',
    structureRole: id === 1 ? 'home' : 'page',
    ...extra,
  }) as Page
const home = page(1, 'start', null)

test('only published, reachable pages occur under a published system home', () => {
  const pages = [
    home,
    page(2, 'chapter', 1),
    page(3, 'draft', 2, { _status: 'draft' }),
    page(4, 'hidden', 3),
    page(5, 'orphan', null),
    page(6, 'cycle', 6),
  ]
  const roots = systemSitemap(system, pages)
  assert.deepEqual(
    roots[0].children.map((c) => c.title),
    ['chapter'],
  )
  assert.deepEqual(roots[0].children[0].children, [])
  assert.deepEqual(systemSitemap(system, pages.slice(1)), [])
})

test('XML uses canonical paths in tree order, one per URL, including a static base path', () => {
  const nodes = systemSitemap(system, [
    home,
    page(2, 'chapter', 1),
    page(3, 'nested', 2, { pathMode: 'ancestry' }),
    page(4, 'button', 2, { component: 'button', order: 2 }),
  ])
  const xml = sitemapXML(
    [...nodes, ...nodes],
    'https://docs.example.org',
    '/base',
    '/',
  )
  assert.deepEqual(
    [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
    ['', '/chapter', '/chapter/nested', '/components/button'].map(
      (p) => 'https://docs.example.org/base/systems/demo' + p + '/',
    ),
  )
  assert.throws(() => sitemapXML(nodes, 'file:///tmp'))
})
