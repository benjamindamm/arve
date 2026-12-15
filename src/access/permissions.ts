import type { Access, PayloadRequest, Where } from 'payload'
import { relationID, isAdministrator, systemIDs, hasSystemRole, type SystemRole } from '../editorial/roles'
export * from '../editorial/roles'
export const administrators: Access = ({ req }) => isAdministrator(req.user)
export function scope(user: any, path: string, minimum: SystemRole): boolean | Where {
  if (isAdministrator(user)) return true
  const ids = systemIDs(user, minimum)
  return ids.length ? { [path]: { in: ids } } : false
}
export function pageRead(user: any, path = 'designSystem'): boolean | Where {
  if (isAdministrator(user)) return true
  const ids = systemIDs(user, 'author')
  return ids.length
    ? { or: [{ _status: { equals: 'published' } }, { [path]: { in: ids } }] }
    : { _status: { equals: 'published' } }
}
export function readablePages(user: any): boolean | Where {
  if (isAdministrator(user)) return true
  const published = { _status: { equals: 'published' } }
  if (!user || !systemIDs(user, 'author').length) return published
  return {
    or: [
      published,
      { designSystem: { in: systemIDs(user, 'publisher') } },
      {
        and: [
          { designSystem: { in: systemIDs(user, 'author') } },
          {
            or: [{ 'publication.authorID': { equals: user.id } }, { editorialAssignee: { equals: user.id } }],
          },
        ],
      },
    ],
  }
}
export const pageAccess = {
  read: (({ req }) => readablePages(req.user)) as Access,
  create: (({ req, data }) =>
    data?.designSystem
      ? hasSystemRole(req.user, data.designSystem, data?._status === 'published' ? 'publisher' : 'author')
      : isAdministrator(req.user) || systemIDs(req.user, 'author').length > 0) as Access,
  update: (({ req, data }) =>
    scope(req.user, 'designSystem', data?._status === 'published' ? 'publisher' : 'author')) as Access,
  delete: (({ req }) => scope(req.user, 'designSystem', 'publisher')) as Access,
  readVersions: (({ req }) =>
    isAdministrator(req.user) ||
    (!!req.user &&
      ({
        or: [
          { 'version.designSystem': { in: systemIDs(req.user, 'publisher') } },
          {
            and: [
              { 'version.designSystem': { in: systemIDs(req.user, 'author') } },
              {
                or: [
                  { 'version._status': { equals: 'published' } },
                  { 'version.publication.authorID': { equals: req.user.id } },
                  { 'version.editorialAssignee': { equals: req.user.id } },
                ],
              },
            ],
          },
        ],
      } as Where))) as Access,
}
export async function componentSystem(req: PayloadRequest, value: any) {
  const id = relationID(value)
  if (!id) return undefined
  const page = await req.payload.findByID({
    collection: 'pages',
    id,
    depth: 0,
    draft: true,
    overrideAccess: true,
    disableErrors: true,
    req,
  })
  return relationID(page?.designSystem)
}
export const implementationAccess = {
  read: (({ req }) => pageRead(req.user, 'componentPage.designSystem')) as Access,
  create: (async ({ req, data }) =>
    data?.componentPage
      ? hasSystemRole(
          req.user,
          await componentSystem(req, data.componentPage),
          data?._status === 'published' ? 'publisher' : 'author',
        )
      : isAdministrator(req.user) || systemIDs(req.user, 'author').length > 0) as Access,
  update: (({ req, data }) =>
    scope(
      req.user,
      'componentPage.designSystem',
      data?._status === 'published' ? 'publisher' : 'author',
    )) as Access,
  delete: (({ req }) => scope(req.user, 'componentPage.designSystem', 'publisher')) as Access,
  readVersions: (({ req }) => scope(req.user, 'version.componentPage.designSystem', 'author')) as Access,
}
