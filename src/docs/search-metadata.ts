export const searchScopes = ['task', 'example', 'rule'] as const
export type SearchScope = (typeof searchScopes)[number]

export type SearchGuidance = {section: string; synonyms: string[]; why: string; scope: SearchScope}
export type SearchPatternRelation = {target: string; section?: string; why: string; scope: SearchScope}
export type SearchPattern = {patternId: string; synonyms: string[]; relations?: SearchPatternRelation[]}
export type SearchRelation = {target: string; section?: string; why: string; scope: SearchScope}
export type SearchMetadata = {synonyms?: string[]; guidance?: SearchGuidance[]; patterns?: SearchPattern[]; relations?: SearchRelation[]}

export const searchMetadataLimits = {synonyms: 20, synonymLength: 80, guidance: 20, patterns: 40, relations: 20, whyLength: 500} as const

const slugPattern = /^[a-z][a-z0-9-]{0,159}$/
const sectionPattern = /^[A-Za-z][A-Za-z0-9-]{0,79}$/

function strings(value: unknown, max: number, maxLength: number, path: string) {
  if (!Array.isArray(value)) throw new Error(path + ' muss eine Liste sein.')
  if (value.length > max) throw new Error(path + ': höchstens ' + max + ' Einträge.')
  return value.map(item => {
    if (typeof item !== 'string' || !item.trim() || item.trim().length > maxLength) throw new Error(path + ': Einträge müssen 1–' + maxLength + ' Zeichen haben.')
    return item.trim()
  })
}

function why(value: unknown, path: string) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > searchMetadataLimits.whyLength) throw new Error(path + ': Begründung 1–' + searchMetadataLimits.whyLength + ' Zeichen.')
  return value.trim()
}

function scope(value: unknown, path: string) {
  if (typeof value !== 'string' || !(searchScopes as readonly string[]).includes(value)) throw new Error(path + ': Geltungsbereich task, example oder rule erforderlich.')
  return value as SearchScope
}

function target(value: unknown, path: string) {
  if (typeof value !== 'string' || !slugPattern.test(value)) throw new Error(path + ': Zielseiten-Kennung ungültig.')
  return value
}

function section(value: unknown, path: string) {
  if (value == null) return undefined
  if (typeof value !== 'string' || !sectionPattern.test(value)) throw new Error(path + ': Abschnitts-Kennung ungültig.')
  return value
}

/** Bounded editorial discovery metadata; no prompts, code or free-form rule language. */
export function normalizeSearchMetadata(value: unknown): SearchMetadata {
  if (value == null) return {}
  if (typeof value !== 'object' || Array.isArray(value)) throw new Error('Suchmetadaten müssen ein Objekt sein.')
  const input = value as Record<string, unknown>
  const allowed = ['synonyms', 'guidance', 'patterns', 'relations']
  for (const key of Object.keys(input)) if (!allowed.includes(key)) throw new Error('Unbekanntes Feld in Suchmetadaten: ' + key)
  const metadata: SearchMetadata = {}
  if (input.synonyms != null) metadata.synonyms = strings(input.synonyms, searchMetadataLimits.synonyms, searchMetadataLimits.synonymLength, 'synonyms')
  if (input.guidance != null) {
    if (!Array.isArray(input.guidance) || input.guidance.length > searchMetadataLimits.guidance) throw new Error('guidance: höchstens ' + searchMetadataLimits.guidance + ' Einträge.')
    metadata.guidance = input.guidance.map((raw, index) => {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('guidance.' + index + ': Objekt erforderlich.')
      const entry = raw as Record<string, unknown>
      for (const key of Object.keys(entry)) if (!['section', 'synonyms', 'why', 'scope'].includes(key)) throw new Error('guidance.' + index + ': unbekanntes Feld ' + key)
      return {section: section(entry.section, 'guidance.' + index + '.section')!, synonyms: strings(entry.synonyms ?? [], searchMetadataLimits.synonyms, searchMetadataLimits.synonymLength, 'guidance.' + index + '.synonyms'), why: why(entry.why, 'guidance.' + index + '.why'), scope: scope(entry.scope, 'guidance.' + index + '.scope')}
    })
  }
  if (input.patterns != null) {
    if (!Array.isArray(input.patterns) || input.patterns.length > searchMetadataLimits.patterns) throw new Error('patterns: höchstens ' + searchMetadataLimits.patterns + ' Einträge.')
    metadata.patterns = input.patterns.map((raw, index) => {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('patterns.' + index + ': Objekt erforderlich.')
      const entry = raw as Record<string, unknown>
      for (const key of Object.keys(entry)) if (!['patternId', 'synonyms', 'relations'].includes(key)) throw new Error('patterns.' + index + ': unbekanntes Feld ' + key)
      if (typeof entry.patternId !== 'string' || !/^[A-Za-z][A-Za-z0-9-]{0,31}$/.test(entry.patternId)) throw new Error('patterns.' + index + '.patternId ungültig.')
      const relations = entry.relations == null ? undefined : (entry.relations as unknown[]).map((item, relationIndex) => relation(item, 'patterns.' + index + '.relations.' + relationIndex))
      return {patternId: entry.patternId, synonyms: strings(entry.synonyms ?? [], searchMetadataLimits.synonyms, searchMetadataLimits.synonymLength, 'patterns.' + index + '.synonyms'), ...(relations ? {relations} : {})}
    })
  }
  if (input.relations != null) {
    if (!Array.isArray(input.relations) || input.relations.length > searchMetadataLimits.relations) throw new Error('relations: höchstens ' + searchMetadataLimits.relations + ' Einträge.')
    metadata.relations = input.relations.map((item, index) => relation(item, 'relations.' + index))
  }
  return metadata
}

function relation(value: unknown, path: string): SearchRelation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(path + ': Objekt erforderlich.')
  const entry = value as Record<string, unknown>
  for (const key of Object.keys(entry)) if (!['target', 'section', 'why', 'scope'].includes(key)) throw new Error(path + ': unbekanntes Feld ' + key)
  return {target: target(entry.target, path + '.target'), ...(entry.section != null ? {section: section(entry.section, path + '.section')!} : {}), why: why(entry.why, path + '.why'), scope: scope(entry.scope, path + '.scope')}
}
