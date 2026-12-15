import { hasSystemRole } from '../../../../../editorial/roles'
import { editorialSession } from '../../../../../docs/editorial-preview'
import { editorialPageId, type EditorialActions } from '../../../../../docs/editorial-preview-paths'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  if (!id) return new Response(null, { status: 404 })
  const session = await editorialSession(request.headers)
  if (!session) return new Response(null, { status: 404 })
  const { payload, user } = session
  const page = await payload.findByID({ collection: 'pages', id, user, overrideAccess: false,
    draft: true, depth: 0, disableErrors: true, select: { _status: true,designSystem:true },
  })
  if (!page||!hasSystemRole(user,page.designSystem,'author')) return new Response(null, { status: 404 })
  return Response.json({
    editHref: `${payload.config.routes.admin}/collections/pages/${id}`,
    hasDraft: page._status === 'draft',
  } satisfies EditorialActions)
}
