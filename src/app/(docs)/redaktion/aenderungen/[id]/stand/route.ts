import { reviewData } from '../../../../../../docs/review/data'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  const detail = id && (await reviewData(request.headers, id))?.detail
  return detail ? Response.json({ stamp: detail.row.stamp }) : new Response(null, { status: 404 })
}
