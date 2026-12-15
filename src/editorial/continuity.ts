import { fingerprint } from './evidence'
import { contentHash } from './publication'
import { relationID } from './roles'

export const widths = [320, 390, 768, 1024, 1440] as const
export type Output = { hash: string; dependencies: Record<string, string>; unresolved: string[] }
export type Target = {
  id: number
  system: number
  version: string
  content: string
  decision: string
  revision: string
  build: string
  output: string
  original?: string
  historical: boolean
}
export type Finding = { width: number; reason: string; before: string; after: string; diff?: string }
export type Entry = {
  target: Target
  reference: string
  event?: number
  approver: number
  run: string
  state: 'equal' | 'changed' | 'unknown' | 'pending'
  reasons: string[]
  findings: Finding[]
}
export type Index = { schema: 1; entries: Record<string, Entry> }
export interface ContinuityStore {
  read(): Promise<Index | undefined>
}

export function target(page: any, output: Output, revision: string): Target {
  const pub = page.publication
  const proof = pub?.proof
  const content = contentHash('pages', page)
  const human = proof?.approverKind === 'human' && !!proof.approverID && !!proof.output?.hash
  return {
    id: page.id,
    system: relationID(page.designSystem)!,
    version: page.updatedAt,
    content,
    decision: fingerprint([
      page._status,
      page.editorialStatus,
      pub?.reviewedAt,
      pub?.reviewedBy,
      pub?.reviewedHash,
      proof,
    ]),
    revision,
    build: output.dependencies.build,
    output: output.hash,
    historical: !human,
    original: human ? fingerprint([proof.output.hash, proof.systemRevision]) : undefined,
  }
}
export function pageCheck(
  page: any,
  output: Output,
  revision: string,
  index?: Index,
): { valid: boolean; message?: string; group?: string; entry?: Entry } {
  const pub = page.publication
  const proof = pub?.proof
  const t = target(page, output, revision)
  const key = fingerprint(t)
  const entry = index?.entries[key]
  const reason = (message: string, group: 'Bestand' | 'Technik' | 'Änderung') => ({
    valid: false,
    group,
    message,
    entry: undefined as Entry | undefined,
  })
  if (output.unresolved.length) return reason(output.unresolved.join(' · '), 'Technik')
  if (pub?.reviewedHash && pub.reviewedHash !== t.content) return reason('Inhalt geändert', 'Änderung')
  if (
    entry &&
    fingerprint(entry.target) === key &&
    entry.approver > 0 &&
    entry.reference &&
    entry.run &&
    (t.historical ? !!entry.event : entry.approver === proof.approverID && pub.reviewedHash === t.content)
  ) {
    if (entry.state === 'equal' && !entry.reasons.length && !entry.findings.length)
      return { valid: true, entry }
    if (entry.state === 'changed')
      return { ...reason(entry.reasons.join(' · ') || 'Ausgabe geändert', 'Änderung'), entry }
    return reason(
      entry.state === 'pending' ? 'Vergleich läuft' : entry.reasons.join(' · ') || 'Nachweis fehlt',
      'Technik',
    )
  }
  if (
    !t.historical &&
    pub?.reviewedHash === t.content &&
    proof.output.hash === output.hash &&
    proof.systemRevision === revision
  )
    return { valid: true }
  if (t.historical)
    return reason(
      pub?.reviewedHash ? 'Historische Ausgabe ungeklärt' : 'Frühere Entscheidung ungeklärt',
      'Bestand',
    )
  return reason('Ausgabenachweis fehlt', 'Technik')
}
