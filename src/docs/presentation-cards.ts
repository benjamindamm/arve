import {pagePath} from './systems'

export type PresentationCardLink = {id: string; section?: string; title: string; summary?: string | null; preview: string; href: string}

/** Resolve explicit presentation cards against one system's published pages. */
export function resolvePresentationCards(content: readonly any[] | null | undefined, pages: readonly any[], system: string): PresentationCardLink[] {
  return (content ?? []).flatMap((block: any) => {
    if (block.blockType !== 'presentationCard' || !block.pageSlug) return []
    const target = pages.find(candidate => candidate.slug === block.pageSlug)
    if (!target) return []
    return [{
      id: block.blockId || block.id || block.pageSlug,
      section: block.blockName ?? undefined,
      title: block.title ?? target.title,
      summary: block.summary ?? null,
      preview: block.preview ?? 'palette',
      href: pagePath(system, target, pages as any),
    }]
  })
}
