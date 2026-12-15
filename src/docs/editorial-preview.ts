import { editorialSession } from '../access/editorial-session'
export {editorialSession} from '../access/editorial-session'
import { projectHandbookPage } from './payload-data'
import { editorialPageId } from './editorial-preview-paths'
import { relationId } from './systems'

export async function readEditorialDraft(rawId: string, headers: Headers) {
  const id = editorialPageId(rawId)
  if (!id) return null
  const session = await editorialSession(headers)
  if (!session) return null
  const { payload, user } = session
  const read = { user, overrideAccess: false, disableErrors: true } as const
  const page = await payload.findByID({ ...read, collection: 'pages', id, draft: true, depth: 1 })
  const systemId = relationId(page?.designSystem)
  if (!page || page._status !== 'draft' || !systemId) return null
  const system = await payload.findByID({ ...read, collection: 'design-systems', id: systemId, depth: 0 })
  if (!system) return null
  return {
    page: await projectHandbookPage(payload, page, systemId),
    system,
    editHref: `${payload.config.routes.admin}/collections/pages/${id}`,
  }
}
