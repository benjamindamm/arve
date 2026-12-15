import { createHash } from 'node:crypto'
import { relationID } from './roles'
import { PublicationError } from './publication'

export function fingerprint(value: unknown): string {
  return createHash('sha256')
    .update(
      JSON.stringify(value, (_, v) =>
        v && typeof v === 'object' && !Array.isArray(v)
          ? Object.fromEntries(
              Object.keys(v)
                .sort()
                .filter((k) => v[k] != null)
                .map((k) => [k, v[k]]),
            )
          : v,
      ),
    )
    .digest('hex')
}

export function decisionAuthority(
  actor: any,
  system: number,
  author: number | undefined,
  fourEyes: boolean,
  reason?: string,
) {
  if (actor?.accountKind !== 'human')
    throw new PublicationError(
      'Nur ein bestätigtes menschliches Konto darf freigeben oder veröffentlichen.',
      403,
    )
  if (fourEyes && (!author || author === actor.id)) {
    if (!actor.isAdministrator || !reason?.trim())
      throw new PublicationError('Eine zweite Person muss diese Fassung prüfen.', 403)
    return reason.trim()
  }
}

export function assignment(user: any, system: number): string | undefined {
  const member = user?.memberships?.find((m: any) => relationID(m.designSystem) === system)
  return member?.assignment?.trim() || undefined
}

export function requireRevision(actual: string, expected: unknown) {
  if (!expected || expected !== actual)
    throw new PublicationError(
      'Die Ausgangsfassung fehlt oder ist veraltet. Eingaben behalten und mit der aktuellen Fassung vergleichen.',
      409,
    )
}
