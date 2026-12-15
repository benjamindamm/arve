import { lockSystemPages } from '../access/transaction-lock'
import { APIError, type CollectionConfig, type PayloadRequest, type Where } from 'payload'
import { hasSystemRole, scope, systemIDs, isAdministrator } from '../access/permissions'
async function referencedImages(req: PayloadRequest) {
  const { docs } = await req.payload.find({
    collection: 'pages',
    draft: false,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
    select: { content: true },
    where: { _status: { equals: 'published' } },
  })
  const ids = new Set<number>()
  for (const page of docs)
    for (const block of page.content ?? [])
      if (block.blockType === 'guideline' && typeof block.image === 'number') ids.add(block.image)
  return [...ids]
}
// Hide uploads used exclusively on other authors' drafts.
async function mediaScope(req: PayloadRequest, includePublished: boolean): Promise<boolean | Where> {
  if (isAdministrator(req.user)) return true
  const own = systemIDs(req.user, 'author'),
    publisher = systemIDs(req.user, 'publisher')
  const published = includePublished ? await referencedImages(req) : []
  if (!own.length) return published.length ? { id: { in: published } } : false
  const restricted = own.filter((id) => !publisher.includes(id))
  const hidden = new Set<number>(),
    visible = new Set<number>()
  if (restricted.length) {
    const { docs } = await req.payload.find({
      collection: 'pages',
      draft: true,
      req,
      depth: 0,
      pagination: false,
      overrideAccess: true,
      select: { content: true, publication: true, editorialAssignee: true },
      where: { designSystem: { in: restricted }, _status: { equals: 'draft' } },
    })
    for (const page of docs) {
      const ids = [page.publication?.authorID, page.editorialAssignee].includes(req.user!.id)
        ? visible
        : hidden
      for (const block of page.content ?? [])
        if (block.blockType === 'guideline' && typeof block.image === 'number') ids.add(block.image)
    }
  }
  const denied = [...hidden].filter((id) => !visible.has(id))
  const allowed: Where = { designSystem: { in: own }, ...(denied.length ? { id: { not_in: denied } } : {}) }
  return published.length ? { or: [{ id: { in: published } }, allowed] } : allowed
}
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Datei', plural: 'Medien' },
  access: {
    read: ({ req }) => mediaScope(req, true),
    create: ({ req, data }) =>
      data?.designSystem
        ? hasSystemRole(req.user, data.designSystem, 'author')
        : isAdministrator(req.user) || systemIDs(req.user, 'author').length > 0,
    update: ({ req }) => mediaScope(req, false),
    delete: ({ req }) => scope(req.user, 'designSystem', 'publisher'),
  },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, operation }) => {
        if (originalDoc?.designSystem) await lockSystemPages(req, Number(originalDoc.designSystem))
        if (req.user && !data.designSystem && !originalDoc?.designSystem)
          throw new APIError('Bitte ein Design-System für die Datei wählen.', 400)
        if (req.user && !hasSystemRole(req.user, data.designSystem ?? originalDoc?.designSystem, 'author'))
          throw new APIError('Keine Schreibrechte für dieses Design-System.', 403)
        if (
          req.user &&
          originalDoc?.designSystem &&
          data.designSystem &&
          data.designSystem !== originalDoc.designSystem
        )
          throw new APIError('Die Systemzuordnung einer Datei darf nicht verändert werden.', 403)
        if (req.user && operation === 'update' && (await referencedImages(req)).includes(originalDoc?.id))
          throw new APIError(
            'Diese Datei wird veröffentlicht verwendet. Lade eine neue Datei hoch und ändere die Seite zunächst als Entwurf.',
            400,
          )
        return data
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const media = await req.payload.findByID({
          collection: 'media',
          id,
          depth: 0,
          overrideAccess: true,
          req,
        })
        if (media.designSystem) await lockSystemPages(req, Number(media.designSystem))
        if (req.user && (await referencedImages(req)).includes(Number(id)))
          throw new APIError('Die Datei wird noch von einer veröffentlichten Seite verwendet.', 400)
      },
    ],
  },
  upload: { staticDir: 'media', mimeTypes: ['image/*'] },
  fields: [
    {
      name: 'designSystem',
      label: 'Design-System',
      type: 'relationship',
      relationTo: 'design-systems',
      index: true,
    },
    { name: 'alt', label: 'Alternativtext', type: 'text', required: true },
  ],
}
