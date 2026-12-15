import { metric, within } from './type-spacing-data'
export type SpacingMode = { label: string; paddingRem: number }
export type SpacingRow = {
  label: string
  value: string
  topic?: string | null
  help?: string | null
  longHelp?: string | null
}
type Common = {
  title: string
  description?: string | null
  revision: string
  referencePx: number
  items: SpacingRow[]
}
export type Relations = Common & {
  blockType: 'spacingRelations'
  modes: (SpacingMode & {
    relatedRem: number
    itemRem: number
    topicRem: number
  })[]
}
export type Inset = Common & {
  blockType: 'spacingInset'
  blockName?: string | null
  modes: SpacingMode[]
  outerRem: number
}
export type Comparison = Relations | Inset
export const measure = (value: number, root: number) =>
  metric(Number((value * root).toFixed(2))) + ' px'
export function comparesWidths(
  block: Comparison,
): block is Relations & { revision: '1.1.0' } {
  return block.blockType === 'spacingRelations' && block.revision === '1.1.0'
}
export function spacingIssue(block: Comparison) {
  const widths = comparesWidths(block)
  if (
    (!widths && block.revision !== '1.0.0') ||
    !within(block.referencePx, 8, 48)
  )
    return 'Version und Bezugsgrösse prüfen.'
  if (
    !Array.isArray(block.modes) ||
    (widths
      ? block.modes.length !== 1
      : block.modes.length < 2 || block.modes.length > 6)
  )
    return widths
      ? 'Für den Breitenvergleich genau eine Abstufung angeben.'
      : 'Zwei bis sechs Varianten angeben.'
  if (
    !Array.isArray(block.items) ||
    block.items.length < 2 ||
    block.items.length > 10 ||
    block.items.some((i) => !i?.label?.trim() || !i.value?.trim())
  )
    return 'Zwei bis zehn beschriftete Angaben ausfüllen.'
  if (
    block.modes.some((m) => !m?.label?.trim() || !within(m.paddingRem, 0, 8)) ||
    new Set(block.modes.map((m) => m.label.trim())).size !== block.modes.length
  )
    return 'Varianten eindeutig benennen und Innenabstände prüfen.'
  if (block.blockType === 'spacingInset') {
    if (
      !within(block.outerRem, 0, 8) ||
      new Set(block.modes.map((m) => m.paddingRem)).size < 2
    )
      return 'Mindestens zwei Innenabstände und einen festen Aussenabstand angeben.'
  } else {
    if (
      !block.items[0].topic?.trim() ||
      block.items.filter((i) => i.topic?.trim()).length < 2
    )
      return 'Die erste Angabe und mindestens eine weitere beginnen ein Thema.'
    if (
      block.modes.some(
        (m) =>
          ![m.relatedRem, m.itemRem, m.topicRem].every((v) => within(v, 0, 8)),
      )
    )
      return 'Abstände zwischen 0 und 8 rem angeben.'
    if (
      !widths &&
      new Set(
        block.modes.map((m) => [m.relatedRem, m.itemRem, m.topicRem].join('/')),
      ).size < 2
    )
      return 'Unterschiedliche Abstufungen angeben.'
  }
}
export function spacingText(b: Comparison) {
  const lines = [b.title, b.description]
  if (!spacingIssue(b)) {
    lines.push('Bezug: ' + b.referencePx + ' px pro rem')
    if(b.blockType==='spacingInset'&&b.blockName==='stack-space')lines.push('Fester Abstand zwischen den Abschnitten. Übriger Platz folgt nach dem letzten Abschnitt.')
    if (comparesWidths(b))
      lines.push(
        'Zwei Breiten mit derselben Abstufung. Die breitere Ansicht zeigt den zusätzlichen Freiraum auf beiden Seiten des Formulars.',
      )
    if (b.blockType === 'spacingInset')
      lines.push('Zwischen Flächen: ' + metric(b.outerRem) + ' rem')
    else
      for (const m of b.modes)
        lines.push(
          m.label +
            ' · innerhalb einer Angabe, zwischen Angaben und Themen: ' +
            [m.relatedRem, m.itemRem, m.topicRem].map(metric).join(' / ') +
            ' rem',
        )
    for (const m of b.modes)
      lines.push(m.label + ' · Innenabstand ' + metric(m.paddingRem) + ' rem')
    for (const r of b.items)
      lines.push(
        [r.topic, r.label, r.value, r.help, r.longHelp]
          .filter(Boolean)
          .join(' · '),
      )
  }
  return lines.filter(Boolean).join('\n')
}
