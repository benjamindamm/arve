import { notFound, redirect } from 'next/navigation'
import { LegacyDocumentationRedirect } from '../../../../../docs/legacy-documentation-redirect'
import { SectionPageView } from '../../../../../docs/section-page-view'
import { pagePath, readSystem } from '../../../../../docs/systems'
import { documentationData } from '../../../../../docs/documentation-data'
import { canonicalHandbookHref } from '../../../../../docs/handbook-paths'
import { readPublishedSection } from '../../../../../docs/component-pages'
import { documentationTree } from '../../../../../docs/published-documentation'

export default async function SectionPage({ params }: { params: Promise<{ system: string; section: string[] }> }) {
  const {system,section:segments}=await params
  const requested=segments.join('/')
  const canonical=canonicalHandbookHref('/systems/'+system+'/'+requested)
  if(canonical.startsWith('/handbuch/wissen/'))redirect(canonical)
  const section=canonical.slice(('/systems/'+system+'/').length)
  const [page, documentation, designSystem] = await Promise.all([readPublishedSection(system, section), documentationTree(system), readSystem(system)])
  if (!page || !documentation || !designSystem) notFound()
  const data=await documentationData()
  const pages=await data.pages(designSystem)
  const path=pagePath(system,page,pages)
  if('/systems/'+system+'/'+requested!==path)return <LegacyDocumentationRedirect href={path}/>
  return <SectionPageView system={system} page={page} path={path} documentation={documentation} designSystem={designSystem} pages={pages} />
}
