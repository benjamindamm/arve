import {APIError, type CollectionBeforeChangeHook} from 'payload'
import {relationID} from '../access/permissions'
import {arveRegistry} from './native'

/** A page binding names a registered presentation by stable id and exact version. */
export const validatePresentationBinding: CollectionBeforeChangeHook = async ({data, originalDoc}) => {
  const binding = data.presentation ?? originalDoc?.presentation
  if (!binding || (!binding.key && !binding.version)) return data
  if (!binding.key || !binding.version) throw new APIError('Darstellung braucht ID und exakte Version.', 400)
  const descriptor = arveRegistry.presentation(binding.key, binding.version)
  if (!descriptor) throw new APIError(`Unbekannte Darstellung ${binding.key}@${binding.version}.`, 400)
  const pageType = data.pageType ?? originalDoc?.pageType
  if (!pageType || !(descriptor.supportedPageTypes as readonly string[]).includes(pageType)) {
    throw new APIError(`Die Darstellung ${binding.key} unterstützt den Seitentyp ${pageType ?? '(ohne)'} nicht.`, 400)
  }
  return data
}

/** Card targets are stable slugs in the same system; authenticated saves are checked, seeds validate against the snapshot. */
export const validatePresentationCards: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  const content = (data.content ?? originalDoc?.content) as Array<{blockType?: string; pageSlug?: string | null}> | undefined
  const cards = (content ?? []).filter(block => block?.blockType === 'presentationCard')
  if (!cards.length || !req.user) return data
  const system = relationID(data.designSystem ?? originalDoc?.designSystem)
  if (system == null) return data
  const pages = await req.payload.find({collection: 'pages', where: {designSystem: {equals: system}}, pagination: false, depth: 0, draft: true, overrideAccess: true, req})
  const slugs = new Set(pages.docs.map(page => page.slug))
  for (const card of cards) {
    if (!card.pageSlug || !slugs.has(card.pageSlug)) throw new APIError(`Darstellungskarte verweist auf eine unbekannte Seite: ${card.pageSlug ?? '(leer)'}.`, 400)
  }
  return data
}
