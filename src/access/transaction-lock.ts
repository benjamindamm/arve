import { sql } from '@payloadcms/db-postgres'
import { APIError, type PayloadRequest } from 'payload'
/** Serialize changes before reading authority/content. The lock ends with Payload's transaction. */
export async function transactionLock(req: PayloadRequest, namespace: number, key: number, shared = false) {
  const id = await req.transactionID
  const transaction =
    id &&
    (req.payload.db.sessions?.[String(id)]?.db as
      { execute: (query: unknown) => Promise<unknown> } | undefined)
  if (!transaction || typeof transaction.execute !== 'function')
    throw new APIError('Diese Änderung benötigt eine Datenbanktransaktion.', 500)
  await transaction.execute(
    shared
      ? sql`select pg_advisory_xact_lock_shared(${namespace}, ${key})`
      : sql`select pg_advisory_xact_lock(${namespace}, ${key})`,
  )
}

/** Always acquire the hierarchy first, including callers that already own a transaction. */
export async function lockPages(req: PayloadRequest, id: number, contentOnly = false) {
  const system = (
    await req.payload.findByID({
      req,
      collection: 'pages',
      id,
      depth: 0,
      draft: true,
      overrideAccess: true,
      select: { designSystem: true },
    })
  ).designSystem
  const owner = typeof system === 'number' ? system : system?.id
  if (!owner) throw new APIError('Das Design-System fehlt.', 400)
  if (!contentOnly) return lockSystemPages(req, owner, id)
  await transactionLock(req, 198739, 1, true)
  await transactionLock(req, 198738, owner, true)
  await transactionLock(req, 198735, id)
}

export async function lockSystemPages(req: PayloadRequest, system: number | undefined, ...ids: number[]) {
  if (!system) throw new APIError('Das Design-System fehlt.', 400)
  await transactionLock(req, 198739, 1, true)
  await transactionLock(req, 198738, system)
  for (const id of [...new Set(ids)].sort((a, b) => a - b)) {
    await transactionLock(req, 198735, id)
  }
}
