export const referenceSystemChoices = ['none', 'shadcn', 'bootstrap', 'both'] as const
export type ReferenceSystemChoice = typeof referenceSystemChoices[number]

/**
 * Runtime selection for the first start: `none`, `both`, or a comma-separated
 * list of system slugs present in the snapshot. Without the variable the
 * historic `ARVE_BOOTSTRAP_REFERENCE` switch stays authoritative, so upgrades
 * do not silently add a second system.
 */
export function resolveReferenceSystems(raw: string | undefined, legacy: string | undefined, available: string[]): string[] {
  const value = raw?.trim() ?? ''
  if (value) {
    if (value === 'none') return []
    if (value === 'both') return [...available]
    const requested = [...new Set(value.split(',').map(part => part.trim()).filter(Boolean))]
    if (!requested.length) throw new Error('ARVE_REFERENCE_SYSTEMS: keine Systemkennung angegeben.')
    for (const slug of requested) if (!available.includes(slug)) throw new Error(`ARVE_REFERENCE_SYSTEMS: ${slug} ist nicht im Referenzbestand (${available.join(', ') || 'leer'}).`)
    return requested
  }
  if (legacy === '0') return []
  return available.filter(slug => slug === 'shadcn')
}
