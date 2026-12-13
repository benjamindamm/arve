import { componentReleaseOf } from './component-release'
import { externalSourcesOf } from './external-sources'
import { EditorialPage } from './editorial-page'
import { editorialOf } from './editorial'
import { SystemHomeTemplate } from './system-home'
import { guidanceForSystem } from './global-guidance'
import type { Entry } from './published-documentation'
import type { DesignSystem, Page } from '../payload-types'
import type { DraftPageActions } from './editorial-preview-paths'

export function SystemHomePageView({system, home, pages, entries, draft}: {
  system: DesignSystem
  home: Page
  pages: Page[]
  entries: Entry[]
  draft?: DraftPageActions
}) {
  return <EditorialPage pageId={home.id} draft={draft} componentRelease={componentReleaseOf(system)} as="section" className="shell system-home-editorial" externalLinks={externalSourcesOf(home)} editorial={editorialOf(home)}>
    <SystemHomeTemplate system={system} home={home} pages={pages} entries={entries} guidance={guidanceForSystem(system)} />
  </EditorialPage>
}
