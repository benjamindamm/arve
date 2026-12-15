import { appendEvent } from '../editorial/operations'
import { requireRevision } from '../editorial/evidence'
import { attachEvidence } from './approval-evidence'
import { writtenVersion } from './publication-version'
import { mapHomeTargets } from '../docs/system-home-template'
import { transactionLock, lockPages, lockSystemPages } from './transaction-lock'
import {
  APIError,
  type PayloadRequest,
  type CollectionBeforeOperationHook,
  type CollectionBeforeChangeHook,
  type CollectionAfterChangeHook,
  type GroupField,
} from 'payload'
import { hasSystemRole, componentSystem, relationID, isAdministrator, systemIDs } from './permissions'
import { contentHash, transition, PublicationError, type Kind, type Intent } from '../editorial/publication'
export { contentHash } from '../editorial/publication'
export const revisionField: import('payload').TextField = {
  name: 'expectedRevision',
  type: 'text',
  virtual: true,
  admin: { position: 'sidebar', components: { Field: '/src/admin/Revision#Revision' } },
  hooks: { afterRead: [({ siblingData }) => siblingData.updatedAt] },
}
export const publicationField: GroupField = {
  name: 'publication',
  label: 'Freigabe dieser Fassung',
  type: 'group',
  access: {
    read: async ({ req, doc }) => {
      if (!req.user) return false
      if (isAdministrator(req.user)) return true
      if (!doc) return systemIDs(req.user, 'author').length > 0
      return hasSystemRole(
        req.user,
        doc.designSystem ?? (await componentSystem(req, doc.componentPage)),
        'author',
      )
    },
  },
  admin: {
    position: 'sidebar',
    readOnly: true,
    description:
      'Änderungen zuerst als Entwurf speichern, dann zur Prüfung geben. Ein Herausgeber setzt „Geprüft“ und speichert den Entwurf, bevor er ihn veröffentlicht.',
  },
  fields: [
    { name: 'proof', type: 'json', admin: { hidden: true } },
    { name: 'authorID', type: 'number', label: 'Inhaltlich bearbeitet von (ID)' },
    { name: 'contentHash', type: 'text', label: 'Inhalts-Hash' },
    { name: 'reviewedHash', type: 'text', label: 'Freigegebener Inhalts-Hash' },
    { name: 'reviewedBy', type: 'text', label: 'Freigegeben von' },
    { name: 'reviewedAt', type: 'date', label: 'Freigegeben am' },
    { name: 'publishedBy', type: 'text', label: 'Veröffentlicht von' },
    { name: 'publishedAt', type: 'date', label: 'Veröffentlicht am' },
  ],
}
const intentKey = (collection: string, id: any) => `arve-publication:${collection}:${id ?? 'new'}`
export const capturePublicationIntent: CollectionBeforeOperationHook = async ({ args, operation }) => {
  if (['create', 'update', 'restoreVersion'].includes(operation)) {
    const a = args as {
      req: PayloadRequest
      collection: { config: { slug: Kind } }
      id?: number
      draft?: boolean
      data?: { id?: number; editorialStatus?: string; designSystem?: number; expectedRevision?: string }
    }
    let id = a.id ?? a.data?.id
    if (operation === 'restoreVersion') {
      if (!a.id) throw new APIError('Versions-ID fehlt.', 400)
      const version = await a.req.payload.findVersionByID({
        collection: a.collection.config.slug,
        id: String(a.id),
        depth: 0,
        overrideAccess: true,
        req: a.req,
      })
      id = relationID(version.parent)
      if (!id) throw new APIError('Versionszuordnung fehlt.', 500)
    }
    if (a.req.user && operation === 'update' && !id)
      throw new APIError('Bitte jedes Dokument einzeln speichern.', 400)
    const kind = a.collection.config.slug
    if (kind === 'pages' && id)
      await lockPages(
        a.req,
        Number(id),
        operation === 'update' &&
          a.draft === true &&
          !!a.data &&
          Object.keys(a.data).every((key) =>
            ['expectedRevision', 'title', 'summary', 'content', '_status', 'editorialNote'].includes(key),
          ) &&
          (a.data as any)._status === 'draft',
      )
    else if (kind === 'pages' && a.data?.designSystem)
      await lockSystemPages(a.req, relationID(a.data.designSystem) ?? Number(a.data.designSystem))
    if (kind === 'system-module-configurations') {
      const sys = id
        ? (
            await a.req.payload.findByID({
              collection: kind,
              id,
              req: a.req,
              draft: true,
              depth: 0,
              overrideAccess: true,
            })
          ).designSystem
        : a.data?.designSystem
      if (sys) await lockSystemPages(a.req, relationID(sys) ?? Number(sys))
    }
    if (kind !== 'pages' && id)
      await transactionLock(
        a.req,
        a.collection.config.slug === 'system-module-configurations' ? 198737 : 198736,
        Number(id),
      )
    a.req.context[intentKey(a.collection.config.slug, id)] = {
      expected: a.req.headers?.get('if-match')?.replace(/^"|"$/g, '') ?? a.data?.expectedRevision,
      draft: a.draft === true,
      operation,
      reviewRequested:
        operation !== 'restoreVersion' &&
        Object.hasOwn(a.data ?? {}, 'editorialStatus') &&
        a.data?.editorialStatus === 'checked',
    }
  }
  return args
}
export const enforcePublication: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
  collection,
  context,
  operation,
}) => {
  const kind = collection.slug as Kind
  // Trusted bootstrap/import scripts are separate from authenticated editorial operations.
  if (!req.user) {
    if (req.payloadAPI !== 'local') throw new APIError('Anmeldung erforderlich.', 403)
    return data
  }
  const system =
    kind === 'pages' || kind === 'system-module-configurations'
      ? relationID(data.designSystem ?? originalDoc?.designSystem)
      : await componentSystem(req, data.componentPage ?? originalDoc?.componentPage)
  if (system === undefined) throw new APIError('Bitte ein Design-System zuordnen.', 400)
  if (!hasSystemRole(req.user, system, 'author'))
    throw new APIError('Keine Schreibrechte für dieses Design-System.', 403)
  const publisher = hasSystemRole(req.user, system, 'publisher')
  if (kind === 'system-module-configurations' && !publisher)
    throw new APIError('Nur Herausgeber dürfen die Modulkonfiguration bearbeiten.', 403)
  const intent = (context[intentKey(collection.slug, originalDoc?.id ?? data.id)] ??
    context[intentKey(collection.slug, 'new')]) as Intent | undefined
  if (!intent) throw new APIError('Redaktionelle Schreibabsicht fehlt.', 500)
  if (context.isRestoringVersion || intent.operation === 'restoreVersion') {
    if (!intent.draft) throw new APIError('Nur als Entwurf wiederherstellen.', 403)
    data._status = 'draft'
  }
  if (!publisher && ((operation === 'update' && !intent?.draft) || data._status === 'published'))
    throw new APIError(
      'Autoren dürfen nur Entwürfe speichern. Verwende „Entwurf speichern“ bzw. draft=true.',
      403,
    )
  const ownerField =
    kind === 'pages' || kind === 'system-module-configurations' ? 'designSystem' : 'componentPage'
  if (
    originalDoc?.[ownerField] &&
    Object.hasOwn(data, ownerField) &&
    relationID(data[ownerField]) !== relationID(originalDoc[ownerField])
  )
    throw new APIError(
      'Die System- bzw. Komponentenzuordnung einer bestehenden Seite darf nicht verändert werden.',
      403,
    )
  try {
    if (intent.operation === 'update' && (req.payloadAPI !== 'local' || intent.expected !== undefined))
      requireRevision(originalDoc?.updatedAt, intent.expected)
    Object.assign(
      data,
      transition(kind, originalDoc, data, {
        intent,
        restoring: !!context.isRestoringVersion || intent?.operation === 'restoreVersion',
        publisher,
        actor: req.user.email ?? String(req.user.id),
        now: new Date().toISOString(),
      }),
    )
    await attachEvidence(
      req,
      kind,
      system,
      originalDoc,
      data,
      !!context.isRestoringVersion || intent.operation === 'restoreVersion',
      publisher,
    )
  } catch (error) {
    if (error instanceof PublicationError) throw new APIError(error.message, error.status)
    throw error
  }
  if (kind === 'pages') {
    const targets: number[] = []
    mapHomeTargets(data.homeTemplate ?? originalDoc?.homeTemplate, (target) => {
      const id = relationID(target)
      if (id) targets.push(id)
      return target
    })
    for (const id of new Set(targets)) {
      const page = await req.payload.findByID({
        collection: 'pages',
        id,
        depth: 0,
        draft: true,
        overrideAccess: true,
        req,
      })
      if (relationID(page.designSystem) !== system || id === originalDoc?.id)
        throw new APIError('Startseitenlinks müssen auf andere Seiten desselben Design-Systems zeigen.', 400)
    }
    if (Array.isArray(data.content))
      for (const block of data.content) {
        if (block.blockType !== 'guideline' || !block.image) continue
        const media = await req.payload.findByID({
          collection: 'media',
          id: relationID(block.image)!,
          depth: 0,
          overrideAccess: false,
          req,
        })
        const legacy =
          !media.designSystem &&
          originalDoc?.content?.some(
            (old: any) => old.blockType === 'guideline' && relationID(old.image) === media.id,
          )
        if (relationID(media.designSystem) !== system && !legacy)
          throw new APIError('Bilder müssen zum selben Design-System gehören.', 403)
      }
    const parent = relationID(data.parent ?? originalDoc?.parent)
    if (parent) {
      const page = await req.payload.findByID({
        collection: 'pages',
        id: parent,
        depth: 0,
        draft: true,
        overrideAccess: true,
        req,
      })
      if (relationID(page.designSystem) !== system || parent === originalDoc?.id)
        throw new APIError('Die übergeordnete Seite muss zum selben Design-System gehören.', 400)
    }
  }
  return data
}
export const recordPublicationEvent: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
  collection,
  context,
  operation,
}) => {
  if (!req.user) return doc
  const kind = collection.slug as Kind
  const intent = (context[intentKey(collection.slug, doc.id)] ??
    context[intentKey(collection.slug, 'new')]) as Intent | undefined
  const { versionID, stored } = await writtenVersion(req, kind, doc)
  const hash = contentHash(kind, stored)
  const system =
    'designSystem' in stored
      ? relationID(stored.designSystem)
      : await componentSystem(req, 'componentPage' in stored ? stored.componentPage : undefined)
  if (stored.publication?.reviewedHash && stored.publication.reviewedHash !== hash)
    throw new APIError(
      'Der gespeicherte Inhalt weicht von der freigegebenen Fassung ab. Bitte erneut als Entwurf prüfen.',
      400,
    )
  const action =
    intent?.operation === 'restoreVersion'
      ? 'restored'
      : doc._status === 'published'
        ? 'published'
        : !intent?.draft && previousDoc?._status === 'published'
          ? 'unpublished'
          : doc.editorialStatus === 'checked' &&
              doc.publication?.reviewedAt !== previousDoc?.publication?.reviewedAt
            ? 'approved'
            : doc.editorialStatus === 'review' && previousDoc?.editorialStatus !== 'review'
              ? 'review_requested'
              : operation === 'create'
                ? 'created'
                : 'edited'
  const event = {
    designSystem: system,
    documentType: kind,
    documentID: doc.id,
    documentTitle:
      kind === 'system-module-configurations'
        ? ((
            await req.payload.findByID({
              collection: 'design-systems',
              id: system as number,
              depth: 0,
              disableErrors: true,
              overrideAccess: true,
              req,
            })
          )?.name ?? String(system))
        : (doc.title ?? doc.name ?? String(doc.id)),
    versionID,
    contentHash: hash,
    action,
    proof: stored.publication?.proof,
    actorID: req.user.id,
    actor: req.user.email ?? String(req.user.id),
  }
  await appendEvent(
    {
      append: (data) =>
        req.payload.create({
          collection: 'publication-events' as any,
          data,
          overrideAccess: true,
          depth: 0,
          req,
        }),
    },
    event,
  )
  return doc
}
