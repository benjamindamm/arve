import { editorialSession } from '../../../../../../docs/editorial-preview'
import { currentReview } from '../../../../../../docs/review/data'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  const session = id && (await editorialSession(request.headers))
  const detail = session && id && (await currentReview(session, id))
  return detail ? Response.json({ stamp: detail.stamp }) : new Response(null, { status: 404 })
}
