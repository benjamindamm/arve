import {APIError, type CollectionBeforeValidateHook} from 'payload'
import {validatePageStructure} from '../docs/page-structure-validation'

/** Published pages must follow their canonical structure; drafts stay freely editable. */
export const validatePublishedStructure: CollectionBeforeValidateHook = async ({data, originalDoc}) => {
  if ((data?._status ?? originalDoc?._status) !== 'published') return data
  const review = validatePageStructure({...(originalDoc ?? {}), ...(data ?? {})})
  if (review.errors.length) throw new APIError('Struktur: ' + review.errors.join(' '), 400)
  return data
}
