import {componentReleaseOf} from '../../../../docs/component-release'
import {externalSourcesOf} from '../../../../docs/external-sources'
import {notFound} from 'next/navigation'
import {EditorialPage} from '../../../../docs/editorial-page'
import {editorialOf} from '../../../../docs/editorial'
import {documentationTree} from '../../../../docs/published-documentation'
import {readSystem,relationId} from '../../../../docs/systems'
import {documentationData} from '../../../../docs/documentation-data'
import {SystemHomeTemplate} from '../../../../docs/system-home'
import {guidanceForSystem} from '../../../../docs/global-guidance'

export default async function SystemHome({params}:{params:Promise<{system:string}>}) {
  const {system:slug}=await params
  const [system,documentation,data]=await Promise.all([readSystem(slug),documentationTree(slug),documentationData()])
  if(!system||!documentation)notFound()
  const pages=await data.pages(system)
  const home=pages.find(page=>page.id===relationId(system.home))
  if(!home)notFound()
  return <EditorialPage componentRelease={componentReleaseOf(system)} as="section" className="shell system-home-editorial" externalLinks={externalSourcesOf(home)} editorial={editorialOf(home)}><SystemHomeTemplate system={system} home={home} pages={pages} entries={documentation.tree} guidance={guidanceForSystem(system)}/></EditorialPage>
}
