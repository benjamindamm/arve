import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { readEditorialDraft } from '../../../../../docs/editorial-preview'
import { draftPreviewHref } from '../../../../../docs/editorial-preview-paths'
import { documentationData } from '../../../../../docs/documentation-data'
import { publishedTree } from '../../../../../docs/published-documentation'
import { pagePath, relationId } from '../../../../../docs/systems'
import { buildComponentPage } from '../../../../../docs/component-pages'
import { ComponentPageView } from '../../../../../docs/component-page-view'
import { SectionPageView } from '../../../../../docs/section-page-view'
import { SystemHomePageView } from '../../../../../docs/system-home-page-view'

export const metadata: Metadata = {
  title: 'Entwurfsvorschau',
  robots: { index: false, follow: false },
}

export default async function DraftPreview({ params }: { params: Promise<{ id: string }> }) {
  const draft = await readEditorialDraft((await params).id, await headers())
  if (!draft) notFound()
  const { page, system, editHref } = draft
  const data = await documentationData()
  const [pages, documentation] = await Promise.all([data.pages(system), publishedTree(system)])
  const published = pages.find(candidate => candidate.id === page.id)
  const homeId = relationId(system.home)
  const isPublishedSystem = pages.some(candidate => candidate.id === homeId)
  const publishedHref = published && isPublishedSystem
    ? published.id === homeId ? '/systems/' + encodeURIComponent(system.slug) : pagePath(system.slug, published, pages)
    : undefined
  const actions = { editHref, publishedHref }
  if (page.structureRole === 'home' || page.id === homeId) {
    return <SystemHomePageView system={system} home={page} pages={pages} entries={documentation.tree} draft={actions} />
  }
  if (page.component) {
    const model = await buildComponentPage(system, page, page.component, true)
    return <ComponentPageView system={system.slug} page={model} pageId={page.id} documentation={documentation} designSystem={system} draft={actions} />
  }
  return <SectionPageView system={system.slug} page={page} path={publishedHref ?? draftPreviewHref(page.id)}
    documentation={documentation} designSystem={system} pages={pages} draft={actions} />
}
