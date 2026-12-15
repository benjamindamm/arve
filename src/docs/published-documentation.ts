import {componentReleaseOf} from './component-release'
import {arveRegistry} from '../modules/native'
import {externalSourcesOf} from './external-sources'
import {editorialOf,type Editorial} from './editorial'
import type {Page,DesignSystem} from '../payload-types'
import { isLayoutRedirect,legacyLayoutSections } from './handbook-paths'
import { catalogueMeta } from './component-catalogue-data'
import { patternCatalog } from './pattern-catalog'
import { designResources } from './design-resources'
import { readTemplate } from './page-templates'
import { documentationData } from './documentation-data'
import { publicContent, readPublishedSection } from './component-pages'
import { normalizeSearchMetadata, type SearchMetadata } from './search-metadata'
import { layoutExamples } from './layout-metadata'
import { searchDocuments, type SearchDocument } from './documentation-search'
import { resolvePageAuthoringSkill } from './authoring-skill-binding'
import {globalGuidance, guidancePath, guidanceSections} from './global-guidance'

import { pageSections, snapshotOf } from './mcp-reads'

import { pagePath, readSystem, relationId, searchTargetIndex, sectionSlug } from './systems'

export type Entry = {
  slug: string
  editorial?: Editorial
  title: string
  path: string
  summary?: string
  pageType?: string
  catalogue?: {group:string; description?:string|null; keywords?:string|null; shape?:string|null; category?:{key:string;title:string;hint?:string|null}|null}
  demo?: {key?: string|null; label?: string|null; variant?: string|null}
  children?: Entry[]
  kind: 'section' | 'layout-example' | 'component'
  scope?: 'global' | 'system'
  guidance?: { scope: string; sourceBlock: string }
  authoringSkill?: { skill: string | null; source: string }
  relatedGuidance?: { title: string; why: string; scope: string; read: NonNullable<Entry['matchedSection']> }[]
  pattern?: { id: string; status: 'candidate'; scope: string; observations: string }
  matchedSection?: { tool: 'get_documentation_section'; arguments: { system: string; section: string; snapshot: string; sectionId: string; offset: number; limit: number } }
  retrieval?: { tool: 'get_component_page' | 'get_documentation_page' | 'get_global_guidance'; arguments: { system?: string; component?: string; section?: string; example?: string; slug?: string } }
}

const metadataForPage = (page: any): SearchMetadata => {
  try { return normalizeSearchMetadata(page?.searchMetadata) } catch { return {} }
}

export async function documentationTree(system: string) {
  const designSystem = await readSystem(system)
  return designSystem ? publishedTree(designSystem) : null
}

export async function publishedTree(designSystem: DesignSystem) {
  const system = designSystem.slug
  const data = await documentationData()
  const docs = await data.pages(designSystem)
  const categories = await data.catalogueCategories()
  const categoryById = new Map(categories.map(category => [category.id, category]))
  const moduleState = await data.moduleState(designSystem)
  const searchText = new Map<string, string>()
  const searchDocuments: SearchDocument[] = []
  const visible = docs.filter((page) => !isLayoutRedirect(page) && (page.id !== relationId(designSystem.home) || page.pageType !== 'overview'))
  const rawPatternPage = visible.find(page => !page.component && page.presentation?.key === 'arve.pattern-catalog')
  const patternPage = rawPatternPage ? await getDocumentationPage(system, 'patterns', undefined, {designSystem,docs}) : null
  const metadata = new Map(visible.map(page => [page.id, metadataForPage(page)]))
  const searchTargets = searchTargetIndex(visible, system)
  const guidanceModels = new Map(await Promise.all(visible.filter(page => (metadata.get(page.id)?.guidance ?? []).length).map(async page => [page.id, await getDocumentationPage(system, sectionSlug(system, page.slug), undefined, {designSystem,docs})] as const)))
  const guidanceHits: SearchDocument[] = visible.flatMap(page => (metadata.get(page.id)?.guidance ?? []).flatMap(guidance => {
    const model = guidanceModels.get(page.id)
    const section = model && pageSections(model).find(candidate => candidate.key === guidance.section)
    if (!model || !section) return []
    const slug = sectionSlug(system, page.slug)
    return [{ entry: { slug, title: model.title + ' · ' + section.title, path: model.path, kind: 'section' as const,
      summary: guidance.why, editorial: model.editorial, guidance: { sourceBlock: guidance.section, scope: 'This original guidance block only; local examples and layout measurements elsewhere on the page are not general requirements.' },
      retrieval: { tool: 'get_documentation_page' as const, arguments: { system, section: slug } },
      matchedSection: { tool: 'get_documentation_section' as const, arguments: { system, section: slug, snapshot: snapshotOf(model), sectionId: section.id, offset: 0, limit: 6000 } } },
      discoveryAliases: [...guidance.synonyms], sections: [{ id: section.id, text: section.text }] }]
  }))
  searchDocuments.push(...guidanceHits)
  const patternSections = patternPage ? pageSections(patternPage) : []
  const patternSnapshot = patternPage ? snapshotOf(patternPage) : undefined
  const entries = new Map(visible.map((page) => {
    const path = pagePath(system, page, docs)
    const slug = page.component || sectionSlug(system, page.slug)
    const stored = (page as any).catalogue as {category?:any; description?:string|null; keywords?:string|null; shape?:string|null}|undefined
    const categoryID = stored?.category && typeof stored.category === 'object' ? stored.category.id : stored?.category
    const category = categoryID ? categoryById.get(Number(categoryID)) : undefined
    const fallback = page.component ? catalogueMeta({slug,path,summary:page.summary ?? undefined}) : undefined
    const catalogue = page.component ? {
      group: category?.key ?? fallback?.group ?? 'other',
      description: stored?.description ?? fallback?.description ?? page.summary ?? undefined,
      keywords: stored?.keywords ?? fallback?.keywords ?? undefined,
      shape: stored?.shape ?? fallback?.shape ?? 'content',
      category: category ? {key: category.key, title: category.title, hint: category.hint ?? null} : null,
    } : undefined
    searchText.set(path, [catalogue?.description ?? '', catalogue?.keywords ?? '', JSON.stringify(designResources(system, slug) ?? ''), plainText(page.content), ...readTemplate(page.pageType, page.template).map(({ label, text }) => label + ' ' + text)].join(' '))
    const entry: Entry = {
      slug, path, title: page.title, summary: page.summary ?? undefined, editorial:editorialOf(page),
      pageType: page.pageType ?? undefined,
      ...(catalogue ? {catalogue} : {}),
      ...(page.demo && page.demo.key && arveRegistry.example(system, page.demo.key) ? {demo: {key: page.demo.key, label: page.demo.label ?? null, variant: page.demo.variant ?? null}} : {}),
      kind: page.component ? 'component' : page.content?.some(b=>b.blockName?.startsWith('guide-visual-demo-'))?'layout-example':'section',
      retrieval: page.component ? { tool: 'get_component_page', arguments: { system, component: page.component } } : { tool: 'get_documentation_page', arguments: { system, section: slug } },
      children: [],
    }
    const patterns = page.presentation?.key === 'arve.pattern-catalog' && !page.component ? patternCatalog(page.content) : []
    const patternMetadata = rawPatternPage ? (metadata.get(rawPatternPage.id)?.patterns ?? []) : []
    for (const pattern of patterns) {
      const meta = patternMetadata.find(item => item.patternId === pattern.id)
      const block = page.content?.find(block => block.blockName === pattern.id)
      if (!block) continue
      const section = patternSections.find(section => section.key === pattern.id)
      searchDocuments.push({
        entry: { ...entry, children: undefined, title: pattern.title, summary: pattern.task, path,
          ...(section && patternSnapshot ? { matchedSection: { tool: 'get_documentation_section' as const, arguments: { system, section: slug, snapshot: patternSnapshot, sectionId: section.id, offset: 0, limit: 6000 } } } : {}),
          ...(meta?.relations?.length ? { relatedGuidance: meta.relations.flatMap(relation => {
            const target = searchTargets.get(relation.target)
            if (!target) return []
            const targetPath = pagePath(system, target, docs)
            const hit = guidanceHits.find(candidate => candidate.entry.path === targetPath && candidate.entry.guidance?.sourceBlock === relation.section)
            return hit ? [{ title: hit.entry.title, why: relation.why, scope: hit.entry.guidance!.scope, read: hit.entry.matchedSection! }] : []
          }) } : {}),
          pattern: { id: pattern.id!, status: pattern.status as 'candidate', scope: 'Observed UI pattern candidate; not an approved rule or evidence of domain correctness.', observations: pattern.observations } },
        keywords: [pattern.category, ...pattern.tags].join(' '),
        discoveryAliases: meta?.synonyms ?? [],
        sections: [{ id: pattern.id!, text: [pattern.id, pattern.title, pattern.task, ...pattern.steps.flatMap(step => [step.title, step.description]), pattern.observations].join(' ') }],
      })
    }
    const legacyAliases=Object.entries(legacyLayoutSections).filter(([,target])=>target===slug).map(([alias])=>alias.replaceAll('-',' '))
    const pageAliases = [...(metadata.get(page.id)?.synonyms ?? []), ...legacyAliases]
    searchDocuments.push({ entry, description: catalogue?.description, keywords: catalogue?.keywords, discoveryAliases:pageAliases.length?pageAliases:undefined,
      sections: [...(page.content ?? []).filter(block => !patterns.some(pattern => pattern.id === block.blockName)).map(block => ({ id: block.blockName ?? undefined, text: plainText([block]) })),
        ...readTemplate(page.pageType, page.template).map(({ label, text }) => ({ text: label + ' ' + text }))] })
    return [page.id, entry] as const
  }))
  const parents = new Map(visible.map((page) => [page.id, relationId(page.parent)]))
  const tree: Entry[] = []
  for (const [id, entry] of entries) {
    const parentId = parents.get(id)
    const seen = new Set([id])
    let cursor = parentId
    while (cursor && !seen.has(cursor)) {
      seen.add(cursor)
      cursor = parents.get(cursor)
    }
    const parent = !cursor && parentId ? entries.get(parentId) : undefined
    if (parent) parent.children?.push(entry)
    else tree.push(entry)
  }

  // General Arve guidance is searchable from every system, but keeps scope=global.
  for (const entry of globalGuidance) {
    searchDocuments.push({
      entry: {slug: entry.slug, path: guidancePath(entry), title: entry.title, summary: entry.summary, pageType: entry.pageType, kind: 'section', scope: 'global',
        retrieval: {tool: 'get_global_guidance', arguments: {slug: entry.slug}}},
      description: entry.summary,
      sections: guidanceSections(entry).map(section => ({id: section.key, text: section.label + ' ' + section.text})),
    })
  }
  return { tree, searchText, searchDocuments, moduleState }
}

function plainText(content: Parameters<typeof publicContent>[0]) {
  const text: string[] = []
  function visit(node: unknown) {
    if (!node || typeof node !== 'object') return
    if ('text' in node && typeof node.text === 'string') text.push(node.text)
    if ('children' in node && Array.isArray(node.children)) node.children.forEach(visit)
  }
  for (const block of content ?? []) {
    const semantic=arveRegistry.semanticText(block as unknown as {blockType:string}&Record<string,unknown>)
    if(semantic)text.push(semantic)
    else if (block.blockType === 'text') visit(block.body.root)
    else if (block.blockType === 'workflowStudy') {
      text.push(block.blockName ?? '', block.title, block.summary, block.caption, block.source, ...block.steps.flatMap(step => [step.title, step.description, step.next ?? '']))
    } else if (block.blockType === 'messageComparison') {
      text.push(block.title, ...block.items.flatMap(item => [item.context, item.before, item.after, item.reason]))
    } else if (block.blockType === 'study' || block.blockType === 'componentStudy' || block.blockType === 'guideline') {
      text.push(block.explanation)
      if (block.blockType === 'study' || block.blockType === 'componentStudy') text.push(block.title, block.source ?? '', block.revision ?? '')
    }
  }
  return text.join(' ')
}

export async function searchDocumentationDetailed(system: string, query: string, limit: number, offset = 0) {
  const documentation = await documentationTree(system)
  return documentation ? searchDocuments(documentation.searchDocuments, system, query, limit, offset) : null
}

// Existing in-process consumers can continue to request entries only.
export async function searchDocumentation(system: string, query: string, limit: number) {
  const result = await searchDocumentationDetailed(system, query, limit)
  return result?.results.map(({ entry }) => entry) ?? null
}

export async function getDocumentationPage(system: string, section: string, example?: string, context?:{designSystem:DesignSystem;docs:Page[]}) {
  const legacyExample=example?layoutExamples.find(item=>item.id===example):undefined
  if(example&&!legacyExample)return null
  const designSystem=context?.designSystem??await readSystem(system)
  if(!designSystem)return null
  const docs=context?.docs??await (await documentationData()).pages(designSystem)
  const requested=legacyExample?'beispiele-'+example:section,alias=legacyLayoutSections[requested]
  const matchSlug=(slug:string)=>docs.find(p=>!p.component&&(p.slug===system+'-'+slug||p.slug===slug))
  const page=requested.includes('/')?docs.find(p=>!p.component&&pagePath(system,p,docs)==='/systems/'+encodeURIComponent(system)+'/'+requested):(alias?matchSlug(alias):undefined)??matchSlug(requested)
  if(!page)return null

  return {
    kind: legacyExample?'layout-example':'section',
    path:pagePath(system,page,docs),
    title: page.title,
    pageType: page.pageType,
    editorial:editorialOf(page),
    componentRelease:componentReleaseOf(designSystem),
    externalLinks:externalSourcesOf(page),
    summary: page.summary ?? undefined,
    authoringSkill: resolvePageAuthoringSkill(page, docs),
    updatedAt: page.updatedAt,
    content: publicContent(page.content),
    templateSections: readTemplate(page.pageType, page.template),
    resources: designResources(system,sectionSlug(system,page.slug)),
    ...(page.pageType === 'pattern' && {patterns: patternCatalog(page.content)}),
    ...(legacyExample&&{layout:legacyExample.layout}),
  }
}

export function flattenDocumentation(entries: Entry[]): Entry[] {
  return entries.flatMap(({ children, ...entry }) => [entry, ...flattenDocumentation(children ?? [])])
}
