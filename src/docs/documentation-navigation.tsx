'use client'

import {EditorialBadge} from './editorial-page'
import Link from 'next/link'
import { HandbookNavigation } from './handbook-navigation'
import type {Editorial} from './editorial'
import {withEditorialNavigation, type NavigationEntry as Entry} from './editorial-navigation'
import {useEditorialNavigation} from './editorial-navigation-context'
import { ScrollArea } from './scroll-area'

function containsCurrent(entry: Entry, current?: string): boolean {
  return entry.path === current || !!entry.children?.some(child => containsCurrent(child, current))
}

function Branch({ entries, current }: { entries: Entry[]; current?: string }) {
  return (
    <ul className="docs-tree">
      {entries.map((entry) => (
        <li key={entry.path}>
          {entry.children?.length ? <details open={containsCurrent(entry, current)} key={current}>
            <summary>{entry.editorial&&<EditorialBadge compact editorial={entry.editorial}/>}{entry.title}{entry.draft && <small className="docs-draft-label">Entwurf</small>}</summary>
            <Link href={entry.path} aria-current={entry.path === current ? 'page' : undefined}>{entry.title} · Übersicht{entry.draft && <small className="docs-draft-label">Entwurf</small>}</Link>
            <Branch entries={entry.children} current={current} />
          </details> : <Link href={entry.path} aria-current={entry.path === current ? 'page' : undefined}>{entry.editorial&&<EditorialBadge compact editorial={entry.editorial}/>}{entry.title}{entry.draft && <small className="docs-draft-label">Entwurf</small>}</Link>}
        </li>
      ))}
    </ul>
  )
}

function findWithParent(entries: Entry[], current?: string, parent?: Entry): {entry: Entry; parent?: Entry} | undefined {
  for (const entry of entries) {
    if (entry.path === current) return {entry, parent}
    const found = findWithParent(entry.children ?? [], current, entry)
    if (found) return found
  }
  return undefined
}

function quickEntries(tree: Entry[], current?: string): Entry[] {
  const found = findWithParent(tree, current)
  if (!found) return tree
  if (found.entry.children?.length) return found.entry.children
  if (found.parent?.children?.length) return found.parent.children
  return tree
}

export function DocumentationNavigation({ system, publishedTree, current, guidance }: { system: string; publishedTree: Entry[]; current?: string; guidance: {id: string; title: string; path: string}[] }) {
  const tree = withEditorialNavigation(publishedTree, useEditorialNavigation().entries)
  const home = '/systems/' + encodeURIComponent(system)
  const links = <><Link href={home} aria-current={home === current ? 'page' : undefined}>Übersicht</Link>
    <Branch entries={tree} current={current} />
    {!!guidance.length&&<div className="handbook-dialog-guidance"><p>Arbeitshilfen aus Arve</p><ul>{guidance.map(entry=><li key={entry.id}><Link href={entry.path}>{entry.title}</Link></li>)}</ul></div>}</>
  const chapters: { path: string; title: string; context: string; summary?: string; editorial?: Editorial; draft?: true }[] = []
  function collect(entries: Entry[], context = 'Handbuch') {
    entries.forEach(entry => { chapters.push({ path: entry.path, title: entry.title, context, summary: entry.summary, editorial: entry.editorial, draft: entry.draft }); collect(entry.children ?? [], context === 'Handbuch' ? entry.title : context + ' / ' + entry.title) })
  }
  collect(tree)
  const quick = quickEntries(tree, current)
  return (
    <aside className="documentation-sidebar">
    <p className="handbook-nav-title">Handbuch</p>
    <HandbookNavigation chapters={chapters} current={current}>{links}</HandbookNavigation>
    <ScrollArea className="docs-desktop-menu">
      <nav className="docs-nav" aria-label="Schnellzugriff">
        <ul className="docs-tree docs-quick">{quick.map(entry=><li key={entry.path}><Link href={entry.path} aria-current={entry.path===current?'page':undefined}>{entry.editorial&&<EditorialBadge compact editorial={entry.editorial}/>}{entry.title}{entry.draft && <small className="docs-draft-label">Entwurf</small>}</Link></li>)}</ul>
      </nav>
    </ScrollArea>
    {!!guidance.length&&<details className="docs-nav docs-guidance">
      <summary>Arbeitshilfen aus Arve</summary>
      <ul>{guidance.map(entry=><li key={entry.id}><Link href={entry.path} aria-current={entry.path===current?'page':undefined}>{entry.title}</Link></li>)}</ul>
    </details>}
    </aside>
  )
}
