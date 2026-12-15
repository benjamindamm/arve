import type { authoringSkills } from '../docs/authoring-skills'
import type { ComponentRelease } from '../docs/component-release'
import type { searchDocuments } from '../docs/documentation-search'
import type { Editorial } from '../docs/editorial'

/** The read-only boundary of arve-static-mcp/v1, independent of how a page was written. */
export type Entry = {
  slug: string
  editorial?: Editorial
  title: string
  path: string
  summary?: string
  pageType?: string
  catalogue?: {
    group: string
    description?: string | null
    keywords?: string | null
    shape?: string | null
    category?: { key: string; title: string; hint?: string | null } | null
  }
  demo?: { key?: string | null; label?: string | null; variant?: string | null }
  children?: Entry[]
  kind: 'section' | 'layout-example' | 'component'
  scope?: 'global' | 'system'
  guidance?: { scope: string; sourceBlock: string }
  authoringSkill?: { skill: string | null; source: string }
  relatedGuidance?: {
    title: string
    why: string
    scope: string
    read: NonNullable<Entry['matchedSection']>
  }[]
  pattern?: { id: string; status: 'candidate'; scope: string; observations: string }
  matchedSection?: {
    tool: 'get_documentation_section'
    arguments: {
      system: string
      section: string
      snapshot: string
      sectionId: string
      offset: number
      limit: number
    }
  }
  retrieval?: {
    tool: 'get_component_page' | 'get_documentation_page' | 'get_global_guidance'
    arguments: { system?: string; component?: string; section?: string; example?: string; slug?: string }
  }
}

type Published = Record<string, unknown>
type Link = Published & { url: string }
type Documentation = Published & { path: string; resources?: { templates: Link[] } }
export type Component = Published & {
  system: string
  component: string
  path: string
  implementations: { name: string; contract?: { revision?: string } }[]
  designPreview?: Link
  demo?: Published
  contractArtifacts: (Link & { path: string; sha256: string })[]
  styleAssets: Link[]
  contract?: Published & {
    library: string
    component: string
    revision: string
    sources: Record<string, string>
    files: Record<string, { content: string }>
  }
}

export interface HandbookProvider {
  listSystems(): Promise<{ slug: string; name: string; componentRelease?: ComponentRelease }[]>
  authoringSkills: typeof authoringSkills
  colorReviewHtml(): Promise<string>
  documentationTree(system: string): Promise<{ tree: Entry[] } | null>
  getComponentPage(system: string, component: string): Promise<Component | null>
  getDocumentationPage(system: string, section: string, example?: string): Promise<Documentation | null>
  searchDocumentationDetailed(
    system: string,
    query: string,
    limit: number,
    offset?: number,
  ): Promise<ReturnType<typeof searchDocuments> | null>
  findContractPages(query: {
    library: string
    component?: string
    revision?: string
    system?: string
  }): Promise<Published[]>
  listLibrarySkills(library: string, revision?: string): Promise<Published>
  compactLibrarySkills(
    library: string,
    revision?: string,
    offset?: number,
    limit?: number,
  ): Promise<Published>
  getLibrarySkill(
    library: string,
    revision: string,
    skill: string,
    resourcePath?: string,
  ): Promise<Published & { sha256: string; resourcePath: string; content: string }>
  componentFile(page: Component, name: string, expected?: string): Promise<string>
}
