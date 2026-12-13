import type { DesignSystem, Page } from '../payload-types'
import { documentationData } from './documentation-data'
import { canonicalHandbookHref, isLayoutRedirect } from './handbook-paths'
import { pagePath, relationId } from './systems'

export type SitemapNode = {
  title: string
  path: string
  children: SitemapNode[]
}

// Only traverse published descendants of the public home. Never attach orphans to the root.
export function systemSitemap(
  system: DesignSystem,
  pages: Page[],
): SitemapNode[] {
  const visible = pages.filter(
    (p) => p._status === 'published' && !isLayoutRedirect(p),
  )
  const home = visible.find((p) => p.id === relationId(system.home))
  if (!home) return []
  const children = new Map<number, Page[]>()
  for (const page of visible) {
    const parent = relationId(page.parent)
    if (!parent || page === home) continue
    const entries = children.get(parent) ?? []
    entries.push(page)
    children.set(parent, entries)
  }
  function visit(page: Page): SitemapNode[] {
    const path =
      page === home
        ? '/systems/' + encodeURIComponent(system.slug)
        : pagePath(system.slug, page, visible)
    if (canonicalHandbookHref(path) !== path) return []
    const descendants = (children.get(page.id) ?? []).sort(
      (a, b) =>
        (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title, 'de'),
    )
    return [
      {
        title: page === home ? system.name : page.title,
        path,
        children: descendants.flatMap(visit),
      },
    ]
  }
  return visit(home)
}

export async function publicSitemap() {
  const data = await documentationData()
  const roots: SitemapNode[] = []
  for (const system of await data.systems()) {
    roots.push(...systemSitemap(system, await data.pages(system)))
  }
  return roots
}

export function sitemapXML(
  roots: SitemapNode[],
  origin: string,
  basePath = '',
  suffix = '',
) {
  const site = new URL(origin)
  if (
    !['https:', 'http:'].includes(site.protocol) ||
    site.username ||
    site.password
  )
    throw Error('Invalid public origin')
  const paths = new Set<string>()
  function add(node: SitemapNode) {
    paths.add(node.path)
    node.children.forEach(add)
  }
  roots.forEach(add)
  const urls = Array.from(paths, (path) => {
    const url = new URL(basePath + path + suffix, site.origin).href
    return (
      '  <url><loc>' +
      url
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;') +
      '</loc></url>'
    )
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
