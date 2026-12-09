import {APIError, type Payload, type PayloadRequest} from 'payload'
import {isAdministrator, relationID} from './permissions'
import {transactionLock} from './transaction-lock'

type Counts = {
  pages: number
  implementations: number
  contractBindings: number
  moduleConfigurations: number
  publicationEvents: number
  media: number
  memberships: number
}

/**
 * Removes one design system and everything that belongs to it in a single transaction.
 * A tombstone keeps the reference seed from recreating a deliberately deleted system.
 */
export async function deleteDesignSystem(payload: Payload, id: number, {req, actor, confirm}: {req: PayloadRequest; actor: string; confirm: string}) {
  if (!isAdministrator(req.user)) throw new APIError('Nur Arve-Administratoren dürfen ein Design-System löschen.', 403)
  const system: any = await payload.findByID({collection: 'design-systems', id, depth: 0, overrideAccess: true, req, disableErrors: true})
  if (!system) throw new APIError('Design-System nicht gefunden.', 404)
  if (confirm !== system.slug) throw new APIError('Die Bestätigung muss der Systemkennung entsprechen.', 400)
  await transactionLock(req, 198734, 1012)

  const api: any = payload
  const remove = async (collection: string, where: any) => {
    const result: any = await api.delete({collection, where, overrideAccess: true, req})
    return result?.docs?.length ?? 0
  }
  const find = async (collection: string, where: any) => (await api.find({collection, where, pagination: false, depth: 0, overrideAccess: true, req})).docs as any[]

  await payload.update({collection: 'design-systems', id, data: {home: null}, overrideAccess: true, req})
  const pages = await find('pages', {designSystem: {equals: id}})
  const pageIDs = pages.map(page => page.id)
  const implementations = pageIDs.length ? await remove('implementations', {componentPage: {in: pageIDs}}) : 0
  const contractBindings = await remove('contract-bindings', {designSystem: {equals: id}})
  const moduleConfigurations = await remove('system-module-configurations', {designSystem: {equals: id}})
  const publicationEvents = await remove('publication-events', {designSystem: {equals: id}})
  const media = await find('media', {designSystem: {equals: id}})
  for (const item of media) await payload.delete({collection: 'media', id: item.id, overrideAccess: true, req})

  let memberships = 0
  const users = await find('users', {'memberships.designSystem': {equals: id}})
  for (const user of users) {
    const remaining = (user.memberships ?? []).filter((entry: any) => relationID(entry.designSystem) !== id)
    if (remaining.length === (user.memberships ?? []).length) continue
    memberships += (user.memberships ?? []).length - remaining.length
    await payload.update({collection: 'users', id: user.id, data: {memberships: remaining}, overrideAccess: true, req})
  }

  for (const page of pages) await payload.delete({collection: 'pages', id: page.id, overrideAccess: true, req})
  await payload.delete({collection: 'design-systems', id, overrideAccess: true, req})

  const counts: Counts = {pages: pages.length, implementations, contractBindings, moduleConfigurations, publicationEvents, media: media.length, memberships}
  const tombstone = {systemSlug: system.slug, systemName: system.name, deletedAt: new Date().toISOString(), deletedBy: actor, counts}
  const existing = await find('seed-tombstones', {systemSlug: {equals: system.slug}})
  if (existing[0]) await payload.update({collection: 'seed-tombstones', id: existing[0].id, data: tombstone, overrideAccess: true, req})
  else await payload.create({collection: 'seed-tombstones', data: tombstone, overrideAccess: true, req})
  return {slug: system.slug, name: system.name, counts}
}
