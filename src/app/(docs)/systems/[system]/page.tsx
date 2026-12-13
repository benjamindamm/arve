import {notFound} from 'next/navigation'
import {documentationTree} from '../../../../docs/published-documentation'
import {readSystem,relationId} from '../../../../docs/systems'
import {documentationData} from '../../../../docs/documentation-data'
import {SystemHomePageView} from '../../../../docs/system-home-page-view'

export default async function SystemHome({params}:{params:Promise<{system:string}>}) {
  const {system:slug}=await params
  const [system,documentation,data]=await Promise.all([readSystem(slug),documentationTree(slug),documentationData()])
  if(!system||!documentation)notFound()
  const pages=await data.pages(system)
  const home=pages.find(page=>page.id===relationId(system.home))
  if(!home)notFound()
  return <SystemHomePageView system={system} home={home} pages={pages} entries={documentation.tree} />
}
