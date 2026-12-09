import {pageStructures} from './page-structure'

/**
 * One reading shape for every seed format. Format 3 is the written format;
 * formats 1 and 2 are still read and completed with the canonical empty values.
 */
export const snapshotFormat = 3

const copy = <T>(value: T): T => structuredClone(value)

function normalizeTemplate(pageType: string | null | undefined, template: unknown) {
  const source = template && typeof template === 'object' ? copy(template as Record<string, unknown>) : {}
  const result: Record<string, any> = source
  for (const structure of pageStructures) {
    const group = (result[structure.key] && typeof result[structure.key] === 'object' ? result[structure.key] : {}) as Record<string, unknown>
    if (structure.key === pageType) for (const section of structure.sections) if (typeof group[section.key] !== 'string') group[section.key] = ''
    result[structure.key] = group
  }
  if (typeof result.notes !== 'string') result.notes = ''
  return result
}

function normalizePage(page: any) {
  return {
    ...page,
    _status: page._status ?? 'published',
    structureRole: page.structureRole ?? 'page',
    chapterRole: page.chapterRole ?? null,
    pathMode: page.pathMode ?? 'flat',
    authoringSkillMode: page.authoringSkillMode ?? 'inherit',
    authoringSkill: page.authoringSkill ?? null,
    catalogue: page.catalogue ?? {},
    template: normalizeTemplate(page.pageType, page.template),
  }
}

function normalizeSeed(seed: any) {
  if (!seed?.system?.slug) throw new Error('Snapshot system requires a slug')
  return {
    ...seed,
    system: {guidance: [], ...seed.system},
    pages: (seed.pages ?? []).map(normalizePage),
    implementations: seed.implementations ?? [],
  }
}

export function normalizeSnapshot(input: any) {
  if (!input || typeof input !== 'object') throw new Error('Snapshot must be an object')
  if (![1, 2, 3].includes(input.format)) throw new Error('Unsupported snapshot format: ' + String(input.format))
  const seeds = input.format === 1
    ? [{system: input.system, pages: input.pages, implementations: input.implementations, contractRevision: input.contractRevision, moduleState: input.moduleState}]
    : input.systems
  if (!Array.isArray(seeds) || !seeds.length) throw new Error('Snapshot requires at least one system')
  return {
    format: snapshotFormat,
    sourceCommit: input.sourceCommit,
    capturedAt: input.capturedAt,
    catalogueCategories: copy(input.catalogueCategories ?? []),
    authoringSkills: copy(input.authoringSkills ?? []),
    systems: seeds.map(normalizeSeed),
    media: copy(input.media ?? []),
  }
}
