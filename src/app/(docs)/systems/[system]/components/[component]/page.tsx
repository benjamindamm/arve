import { notFound } from 'next/navigation'
import { ComponentPageView } from '../../../../../../docs/component-page-view'
import { getComponentPageViewData } from '../../../../../../docs/component-pages'
import { documentationTree } from '../../../../../../docs/published-documentation'
import { readSystem } from '../../../../../../docs/systems'

export default async function ComponentPage({ params }: {
  params: Promise<{ system: string; component: string }>
}) {
  const { system, component } = await params
  const [view, documentation, designSystem] = await Promise.all([getComponentPageViewData(system, component), documentationTree(system), readSystem(system)])
  if (!view || !documentation || !designSystem) notFound()
  return <ComponentPageView system={system} {...view} documentation={documentation} designSystem={designSystem} />
}
