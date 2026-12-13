import { commitTransaction, createLocalReq, initTransaction, killTransaction, APIError } from 'payload'
import { transactionLock } from '../../../../../../access/transaction-lock'
import { contentHash } from '../../../../../../access/publication'
import { editorialSession } from '../../../../../../docs/editorial-preview'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'
import { reviewData } from '../../../../../../docs/review/data'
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
  const { payload, user } = session
  const req = await createLocalReq({ user }, payload)
  try {
    if (!(await initTransaction(req))) throw Error('Missing transaction')
    // Use the same document lock as capturePublicationIntent before re-reading the pair.
    await transactionLock(req, 198735, id)
    const detail = (await reviewData(request.headers, id))?.detail
    const common = { collection: 'pages', id, depth: 0, user, overrideAccess: false, req } as const
    const page = await payload.findByID({ ...common, draft: true, disableErrors: true })
    if (
      !detail?.draft ||
      detail.row.stamp !== input.stamp ||
      page?._status !== 'draft' ||
      page.updatedAt !== detail.draft.date
    )
      throw new APIError('Die Fassung hat sich geändert. Bitte neu laden und erneut vergleichen.', 409)
    const hash = contentHash('pages', page)
    if (input.action === 'clarify') {
      await payload.update({
        ...common,
        draft: true,
        data: { _status: 'draft', editorialStatus: 'clarify', editorialNote: input.note },
      })
    } else {
      const reviewed =
        page.editorialStatus === 'checked' && page.publication?.reviewedHash === hash
          ? page
          : await payload.update({
              ...common,
              draft: true,
              data: { _status: 'draft', editorialStatus: 'checked' },
            })
      if (reviewed.editorialStatus !== 'checked' || reviewed.publication?.reviewedHash !== hash)
        throw new APIError(
          'Freigabe nicht möglich. Den Entwurf bitte im Editor prüfen und erneut speichern.',
          409,
        )
      if (input.action === 'publish') {
        const result = await payload.update({ ...common, draft: false, data: { _status: 'published' } })
        if (result._status !== 'published' || contentHash('pages', result) !== hash)
          throw new APIError('Die Fassung stimmt nicht mehr überein. Bitte erneut prüfen.', 409)
      }
    }
    await commitTransaction(req)
    return Response.json({ action: input.action })
  } catch (e) {
    await killTransaction(req)
    if (e instanceof APIError && e.status >= 400 && e.status < 500) return problem(e.message, e.status)
    payload.logger.error({ err: e, msg: 'Redaktionelle Entscheidung fehlgeschlagen' })
    return problem('Die Entscheidung konnte nicht gespeichert werden. Bitte im Editor prüfen.', 500)
  }
}
