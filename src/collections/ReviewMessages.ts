import { lockPages } from '../access/transaction-lock'
import { APIError, type CollectionConfig } from 'payload'
import { isAdministrator, systemIDs, relationID, hasSystemRole } from '../access/permissions'

// Replies and resolutions are append-only. Access follows the current assignment.
export const ReviewMessages: CollectionConfig = {
  slug: 'review-messages',
  lockDocuments: false,
  admin: { hidden: true },
  access: {
    create: ({ req }) => !!req.user,
    update: () => false,
    delete: () => false,
    read: async ({ req }): Promise<boolean | import('payload').Where> => {
      const user = req.user
      if (!user) return false
      if (isAdministrator(user)) return true
      const authors = systemIDs(user, 'author')
      if (!authors.length) return false
      const publishers = systemIDs(user, 'publisher')
      if (authors.every((id) => publishers.includes(id))) return { systemID: { in: publishers } }
      // Read the latest assignments, including unpublished versions. This query
      // is internal and constrained to both the requesting account and its systems.
      const pages = await req.payload.find({
        collection: 'pages',
        req,
        draft: true,
        depth: 0,
        overrideAccess: true,
        pagination: false,
        select: { updatedAt: true },
        where: {
          and: [
            { designSystem: { in: authors } },
            {
              or: [
                { 'publication.authorID': { equals: user.id } },
                { editorialAssignee: { equals: user.id } },
              ],
            },
          ],
        },
      })
      return {
        or: [{ systemID: { in: publishers } }, { page: { in: pages.docs.map((page) => page.id) } }],
      }
    },
  },
  hooks: {
    beforeChange: [
      async ({ req, data }) => {
        if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
        const id = relationID(data.page)
        if (!id) throw new APIError('Seite fehlt.', 400)
        await lockPages(req, id)
        const page = await req.payload.findByID({
          req,
          collection: 'pages',
          id,
          draft: true,
          depth: 0,
          overrideAccess: false,
        })
        const system = relationID(page.designSystem)
        if (!system || !hasSystemRole(req.user, system, 'author')) throw new APIError('Kein Zugriff.', 403)
        if (
          !hasSystemRole(req.user, system, 'publisher') &&
          ![page.publication?.authorID, page.editorialAssignee].includes(req.user.id)
        )
          throw new APIError('Kein Auftrag.', 403)
        if (
          ['assign', 'resolve'].includes(data.kind) &&
          (!hasSystemRole(req.user, system, 'publisher') || req.user.accountKind !== 'human')
        )
          throw new APIError('Nur menschliche Herausgeber dürfen zuweisen oder abschliessen.', 403)
        const version = await req.payload.findVersions({
          req,
          collection: 'pages',
          where: { and: [{ parent: { equals: id } }, { latest: { equals: true } }] },
          depth: 0,
          limit: 2,
          overrideAccess: true,
        })
        if (version.docs.length !== 1 || version.docs[0].version.updatedAt !== data.revision)
          throw new APIError('Fassung geändert.', 409)
        if (data.thread) {
          const parent = await req.payload.findByID({
            req,
            collection: 'review-messages',
            id: data.thread,
            overrideAccess: false,
            depth: 0,
          })
          if (relationID(parent.page) !== id || parent.thread) throw new APIError('Ungültige Zuordnung.', 400)
        } else if (['reply', 'resolve'].includes(data.kind)) throw new APIError('Gespräch fehlt.', 400)
        return {
          ...data,
          actorID: req.user.id,
          systemID: system,
          versionID: version.docs[0].id,
          assignee: page.editorialAssignee ?? page.publication?.authorID ?? null,
        }
      },
    ],
  },
  fields: [
    { name: 'page', type: 'relationship', relationTo: 'pages', required: true, index: true },
    ...['actorID', 'systemID', 'versionID', 'assignee', 'thread'].map((name) => ({
      name,
      type: 'number' as const,
    })),
    { name: 'revision', type: 'text', required: true },
    {
      name: 'kind',
      type: 'text',
      required: true,
      validate: (v: unknown) =>
        ['question', 'comment', 'reply', 'assign', 'resolve'].includes(String(v)) || 'Ungültiger Beitrag.',
    },
    { name: 'message', type: 'textarea', required: true, maxLength: 3000 },
  ],
}
