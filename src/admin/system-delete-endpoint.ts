import {APIError, headersWithCors, type Endpoint} from 'payload'
import {isAdministrator} from '../access/permissions'
import {deleteDesignSystem} from '../access/system-deletion'

/** Explicit, transactional system removal. The slug is the confirmation, never the display name. */
export const systemDeleteEndpoint: Endpoint = {
  path: '/:id/delete',
  method: 'post',
  handler: async req => {
    if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
    if (!isAdministrator(req.user)) throw new APIError('Nur Arve-Administratoren dürfen ein Design-System löschen.', 403)
    const id = Number(req.routeParams?.id)
    if (!Number.isInteger(id) || id <= 0) throw new APIError('Ungültige System-ID.', 400)
    let body: any
    try { body = await req.json?.() } catch { throw new APIError('Ungültige JSON-Daten.', 400) }
    const transactionID = await req.payload.db.beginTransaction()
    if (!transactionID) throw new APIError('Löschen benötigt eine Datenbanktransaktion.', 500)
    const transactionReq = {...req, transactionID}
    try {
      const result = await deleteDesignSystem(req.payload, id, {
        req: transactionReq,
        actor: req.user.email ?? String(req.user.id),
        confirm: String(body?.confirm ?? ''),
      })
      await req.payload.db.commitTransaction(transactionID)
      return Response.json({ok: true, ...result}, {headers: headersWithCors({headers: new Headers(), req})})
    } catch (error) {
      await req.payload.db.rollbackTransaction(transactionID)
      throw error
    }
  },
}
