import {APIError, type CollectionBeforeChangeHook} from 'payload'
import {relationID} from '../access/permissions'
import {normalizeSearchMetadata, type SearchMetadata} from '../docs/search-metadata'
import {searchTargetIndex} from '../docs/systems'

/** Normalize the bounded metadata; authenticated saves also validate targets and sections. */
export const validateSearchMetadata: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  if (data.searchMetadata == null && originalDoc?.searchMetadata == null) return data
  let metadata: SearchMetadata
  try { metadata = normalizeSearchMetadata(data.searchMetadata) }
  catch (error) { throw new APIError(error instanceof Error ? error.message : 'Suchmetadaten ungültig.', 400) }
  data.searchMetadata = metadata
  if (!req.user) return data
  const system = relationID(data.designSystem ?? originalDoc?.designSystem)
  if (system == null) return data
  const content = (data.content ?? originalDoc?.content ?? []) as Array<{blockType?: string; blockName?: string}>
  const pageSections = new Set(content.map(block => block.blockName).filter(Boolean))
  for (const guidance of metadata.guidance ?? []) {
    if (!pageSections.has(guidance.section)) throw new APIError(`Suchmetadaten: Abschnitt ${guidance.section} fehlt auf dieser Seite.`, 400)
  }
  for (const pattern of metadata.patterns ?? []) {
    if (!pageSections.has(pattern.patternId)) throw new APIError(`Suchmetadaten: Pattern ${pattern.patternId} fehlt auf dieser Seite.`, 400)
  }
  const pages = await req.payload.find({collection: 'pages', where: {designSystem: {equals: system}}, pagination: false, depth: 0, draft: false, overrideAccess: true, req})
  const bySlug = searchTargetIndex(pages.docs)
  const checkTarget = (target: string, section: string | undefined, path: string) => {
    const page = bySlug.get(target)
    if (!page) throw new APIError(`${path}: Zielseite ${target} ist nicht veröffentlicht.`, 400)
    if (section && !((page.content ?? []) as Array<{blockName?: string}>).some(block => block.blockName === section)) {
      throw new APIError(`${path}: Abschnitt ${section} fehlt auf ${target}.`, 400)
    }
  }
  ;(metadata.relations ?? []).forEach((item, index) => checkTarget(item.target, item.section, 'relations.' + index))
  ;(metadata.patterns ?? []).forEach((pattern, patternIndex) => (pattern.relations ?? []).forEach((item, index) => checkTarget(item.target, item.section, `patterns.${patternIndex}.relations.${index}`)))
  return data
}
