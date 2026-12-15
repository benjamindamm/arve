import { editorialSession } from '../../../../../../docs/editorial-preview'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'
import { nextApproval } from '../../../../../../docs/review/next-approval'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  const session = id && (await editorialSession(request.headers))
  const next = id && session ? await nextApproval(session, id) : undefined
  const headers = { 'Cache-Control': 'private, no-store' }
  return next === undefined
    ? new Response(null, { status: 404, headers })
    : Response.json({ next }, { headers })
}
