export const referenceSystemChoices = ['none', 'shadcn'] as const
export type ReferenceSystemChoice = typeof referenceSystemChoices[number]

/**
 * Select one or more slugs from the supplied snapshot. "both" remains an
 * alias for all available systems in existing installations. Without an
 * explicit selection the original setup switch still applies.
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
