import { preferenceKey, type Decision } from './model'
import type { Session } from './data'

function valid(v: any): v is Decision {
  return (
    ['Geprüft', 'Klären'].includes(v?.status) &&
    typeof v.stamp === 'string' &&
    typeof v.note === 'string' &&
    typeof v.date === 'string' &&
    Number.isFinite(Date.parse(v.date)) &&
    Array.isArray(v.evidence) &&
    v.evidence.every(
      (e: any) =>
        Array.isArray(e?.items) &&
        e.items.every((i: unknown) => typeof i === 'string') &&
        Array.isArray(e.states),
    )
  )
}

export async function reviewNotes({ payload, user }: Session, id?: number) {
  const { docs } = await payload.find({
    user,
    overrideAccess: false,
    depth: 0,
    pagination: false,
    collection: 'payload-preferences',
    where: { key: id ? { equals: preferenceKey(id) } : { like: 'arve-review-' } },
  })
  const notes = new Map<string, Decision>()
  for (const { key, value } of docs) if (key && valid(value)) notes.set(key, value)
  return notes
}
