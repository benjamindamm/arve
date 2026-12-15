export const motionKinds = [
  'motionRoles',
  'motionDuration',
  'motionCurves',
] as const
export type Kind = (typeof motionKinds)[number]
export type Curve = {
  startX: number
  startY: number
  endX: number
  endY: number
}
export type Role = {
  label: string
  trigger: string
  before: string
  after: string
  meaning: string
  reduced: string
}
type Header = { title: string; alternativeText: string; revision: string }
export type Roles = Header & { blockType: 'motionRoles'; blockName?: string | null; samples: Role[] }
export type Timing = Header & { slowFactor: number } & (
    | ({
        blockType: 'motionDuration'
        samples: { label: string; duration: number }[]
      } & Curve)
    | {
        blockType: 'motionCurves'
        duration: number
        samples: ({ label: string } & Curve)[]
      }
  )
export type Motion = Roles | Timing
export const axes = ['startX', 'startY', 'endX', 'endY'] as const
export const values = (curve: Curve) => axes.map((key) => curve[key])
export const recipe = (curve: Curve) =>
  'cubic-bezier(' + values(curve).join(', ') + ')'
export const lanes = (b: Timing) =>
  b.blockType === 'motionDuration'
    ? b.samples.map((row) => ({ ...row, curve: b as Curve }))
    : b.samples.map((row) => ({
        label: row.label,
        duration: b.duration,
        curve: row as Curve,
      }))

function text(value: unknown) {
  return typeof value === 'string' && !!value.trim()
}
export function motionIssue(b: Motion) {
  if (b.revision !== '1.0.0') return 'Unbekannte Version der Bewegungsprobe.'
  if (!text(b.title) || !text(b.alternativeText))
    return 'Titel und Textalternative angeben.'
  if (
    !Array.isArray(b.samples) ||
    b.samples.length < 2 ||
    b.samples.length > 10
  )
    return 'Zwei bis zehn Proben angeben.'
  const labels = new Set<string>()
  for (const [i, s] of b.samples.entries()) {
    if (!s || !text(s.label) || labels.has(s.label.trim()))
      return 'Probe ' + (i + 1) + ' eindeutig benennen.'
    labels.add(s.label.trim())
  }
  if (b.blockType === 'motionRoles') {
    for (const [i, r] of b.samples.entries())
      if (![r.trigger, r.before, r.after, r.meaning, r.reduced].every(text))
        return 'Rolle ' + (i + 1) + ' vollständig ausfüllen.'
    return
  }
  if (!Number.isFinite(b.slowFactor) || b.slowFactor < 2 || b.slowFactor > 10)
    return 'Zeitlupenfaktor zwischen 2 und 10 angeben.'
  const distinct = new Set<string | number>()
  for (const [i, { curve, duration }] of lanes(b).entries()) {
    if (!Number.isFinite(duration) || duration < 1)
      return 'Bei Probe ' + (i + 1) + ' eine Dauer ab 1 ms angeben.'
    if (values(curve).some((n) => !Number.isFinite(n) || n < 0 || n > 1))
      return (
        'Probe ' + (i + 1) + ' benötigt vier Kontrollwerte zwischen 0 und 1.'
      )
    distinct.add(
      b.blockType === 'motionDuration'
        ? duration
        : curve.startX === curve.startY && curve.endX === curve.endY
          ? 'linear'
          : recipe(curve),
    )
  }
  if (distinct.size < 2)
    return 'Mindestens zwei unterschiedliche Proben angeben.'
}
export function motionText(b: Motion) {
  const lines = [b.title, b.alternativeText]
  if (!motionIssue(b))
    lines.push(
      ...(b.blockType === 'motionRoles'
        ? b.samples.map((r) =>
            [
              r.label,
              r.trigger,
              r.before + ' → ' + r.after,
              r.meaning,
              'Reduziert: ' + r.reduced,
            ].join(' · '),
          )
        : lanes(b).map((row) =>
            [row.label, row.duration + ' ms', recipe(row.curve)].join(' · '),
          )),
    )
  return lines.join('\n')
}

// Invert x(t) before sampling y(t). The horizontal axis represents elapsed time.
export function progress(curve: Curve, fraction: number) {
  if (fraction <= 0) return 0
  if (fraction >= 1) return 1
  const cubic = (t: number, a: number, b: number) =>
    3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3
  let lo = 0,
    hi = 1
  for (let i = 0; i < 24; i++) {
    const t = (lo + hi) / 2
    if (cubic(t, curve.startX, curve.endX) < fraction) lo = t
    else hi = t
  }
  return cubic((lo + hi) / 2, curve.startY, curve.endY)
}
