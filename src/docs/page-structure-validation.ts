import {pageStructures, structureFor, universalSection} from './page-structure'

export type StructureReview = {errors: string[]; warnings: string[]}

const text = (value: unknown) => typeof value === 'string' && value.trim().length > 0
const hasValues = (group: unknown) => Boolean(group && typeof group === 'object' && Object.values(group).some(value => typeof value === 'string' ? value.trim() : value != null))

/** The section keys a page of this type may bind blocks and template values to. */
export function allowedSectionKeys(pageType: string | null | undefined) {
  const structure = structureFor(pageType)
  return new Set(structure ? [...structure.sections.map(section => section.key), universalSection.key] : [])
}

/**
 * Enforced before publication. Unknown types, foreign template groups, unknown
 * sections and blocks bound to a foreign section are rejected; empty is valid.
 */
export function validatePageStructure(page: {pageType?: string | null; template?: unknown; content?: any[]}): StructureReview {
  const errors: string[] = []
  if (!page.pageType) errors.push('Seitentyp fehlt.')
  const structure = structureFor(page.pageType)
  if (!structure) {
    if (page.pageType) errors.push('Unbekannter Seitentyp: ' + page.pageType)
    return {errors, warnings: []}
  }
  const allowed = allowedSectionKeys(page.pageType)
  const values = (page.template ?? {}) as Record<string, any>
  for (const [key, group] of Object.entries(values)) {
    if (key === 'notes') continue
    if (!pageStructures.some(candidate => candidate.key === key)) {
      errors.push('Unbekannter Abschnittsbereich: ' + key)
      continue
    }
    if (key !== structure.key && hasValues(group)) errors.push(`Abschnittsbereich ${key} gehört nicht zum Seitentyp ${page.pageType}.`)
  }
  const group = (values[structure.key] ?? {}) as Record<string, unknown>
  for (const key of Object.keys(group)) if (!allowed.has(key) && hasValues({[key]: group[key]})) errors.push('Unbekannter Abschnitt: ' + key)
  for (const [index, block] of (page.content ?? []).entries()) {
    const key = block?.sectionKey
    if (typeof key === 'string' && key && !allowed.has(key)) errors.push(`Inhaltsblock ${index + 1} verweist auf unbekannten Abschnitt ${key}.`)
  }
  return {errors, warnings: reviewPageStructure(page).warnings}
}

/** Advisory review only: empty content sections are valid and never block publication. */
export function reviewPageStructure(page: {pageType?: string | null; template?: unknown}): StructureReview {
  const structure = structureFor(page.pageType)
  if (!structure) return {errors: ['Unbekannter Seitentyp.'], warnings: []}
  const values = (page.template ?? {}) as Record<string, any>
  const group = values[structure.key] ?? {}
  const warnings = structure.sections.filter(section => !text(group[section.key])).map(section => `${section.label} ist leer (erlaubt).`)
  if (!text(values.notes)) warnings.push('Weitere Hinweise sind leer (erlaubt).')
  return {errors: [], warnings}
}
