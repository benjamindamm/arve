import { fingerprint } from '../../src/editorial/evidence'
import { widths, type Target, type Entry, type Finding, type Index } from '../../src/editorial/continuity'
import assert from 'node:assert/strict'

export type Row = {
  target: Target
  mismatch?: boolean
  versionMismatch?: boolean
  checked: boolean
  route: string
  group: string
  source: string
  dependencies: Record<string, string>
  missing: string[]
  approver?: number
  evidence?: { event: number; actor: number; version: number; time: string }
}
export type Inventory = {
  schema: 1
  build: string
  artifact: string
  payload: string
  snapshot: string
  rows: Row[]
}
export type View = {
  width: number
  image: string
  semantics: string
  geometry: string
  keyboard: string
  region: string
}
// Dependencies are kept separately so a complete rebuild can verify incremental work.
export function reverseIndex(rows: Row[]) {
  const index = new Map<string, Set<string>>()
  for (const row of rows) {
    for (const name of Object.keys(row.dependencies)) {
      const dependency = row.target.system + ':' + name
      if (!index.has(dependency)) index.set(dependency, new Set())
      index.get(dependency)!.add(key(row))
    }
  }
  return Object.fromEntries([...index].map(([dependency, keys]) => [dependency, [...keys].sort()]))
}
export type Capture = { environment: string; views: View[]; error?: string }
export type Bundle = {
  inventory: Inventory
  dependencies?: Record<string, string[]>
  captures: Record<string, Capture>
}
export type Attestation = {
  actor: number
  version: number
  time: string
  event: number
  reference: string
  human: boolean
  authorized: boolean
  notRevoked: boolean
  fourEyesVerified: boolean
  archive: string
}
export const digestPattern = /^[a-f0-9]{64}$/
export const key = (r: Row) => fingerprint(r.target)
export function compareViews(a: Capture | undefined, b: Capture | undefined) {
  const reasons: string[] = []
  const findings: Finding[] = []
  if (
    !a ||
    !b ||
    a.error ||
    b.error ||
    !digestPattern.test(a.environment) ||
    a.environment !== b.environment ||
    a.views.length !== widths.length ||
    b.views.length !== widths.length
  )
    return {
      state: 'unknown' as const,
      reasons: [a?.error || b?.error || 'Vergleichsgrundlage fehlt'],
      findings,
    }
  for (const width of widths) {
    const old = a.views.filter((v) => v.width === width),
      current = b.views.filter((v) => v.width === width)
    const x = old[0],
      y = current[0]
    if (
      old.length !== 1 ||
      current.length !== 1 ||
      [x, y].some((v) => ![v.image, v.semantics, v.geometry, v.keyboard].every((h) => digestPattern.test(h)))
    )
      return {
        state: 'unknown' as const,
        reasons: ['Unvollständiger Vergleich bei ' + width + ' px'],
        findings: [],
      }
    const changes = [
      x.semantics !== y.semantics ? 'Text, Link oder zugänglicher Name' : '',
      x.keyboard !== y.keyboard ? 'Tastaturbedienung' : '',
      x.geometry !== y.geometry ? 'Layout' : '',
      x.image !== y.image ? 'Bild' : '',
    ].filter(Boolean)
    if (changes.length) {
      const reason = (y.region || 'Seite') + ' · ' + width + ' px · ' + changes.join(', ')
      reasons.push(reason)
      findings.push({ width, reason, before: x.image, after: y.image })
    }
  }
  return { state: findings.length ? ('changed' as const) : ('equal' as const), reasons, findings }
}
export function plan(
  before: Bundle | undefined,
  after: Bundle,
  archive: Record<string, Attestation> = {},
  run: string,
) {
  const inventory = after.inventory
  assert(
    inventory.schema === 1 &&
      digestPattern.test(inventory.snapshot) &&
      digestPattern.test(inventory.artifact) &&
      run,
  )
  if (before)
    assert(
      before.inventory.schema === 1 &&
        before.inventory.snapshot === inventory.snapshot &&
        digestPattern.test(before.inventory.artifact),
      'Sicherungen stimmen nicht überein',
    )
  const rows = inventory.rows.filter((r) => r.checked)
  const entries: Index['entries'] = {}
  const cases = rows.map((row) => {
    const t = row.target,
      k = key(row)
    assert(t.build === inventory.build && t.version && t.system && t.id)
    const prior = before?.inventory.rows.filter(
      (r) => r.checked && r.target.id === t.id && r.target.system === t.system && r.source === row.source,
    )
    const old = prior?.length === 1 ? prior[0] : undefined
    const ref = old && before?.captures[key(old)]
    const reference = old && ref ? fingerprint([before!.inventory.artifact, old, ref]) : ''
    const info = {
      id: t.id,
      system: t.system,
      key: k,
      group: row.group,
      version: t.version,
      evidence: row.evidence,
      reference: reference || undefined,
      reasons: [
        ...row.missing,
        ...(row.versionMismatch ? ['Ereignis und Version widersprechen sich'] : []),
        ...(!row.evidence && t.historical ? ['Kein eindeutiger Entscheidungsbeleg'] : []),
        ...(!ref ? ['Historische Ausgabe fehlt'] : []),
      ],
    }
    if (row.mismatch || old?.mismatch)
      return { ...info, status: 'Ausgabe geändert', reasons: ['Freigegebener Inhalt weicht ab'] }
    if (row.versionMismatch) return { ...info, status: 'Entscheidung ungeklärt' }
    const att = archive[k]
    if (
      t.historical &&
      (!row.evidence ||
        !att ||
        att.human !== true ||
        att.authorized !== true ||
        att.notRevoked !== true ||
        att.fourEyesVerified !== true ||
        !att.archive?.trim() ||
        att.event !== row.evidence.event ||
        att.version !== row.evidence.version ||
        att.actor !== row.evidence.actor ||
        att.time !== row.evidence.time)
    )
      return { ...info, status: 'Entscheidung ungeklärt' }
    if (
      !old ||
      !ref ||
      !reference ||
      old.target.build !== before?.inventory.build ||
      old.target.decision !== t.decision ||
      old.target.content !== t.content ||
      old.target.version !== t.version ||
      row.missing.length ||
      old.missing.length ||
      (t.historical
        ? att.reference !== reference
        : !row.approver || t.original !== fingerprint([old.target.output, old.target.revision]))
    )
      return { ...info, status: 'Ausgabe ungeklärt' }
    const result = compareViews(ref, after.captures[k])
    const entry: Entry = {
      ...result,
      reference,
      target: t,
      run,
      approver: t.historical ? att.actor : row.approver!,
      event: t.historical ? att.event : undefined,
    }
    entries[k] = entry
    return {
      ...info,
      reasons: result.reasons,
      status:
        result.state === 'equal'
          ? 'übernehmbar'
          : result.state === 'changed'
            ? 'Ausgabe geändert'
            : 'Ausgabe ungeklärt',
    }
  })
  assert(new Set(cases.map((c) => c.key)).size === cases.length)
  return {
    schema: 1 as const,
    run,
    build: inventory.build,
    artifact: inventory.artifact,
    snapshot: inventory.snapshot,
    reference: before?.inventory.artifact,
    cases,
    excluded: inventory.rows.length - rows.length,
    entries,
  }
}
