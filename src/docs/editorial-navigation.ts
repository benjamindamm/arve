import type { Entry } from './published-documentation'
import type { PresentationCardLink } from './presentation-cards'

export type NavigationEntry = Pick<Entry, 'slug' | 'path' | 'title' | 'kind' | 'summary' | 'editorial'> & {
  children?: NavigationEntry[]
  draft?: true
}

export type EditorialNavigationEntry = { entry: NavigationEntry & { draft: true }; parentPath?: string }
export type EditorialOverviewCard = PresentationCardLink & {position: number}
export type EditorialNavigation = { entries: EditorialNavigationEntry[]; cards: EditorialOverviewCard[] }

export function editorialNavigationHref(system: string, overviewId?: number) {
  return '/redaktion/navigation/' + encodeURIComponent(system) + (overviewId ? '?uebersicht=' + overviewId : '')
}

export function withEditorialNavigation(tree: NavigationEntry[], drafts: EditorialNavigationEntry[]): NavigationEntry[] {
  if (!drafts.length) return tree
  const paths = new Set<string>()
  function collect(entries: NavigationEntry[]) {
    for (const entry of entries) {
      paths.add(entry.path)
      if (entry.children) collect(entry.children)
    }
  }
  collect(tree)
  for (const {entry} of drafts) paths.add(entry.path)

  const byParent = new Map<string | undefined, NavigationEntry[]>()
  for (const {entry, parentPath} of drafts) {
    const parent = parentPath && paths.has(parentPath) ? parentPath : undefined
    const entries = byParent.get(parent) ?? []
    entries.push(entry)
    byParent.set(parent, entries)
  }

  function branch(entry: NavigationEntry): NavigationEntry {
    const children = [...(entry.children ?? []), ...(byParent.get(entry.path) ?? [])]
    return children.length ? {...entry, children: children.map(branch)} : entry
  }
  return [...tree, ...(byParent.get(undefined) ?? [])].map(branch)
}
