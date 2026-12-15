import { documentationData } from './documentation-data'
import type { Page } from '../payload-types'

export async function readSystem(slug: string) {
  return (await listSystems()).find(system => system.slug === slug)
}

export async function listSystems() {
  const data = await documentationData()
  const visible = []
  for (const system of await data.systems()) {
    const home = relationId(system.home)
    if (home === undefined) continue
    const pages = await data.pages(system)
    if (pages.some(page => page.id === home)) visible.push(system)
  }
  return visible
}

export function sectionSlug(system: string, slug: string) {
  return slug.startsWith(system + '-') ? slug.slice(system.length + 1) : slug
}

/** Search references can use either the stored slug or the public section key.
 * Callers supply published pages from one system only. Exact slugs take precedence. */
export function searchTargetIndex<T extends { slug: string; system?: string | null }>(pages: readonly T[], system?: string) {
  const targets = new Map(pages.map(page => [page.slug, page]))
  for (const page of pages) {
    const prefix = system ?? page.system
    if (!prefix) continue
    const section = sectionSlug(prefix, page.slug)
    if (!targets.has(section)) targets.set(section, page)
  }
  return targets
}

type PagePathNode = Pick<Page, 'slug' | 'component'> & Partial<Pick<Page,'id'|'parent'|'pathMode'|'structureRole'>>

/** Components keep stable addresses; editorial descendants follow their actual CMS hierarchy. */
export function pagePath(system: string, page: PagePathNode, pages?: readonly PagePathNode[]) {
  const root = '/systems/' + encodeURIComponent(system)
  if(page.component)return root+'/components/'+encodeURIComponent(page.component)
  const trail: {section:string; role:string|null|undefined}[] = []
  const seen = new Set([page.id])
  let current = page
  while(current){
    trail.unshift({section: sectionSlug(system,current.slug), role: current.structureRole})
    if(!pages||!relationId(current.parent))break
    const parent=pages.find(candidate=>candidate.id===relationId(current.parent))
    if(!parent||seen.has(parent.id))throw Error('Invalid documentation hierarchy: '+page.slug)
    seen.add(parent.id);current=parent
  }
  const visible=trail.filter(node=>node.role!=='home')
  // Existing pages without pathMode keep the historic flat/ancestry behaviour.
  const legacyAncestry=['layout','datenvisualisierung'].includes(visible[0]?.section)
  const mode=page.pathMode ?? (legacyAncestry?'ancestry':'flat')
  if(mode==='flat')return root+'/'+encodeURIComponent(sectionSlug(system,page.slug))
  const nodes=mode==='chapter'?visible.slice(-2):visible
  const segments=nodes.map((node,index)=>index&&node.section.startsWith(nodes[index-1].section+'-')?node.section.slice(nodes[index-1].section.length+1):node.section)
  return root+'/'+segments.map(encodeURIComponent).join('/')
}

export function relationId(value: number | { id: number } | null | undefined) {
  return typeof value === 'object' ? value?.id : value
}
