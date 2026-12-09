import {pageStructures, structureFor, universalSection} from './page-structure'

/**
 * Field shape for the Payload template group. The canonical definitions live in
 * page-structure.ts; this module keeps the existing collection/render API stable.
 */
export const pageTemplates = pageStructures.map(({key, label, sections}) => ({
  key,
  label,
  fields: sections.map(({key: fieldKey, label: fieldLabel}) => ({key: fieldKey, label: fieldLabel})),
}))

export type PageTemplateKey = typeof pageTemplates[number]['key']
export type PageTemplateField = typeof pageTemplates[number]['fields'][number]

export function templateFor(pageType: string | null | undefined) {
  const structure = structureFor(pageType)
  return structure ? pageTemplates.find(({key}) => key === structure.key) : undefined
}

/** Returns the filled canonical sections in their fixed order; empty fields are omitted. */
export function readTemplate(pageType: string | null | undefined, values: unknown) {
  const structure = structureFor(pageType)
  if (!structure || !values || typeof values !== 'object') return []
  const fields = (values as Record<string, Record<string, unknown>>)[structure.key]
  const sections = structure.sections.flatMap(({key, label}) => {
    const text = fields?.[key]
    return typeof text === 'string' && text.trim() ? [{key, label, text}] : []
  })
  const notes = (values as Record<string, unknown>).notes
  return typeof notes === 'string' && notes.trim()
    ? [...sections, {key: universalSection.key, label: universalSection.label, text: notes}]
    : sections
}

export {pageStructures, universalSection}
