import { DocumentationNavigation } from './documentation-navigation'
import type { NavigationEntry } from './editorial-navigation'
import {guidancePath, type GlobalGuidanceEntry} from './global-guidance'
import type { Entry } from './published-documentation'

function navigationTree(entries: Entry[]): NavigationEntry[] {
  return entries.map(({slug, path, title, kind, summary, editorial, children}) => ({
    slug, path, title, kind, summary, editorial, children: children && navigationTree(children),
  }))
}

export function DocumentationNav({system, tree, current, guidance = []}: {
  system: string
  tree: Entry[]
  current?: string
  guidance?: Pick<GlobalGuidanceEntry, 'id' | 'slug' | 'title'>[]
}) {
  return <DocumentationNavigation system={system} publishedTree={navigationTree(tree)} current={current}
    guidance={guidance.map(entry => ({id: entry.id, title: entry.title, path: guidancePath(entry)}))} />
}
