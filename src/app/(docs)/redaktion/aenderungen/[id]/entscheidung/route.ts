import { APIError } from 'payload'
import { decide } from '../../../../../../docs/review/decide'
import { editorialSession } from '../../../../../../docs/editorial-preview'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'
import { parseAction } from '../../../../../../docs/review/action'

function problem(message: string, status: number) {
  return Response.json({ message }, { status })
}
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  if (!id) return new Response(null, { status: 404 })
  const origin = request.headers.get('origin')
  if (
    !origin ||
    !/^https?:\/\//.test(origin) ||
    URL.parse(origin)?.host !== request.headers.get('host') ||
    (request.headers.get('sec-fetch-site') && request.headers.get('sec-fetch-site') !== 'same-origin') ||
    request.headers.get('content-type')?.split(';')[0] !== 'application/json'
  )
    return new Response(null, { status: 403 })
  const session = await editorialSession(request.headers)
  if (!session) return problem('Bitte erneut im CMS anmelden.', 403)
  const input = parseAction(await request.json().catch(() => null))
  if (!input) return problem('Bitte die Entscheidung und den Hinweis prüfen.', 400)
  try {
    await decide(session, id, input, request.headers)
    return Response.json({ action: input.action })
  } catch (e) {
    if (e instanceof APIError && e.status >= 400 && e.status < 500) return problem(e.message, e.status)
    session.payload.logger.error({ err: e, msg: 'Redaktionelle Entscheidung fehlgeschlagen' })
    return problem('Die Entscheidung konnte nicht gespeichert werden. Bitte im Editor prüfen.', 500)
  }
}
