import {BreakableTitle} from './breakable-title'
import {componentReleaseOf} from './component-release'
import {externalSourcesOf} from './external-sources'
import {editorialOf} from './editorial'
import {EditorialPage} from './editorial-page'
import {LayoutGuide} from './layout-guide'
import {DataVisualizationGuide} from './data-visualization-guide'
import {pagePath,sectionSlug} from './systems'
import {documentationData} from './documentation-data'
import {canonicalHandbookHref} from './handbook-paths'
import { arveRegistry } from '../modules/native'
import { resolvePresentationCards } from './presentation-cards'
import { ColorPage } from './color-page'
import { FoundationsOverview } from './foundations-overview'
import { catalogueGuides } from './pattern-catalog'
import { labelCatalogue } from './component-catalogue-data'
import { normalizeSearchMetadata } from './search-metadata'
import { PatternCatalogue } from './pattern-catalogue'
import { ComponentCatalogue } from './component-catalogue'
import { HandbookOutline } from './handbook-outline'
import { HandbookContext } from './handbook-context'
import { ComponentHashLinks } from './component-hash-links'
import { ContentLayoutExample } from './content-layout-example'
import { DesignResourceLinks } from './design-resource-links'
import { readTemplate } from './page-templates'
import { TemplateContent } from './template-content'
import Link from 'next/link'
import { Content } from './content'
import { DocumentationNav } from './documentation-nav'
import {EditorialNavigationProvider} from './editorial-navigation-context'
import { guidanceForSystem } from './global-guidance'
import type { documentationTree } from './published-documentation'

import type { DesignSystem, Page } from '../payload-types'
import type { DraftPageActions } from './editorial-preview-paths'

const related: Record<string, { title: string; page?: string }[]> = {
  patterns: [{ title: 'Interaktives Beispiel · Rechnungen finden', page: 'beispiele/rechnungen' }],
  'formulare-validierung': [
    { title: 'Input', page: 'components/input' },
    { title: 'Content Design', page: 'content-design' },
    { title: 'Barrierefreiheit', page: 'barrierefreiheit' },
  ],
  'suchen-filtern': [
    { title: 'Interaktives Beispiel · Rechnungen finden', page: 'beispiele/rechnungen' },
    { title: 'Layouts', page: 'layout' },
    { title: 'Input', page: 'components/input' },
    { title: 'Laden, leer und Fehler', page: 'laden-leer-fehler' },
  ],
  'laden-leer-fehler': [
    { title: 'Interaktives Beispiel · Rechnungen finden', page: 'beispiele/rechnungen' },
    { title: 'Content Design', page: 'content-design' },
    { title: 'Barrierefreiheit', page: 'barrierefreiheit' },
  ],
}

export async function SectionPageView({system, page, path, documentation, designSystem, pages, draft}: {
  system: string
  page: Page
  path: string
  documentation: NonNullable<Awaited<ReturnType<typeof documentationTree>>>
  designSystem: DesignSystem
  pages: Page[]
  draft?: DraftPageActions
}) {
  const data = await documentationData()
  const section = sectionSlug(system, page.slug)
  const linkedPaths = new Set<string>()
  const collectLinks = (node: unknown) => {
    if (!node || typeof node !== 'object') return
    const value = node as { type?: string; fields?: { url?: string }; children?: unknown[] }
    if (value.type === 'link' && value.fields?.url) linkedPaths.add(canonicalHandbookHref(value.fields.url))
    value.children?.forEach(collectLinks)
  }
  page.content?.forEach((block) => { if (block.blockType === 'text') collectLinks(block.body.root) })
  const find = (entries: typeof documentation.tree): (typeof documentation.tree)[number] | undefined => {
    for (const entry of entries) {
      if (entry.path === path) return entry
      const child = find(entry.children ?? [])
      if (child) return child
    }
  }
  const children = find(documentation.tree)?.children?.filter(({ kind, path }) => kind !== 'layout-example' && !linkedPaths.has(path)) ?? []
  const systemPaths = pages.map(candidate => pagePath(system, candidate, pages))
  const relatedEntries = (related[section] ?? []).flatMap(entry => {
    const target = `/systems/${system}/${entry.page}`
    return systemPaths.includes(target) ? [{ title: entry.title, href: target }] : []
  }).filter(({ href }) => !linkedPaths.has(href))

  // A bound presentation wins over system/slug heuristics; unbound pages keep the legacy selection.
  const binding = page.presentation?.key && page.presentation?.version ? arveRegistry.presentation(page.presentation.key, page.presentation.version) : undefined
  const presentationOwner = binding && arveRegistry.definitions.find(module => module.presentations?.includes(binding))
  const presentationEnabled = !presentationOwner || documentation.moduleState.modules.some(module => module.moduleId === presentationOwner.id && module.state === 'enabled')
  const bound = presentationEnabled ? binding?.renderer : undefined
  const foundationsOverview = bound === 'foundations-overview'
  const colorPage = bound === 'color-page'
  const patternCatalog = bound === 'pattern-catalog'
  const componentCatalogue = bound === 'component-catalogue'
  const contentLayoutKey = bound === 'content-layout-example' ? (page.presentation?.key ?? '').replace('arve.content-layout-', '') : undefined
  const contentLayout = Boolean(contentLayoutKey)
  const catalogueIntro = componentCatalogue ? page.content?.filter(b => b.blockType === 'text' && b.blockName === 'catalog-intro') ?? [] : []
  const catalogueNotes = componentCatalogue ? page.content?.filter(b => !catalogueIntro.includes(b)) : undefined
  const catalogueEntries = componentCatalogue ? labelCatalogue(find(documentation.tree)?.children?.filter(entry=>entry.kind==='component') ?? [], catalogueIntro) : undefined
  const catalogueCategories = componentCatalogue ? await data.catalogueCategories() : []
  const guide=!bound&&page.content?.some(b=>b.blockName==='layout-guide')
  const pilot=!bound&&page.content?.some(b=>b.blockName==='pilot-scope')
  const dataVisualization=!bound&&page.content?.some(b=>b.blockName==='data-viz-guide')
  const presentationCards = resolvePresentationCards(page.content, pages, system)
  const patternLinks = patternCatalog ? page.content?.filter(b => b.blockType === 'text' && b.blockName === 'pattern-guidance') : []
  const patternNotes = patternCatalog ? page.content?.filter(block => block.blockType !== 'workflowStudy' && block.blockType !== 'presentationCard' && block.blockName !== 'catalog-intro' && block.blockName !== 'worked-topics' && !patternLinks?.includes(block)) : []
  const patternGuides = patternCatalog ? catalogueGuides(
    presentationCards,
    find(documentation.tree)?.children?.filter(entry=>entry.kind!=='layout-example') ?? [],
    normalizeSearchMetadata(page.searchMetadata),
  ) : []

  return (
    <EditorialNavigationProvider system={system} overviewId={foundationsOverview ? page.id : undefined}>
    <main id="inhalt" className="shell docs-layout" data-system-theme={designSystem.theme}>
      <DocumentationNav system={system} tree={documentation.tree} current={path} guidance={guidanceForSystem(designSystem)} />
      <EditorialPage pageId={page.id} draft={draft} componentRelease={componentReleaseOf(designSystem)} className="article" externalLinks={externalSourcesOf(page)} editorial={editorialOf(page)} heading={<>
        <HandbookContext system={system} name={designSystem.name} tree={documentation.tree} current={path} />
        <h1 data-review-field="title"><BreakableTitle title={page.title}/></h1>
        {page.summary && !patternCatalog && !componentCatalogue && <p className="lead" data-review-field="summary">{page.summary}</p>}
      </>}>
        {dataVisualization && <ComponentHashLinks pagePath={path} />}
        {!patternCatalog && !componentCatalogue && !pilot && <HandbookOutline key={path} initiallyCollapsed={dataVisualization||guide||pilot||contentLayout} />}
        {dataVisualization?<DataVisualizationGuide content={page.content}/> :guide?<LayoutGuide content={page.content} system={system}/>:componentCatalogue ? <>
          {catalogueIntro.length > 0 && <Content system={system} blocks={catalogueIntro}/>}
          <ComponentCatalogue entries={catalogueEntries??[]} categories={catalogueCategories}/>
          {(readTemplate(page.pageType,page.template).length>0||!!catalogueNotes?.length)&&<details className="component-section"><summary>Hinweise zu Einsatz und Quellen</summary><TemplateContent system={system} sections={readTemplate(page.pageType,page.template)} blocks={catalogueNotes}/></details>}
        </> : patternCatalog ? <>
          <PatternCatalogue content={page.content} guides={patternGuides} related={patternLinks?.length ? <Content blocks={patternLinks} system={system} /> : null}/>
          {(!!patternNotes?.length||readTemplate(page.pageType,page.template).length>0)&&<details className="component-section"><summary>Einordnung und Quellen</summary><TemplateContent system={system} sections={readTemplate(page.pageType,page.template)} blocks={patternNotes}/></details>}
        </> : foundationsOverview ? <FoundationsOverview content={page.content} cards={presentationCards} /> : colorPage ? <ColorPage content={page.content} system={system} /> : <>
        <TemplateContent system={system} sections={readTemplate(page.pageType, page.template)} blocks={contentLayout ? undefined : page.content} />
        <DesignResourceLinks system={system} section={section} />
        {contentLayout && !page.content?.some(b=>b.blockType==='extensionExample'||b.blockType==='workflowStudy') && <ContentLayoutExample system={system} layout={contentLayoutKey!} />}
        {contentLayout ? <>
          <Content system={system} blocks={page.content?.slice(0, -1)} />
          <details><summary>Quelle und Stand</summary><Content system={system} blocks={page.content?.slice(-1)} /></details>
        </> : null}
        </>}
        {!foundationsOverview && !componentCatalogue && !patternCatalog && children.length > 0 && (
          <ul className="component-index">
            {children.map((child) => (
              <li key={child.slug}><Link href={child.path}><strong>{child.title}</strong>{child.summary && ' · ' + child.summary}</Link></li>
            ))}
          </ul>
        )}
        {!foundationsOverview && relatedEntries.length > 0 && (
          <section className="component-section" aria-labelledby="weiterlesen">
            <h2 id="weiterlesen">Weiterlesen</h2>
            <ul>{relatedEntries.map(({ title, href }) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul>
          </section>
        )}
      </EditorialPage>
    </main>
    </EditorialNavigationProvider>
  )
}
