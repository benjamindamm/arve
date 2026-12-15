import { contentHash, PublicationError, type Kind } from './publication'
import { relationID } from './roles'
import { requireRevision } from './evidence'

export interface EditorialSession {
  id: number
  accountKind?: string | null
}
type Document = Record<string, unknown>
export interface Versions {
  latest(kind: Kind, id: number): Promise<{ id: number; parent: unknown; version: Document }[]>
}
export async function verifyWrite(store: Versions, kind: Kind, doc: Document) {
  const rows = await store.latest(kind, Number(doc.id))
  const row = rows[0],
    stored = row?.version
  if (
    rows.length !== 1 ||
    !row?.id ||
    !stored?.updatedAt ||
    stored._status !== doc._status ||
    stored.updatedAt !== doc.updatedAt ||
    relationID(row.parent) !== Number(doc.id) ||
    contentHash(kind, stored) !== contentHash(kind, doc)
  )
    throw new PublicationError('Versionsnachweis konnte nicht angelegt werden.', 500)
  return { versionID: row.id, stored }
}
export interface DraftStore<T> {
  read(): Promise<{ updatedAt: string }>
  save(data: Record<string, unknown>): Promise<T>
}
export async function saveDraft<T>(store: DraftStore<T>, expected: unknown, data: Document) {
  requireRevision((await store.read()).updatedAt, expected)
  return store.save({ ...data, _status: 'draft', expectedRevision: expected })
}
export async function placeDraft<T>(
  store: DraftStore<T>,
  expected: unknown,
  parent: number | null,
  order: number,
) {
  if (!Number.isFinite(order)) throw new PublicationError('Ungültige Reihenfolge.', 400)
  return saveDraft(store, expected, { parent, order })
}
export async function restoreDraft<T>(
  session: EditorialSession | null,
  id: number,
  restore: (id: number, draft: true) => Promise<T>,
) {
  if (!session?.id) throw new PublicationError('Anmeldung erforderlich.', 403)
  if (!Number.isSafeInteger(id) || id < 1) throw new PublicationError('Ungültige Versions-ID.', 400)
  return restore(id, true)
}
export interface EventStore<T> {
  append(event: T): Promise<unknown>
}
export async function appendEvent<T extends { versionID: number; contentHash: string }>(
  store: EventStore<T>,
  event: T,
) {
  if (!event.versionID || !event.contentHash)
    throw new PublicationError('Ereignis ohne Versionsnachweis.', 500)
  await store.append(event)
}
