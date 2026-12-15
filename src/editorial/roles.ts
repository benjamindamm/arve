export const systemRoles = [
  { value: 'reader', label: 'Leser' },
  { value: 'author', label: 'Autor' },
  { value: 'publisher', label: 'Herausgeber' },
] as const
export type SystemRole = (typeof systemRoles)[number]['value']
const rank: Record<SystemRole, number> = { reader: 0, author: 1, publisher: 2 }
export function relationID(value: any): number | undefined {
  const id = typeof value === 'object' && value ? value.id : value
  return typeof id === 'number' ? id : undefined
}
export function isAdministrator(user: any): boolean {
  return user?.collection === 'users' && user.isAdministrator === true && user.accountKind !== 'agent'
}
export function systemIDs(user: any, minimum: SystemRole): number[] {
  if (!user || user.collection !== 'users') return []
  if (minimum === 'publisher' && user.accountKind === 'agent') return []
  return [
    ...new Set<number>(
      (user.memberships ?? [])
        .filter(
          (m: any) =>
            (minimum !== 'author' || user.accountKind !== 'agent' || !!m.assignment?.trim()) &&
            m.role in rank &&
            rank[m.role as SystemRole] >= rank[minimum],
        )
        .map((m: any) => relationID(m.designSystem))
        .filter((id: any) => typeof id === 'number'),
    ),
  ]
}
export function hasSystemRole(user: any, system: any, minimum: SystemRole) {
  const id = relationID(system)
  return isAdministrator(user) || (id !== undefined && systemIDs(user, minimum).includes(id))
}
