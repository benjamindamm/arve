import {componentReleaseOf} from '../../../../../docs/component-release'
import {externalSourcesOf} from '../../../../../docs/external-sources'
import {editorialOf} from '../../../../../docs/editorial'
import {EditorialPage} from '../../../../../docs/editorial-page'
import {LegacyDocumentationRedirect} from '../../../../../docs/legacy-documentation-redirect'
import {LayoutGuide} from '../../../../../docs/layout-guide'
import {DataVisualizationGuide} from '../../../../../docs/data-visualization-guide'
import {pagePath,sectionSlug} from '../../../../../docs/systems'
import {documentationData} from '../../../../../docs/documentation-data'
import {canonicalHandbookHref} from '../../../../../docs/handbook-paths'
import { arveRegistry } from '../../../../../modules/native'
import { resolvePresentationCards } from '../../../../../docs/presentation-cards'
import { ColorPage } from '../../../../../docs/color-page'
import { FoundationsOverview } from '../../../../../docs/foundations-overview'
import { PatternCatalogue } from '../../../../../docs/pattern-catalogue'
import { ComponentCatalogue } from '../../../../../docs/component-catalogue'
import { HandbookOutline } from '../../../../../docs/handbook-outline'
import { HandbookContext } from '../../../../../docs/handbook-context'
import { ContentLayoutExample } from '../../../../../docs/content-layout-example'
import { DesignResourceLinks } from '../../../../../docs/design-resource-links'
import { readTemplate } from '../../../../../docs/page-templates'
import { TemplateContent } from '../../../../../docs/template-content'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { readSystem } from '../../../../../docs/systems'
import { Content } from '../../../../../docs/content'
import { readPublishedSection } from '../../../../../docs/component-pages'
import { DocumentationNav } from '../../../../../docs/documentation-nav'
import { guidanceForSystem } from '../../../../../docs/global-guidance'
import { documentationTree } from '../../../../../docs/published-documentation'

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

export default async function SectionPage({ params }: { params: Promise<{ system: string; section: string[] }> }) {
  const {system,section:segments}=await params
  const requested=segments.join('/')
  const canonical=canonicalHandbookHref('/systems/'+system+'/'+requested)
  if(canonical.startsWith('/handbuch/wissen/'))redirect(canonical)
  let section=canonical.slice(('/systems/'+system+'/').length)
  const [page, documentation, designSystem] = await Promise.all([readPublishedSection(system, section), documentationTree(system), readSystem(system)])
  if (!page || !documentation || !designSystem) notFound()
  const data=await documentationData()
  const pages=await data.pages(designSystem)
  const path=pagePath(system,page,pages)
  if('/systems/'+system+'/'+requested!==path)return <LegacyDocumentationRedirect href={path}/>
  section=sectionSlug(system,page.slug)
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
  const catalogueEntries = componentCatalogue ? find(documentation.tree)?.children?.filter(entry=>entry.kind==='component') ?? [] : undefined
  const catalogueCategories = componentCatalogue ? await data.catalogueCategories() : []
  const guide=!bound&&page.content?.some(b=>b.blockName==='layout-guide')
  const pilot=!bound&&page.content?.some(b=>b.blockName==='pilot-scope')
  const dataVisualization=!bound&&page.content?.some(b=>b.blockName==='data-viz-guide')
  const presentationCards = resolvePresentationCards(page.content, pages, system)

  return (
    <main id="inhalt" className="shell docs-layout" data-system-theme={designSystem.theme}>
      <DocumentationNav system={system} tree={documentation.tree} current={path} guidance={guidanceForSystem(designSystem)} />
      <EditorialPage componentRelease={componentReleaseOf(designSystem)} className="article" externalLinks={externalSourcesOf(page)} editorial={editorialOf(page)} heading={<>
        <HandbookContext system={system} name={designSystem.name} tree={documentation.tree} current={path} />
        <h1>{page.title}</h1>
        {page.summary && !patternCatalog && !componentCatalogue && <p className="lead">{page.summary}</p>}
      </>}>
        {!patternCatalog && !componentCatalogue && !pilot && <HandbookOutline key={path} initiallyCollapsed={dataVisualization||guide||pilot||contentLayout} />}
        {dataVisualization?<DataVisualizationGuide content={page.content}/> :guide?<LayoutGuide content={page.content} system={system}/>:componentCatalogue ? <>
          <ComponentCatalogue entries={catalogueEntries??[]} categories={catalogueCategories}/>
          {(readTemplate(page.pageType,page.template).length>0||!!page.content?.length)&&<details className="component-section"><summary>Hinweise zu Einsatz und Quellen</summary><TemplateContent system={system} sections={readTemplate(page.pageType,page.template)} blocks={page.content}/></details>}
        </> : patternCatalog ? <>
          <PatternCatalogue content={page.content} guides={find(documentation.tree)?.children?.filter(entry=>entry.kind!=='layout-example')??[]}/>
          {(page.content?.some(block=>block.blockType!=='workflowStudy')||readTemplate(page.pageType,page.template).length>0)&&<details className="component-section"><summary>Einordnung und Quellen</summary><TemplateContent system={system} sections={readTemplate(page.pageType,page.template)} blocks={page.content?.filter(block=>block.blockType!=='workflowStudy'&&block.blockName!=='catalog-intro'&&block.blockName!=='worked-topics')}/></details>}
        </> : foundationsOverview ? <FoundationsOverview content={page.content} cards={presentationCards} /> : colorPage ? <ColorPage content={page.content} system={system} /> : <>
        <TemplateContent system={system} sections={readTemplate(page.pageType, page.template)} blocks={contentLayout ? undefined : page.content} />
        <DesignResourceLinks system={system} section={section} />
        {contentLayout && <ContentLayoutExample system={system} layout={contentLayoutKey!} />}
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
  )
}
