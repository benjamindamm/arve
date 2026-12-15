import type { Page } from '../../payload-types'
import { hasSystemRole, relationID } from '../../editorial/roles'
import type { Session } from './data'

export type Approval = { id: number; title: string; system: string; remaining: number }

type Candidate = Pick<Page, 'id' | 'title' | 'designSystem' | '_status' | 'editorialStatus'>

// Keep dashboard order within a system. Recheck the latest revision returned by
// Payload because the draft query can also match an older page version.
export function pickApproval(
  pages: Candidate[],
  systems: Map<number, string>,
  current: number,
  preferred: number,
): Approval | null {
  const queue = pages.flatMap((page) => {
    const id = relationID(page.designSystem)
    const system = id && systems.get(id)
    if (!system || page.id === current || page._status !== 'draft' || page.editorialStatus !== 'review')
      return []
    return [{ id: page.id, title: page.title, system, preferred: id === preferred }]
  })
  const next = queue.find((item) => item.preferred) ?? queue[0]
  return next ? { id: next.id, title: next.title, system: next.system, remaining: queue.length } : null
}

export async function nextApproval({ payload, user }: Session, current: number) {
  if (user.accountKind !== 'human') return undefined
  const read = { user, overrideAccess: false, depth: 0 } as const
  const page = await payload.findByID({
    ...read,
    collection: 'pages',
    id: current,
    draft: true,
    disableErrors: true,
    select: { designSystem: true },
  })
  const preferred = relationID(page?.designSystem)
  if (!preferred || !hasSystemRole(user, preferred, 'publisher')) return undefined
  const visible = await payload.find({
    ...read,
    collection: 'design-systems',
    pagination: false,
    select: { name: true },
  })
  const systems = new Map(
    visible.docs.filter((s) => hasSystemRole(user, s.id, 'publisher')).map((s) => [s.id, s.name]),
  )
  if (!systems.has(preferred)) return undefined
  const pages = await payload.find({
    ...read,
    collection: 'pages',
    draft: true,
    pagination: false,
    sort: ['-updatedAt', 'id'],
    where: {
      designSystem: { in: [...systems.keys()] },
      _status: { equals: 'draft' },
      editorialStatus: { equals: 'review' },
    },
    select: { title: true, designSystem: true, _status: true, editorialStatus: true },
  })
  return pickApproval(pages.docs, systems, current, preferred)
}
