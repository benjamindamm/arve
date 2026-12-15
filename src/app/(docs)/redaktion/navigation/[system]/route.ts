import { hasSystemRole } from '../../../../../editorial/roles'
import { editorialSession } from '../../../../../docs/editorial-preview'
import type { EditorialNavigation, EditorialNavigationEntry, EditorialOverviewCard } from '../../../../../docs/editorial-navigation'
import { draftPreviewHref, editorialPageId } from '../../../../../docs/editorial-preview-paths'
import { pagePath, relationId, sectionSlug } from '../../../../../docs/systems'

const headers = {'Cache-Control': 'private, no-store'}

export async function GET(request: Request, {params}: {params: Promise<{system: string}>}) {
  const session = await editorialSession(request.headers)
  if (!session) return new Response(null, {status: 404, headers})
  const {system} = await params
  const {payload, user} = session
  const access = {user, overrideAccess: false, depth: 0} as const
  const {docs: [designSystem]} = await payload.find({
    collection: 'design-systems', where: {slug: {equals: system}}, limit: 1, ...access,
  })
  if (!designSystem||!hasSystemRole(user,designSystem.id,'author')) return new Response(null, {status: 404, headers})

  const sort = ['order', 'title']
  const pages = {collection: 'pages', pagination: false, sort, ...access} as const
  const select = {id: true, parent: true, title: true, slug: true, pathMode: true, structureRole: true, component: true, _status: true} as const
  const [published, latest] = await Promise.all([
    payload.find({...pages, select, draft: false, where: {and: [{designSystem: {equals: designSystem.id}}, {_status: {equals: 'published'}}]}}),
    payload.find({...pages, select, draft: true, where: {designSystem: {equals: designSystem.id}}}),
  ])
  const publicPages = new Map(published.docs.map(page => [page.id, page]))
  const home = relationId(designSystem.home)
  const unpublished = latest.docs.filter(page => page._status === 'draft' && !publicPages.has(page.id) && page.id !== home)
  const draftPaths = new Map(unpublished.map(page => [page.id, draftPreviewHref(page.id)]))
  const entries: EditorialNavigationEntry[] = unpublished.map(page => {
    const parentId = relationId(page.parent)
    const parent = parentId && parentId !== home ? publicPages.get(parentId) : undefined
    return {
      entry: { slug: sectionSlug(system, page.slug), title: page.title, path: draftPreviewHref(page.id), kind: page.component ? 'component' : 'section', draft: true },
      parentPath: parent
        ? pagePath(system, parent, published.docs)
        : parentId ? draftPaths.get(parentId) : undefined,
    }
  })
  const overviewId = editorialPageId(new URL(request.url).searchParams.get('uebersicht') ?? '')
  const cards: EditorialOverviewCard[] = []
  if (overviewId && unpublished.length && publicPages.has(overviewId)) {
    const overview = await payload.findByID({collection: 'pages', id: overviewId, draft: true, disableErrors: true,
      select: {presentation: true, content: true}, ...access})
    if (overview?.presentation?.key === 'arve.foundations-overview') {
      const targets = new Map(unpublished.map(page => [page.slug, page]))
      const blocks = overview.content?.filter(block => block.blockType === 'presentationCard') ?? []
      for (const [position, block] of blocks.entries()) {
        const target = targets.get(block.pageSlug)
        if (target) cards.push({id: (block as any).blockId || block.id || block.pageSlug, title: block.title, summary: block.summary,
          preview: block.preview, href: draftPreviewHref(target.id), position})
      }
    }
  }
  return Response.json({entries, cards} satisfies EditorialNavigation, {headers})
}
