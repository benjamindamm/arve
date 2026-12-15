import { createHash } from 'node:crypto'
import { mapHomeTargets } from './home-targets'
import { relationID } from './roles'
import { validatePageStructure } from '../docs/page-structure-validation'

export type Kind = 'pages' | 'implementations' | 'system-module-configurations'
export type Intent = { expected?:string; draft: boolean; reviewRequested: boolean; operation: string }
export class PublicationError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}
const fields = {
  pages: [
    'title',
    'designSystem',
    'parent',
    'system',
    'slug',
    'pageType',
    'structureRole',
    'chapterRole',
    'pathMode',
    'authoringSkillMode',
    'authoringSkill',
    'catalogue',
    'presentation',
    'searchMetadata',
    'template',
    'order',
    'summary',
    'externalLinks',
    'homeTemplate',
    'editorialNote',
    'editorialOwner',
    'component',
    'contract',
    'contractAssets',
    'demo',
    'content',
  ],
  implementations: [
    'name',
    'componentPage',
    'platform',
    'releaseStatus',
    'packageName',
    'packageVersion',
    'owner',
    'contexts',
    'contract',
    'verification',
  ],
  'system-module-configurations': ['designSystem', 'modules'],
}
function canonical(value: any): any {
  if (Array.isArray(value)) return value.map(canonical)
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .filter((k) => k !== 'blockId' && value[k] != null)
        .map((k) => [k, k==="image" && value.blockType==="guideline" ? relationID(value[k]) : canonical(value[k])]),
    )
  return value ?? null
}
export function contentHash(collection: Kind, data: any) {
  const keys = fields[collection]
  return createHash('sha256')
    .update(
      JSON.stringify(
        canonical(
          Object.fromEntries(
            keys.map((k) => [
              k,
              k === 'externalLinks' && !data[k]?.length
                ? undefined
                : ['designSystem', 'parent', 'componentPage', 'contractAssets'].includes(k)
                  ? relationID(data[k])
                  : k === 'homeTemplate'
                    ? mapHomeTargets(data[k], relationID)
                    : k === 'catalogue' && data.catalogue?.category != null
                      ? { ...data.catalogue, category: relationID(data.catalogue.category) }
                      : data[k],
            ]),
          ),
        ),
      ),
    )
    .digest('hex')
}

/** Caller supplies identity and clock. Never trust publication metadata from a form. */
export function transition(
  kind: Kind,
  originalDoc: Record<string, any> | undefined,
  data: Record<string, any>,
  {
    intent,
    restoring,
    publisher,
    actor,
    now,
  }: { intent?: Intent; restoring: boolean; publisher: boolean; actor: string; now: string },
) {
  const merged = { ...originalDoc, ...data },
    hash = contentHash(kind, merged),
    changed = restoring || !originalDoc || hash !== contentHash(kind, originalDoc)
  const metadata = { ...originalDoc?.publication, contentHash: hash }
  const stateField = 'editorialStatus'
  let state = data[stateField] ?? originalDoc?.[stateField] ?? 'draft'
  if (changed) {
    state = ['clarify', 'review'].includes(state) ? state : 'draft'
    metadata.reviewedHash = null
    metadata.reviewedBy = null
    metadata.reviewedAt = null
    metadata.publishedBy = null
    metadata.publishedAt = null
  } else if (
    state === 'checked' &&
    (originalDoc?.[stateField] !== 'checked' || metadata.reviewedHash !== hash)
  ) {
    const staleReview =
      originalDoc?.editorialStatus === 'checked' &&
      originalDoc?.publication?.reviewedHash !== contentHash(kind, originalDoc)
    if (intent?.reviewRequested && !staleReview) {
      if (!publisher) throw new PublicationError('Nur Herausgeber dürfen eine Fassung freigeben.', 403)
      metadata.reviewedHash = hash
      metadata.reviewedBy = actor
      metadata.reviewedAt = now
    } else {
      state = 'draft'
      metadata.reviewedHash = null
      metadata.reviewedBy = null
      metadata.reviewedAt = null
      metadata.publishedBy = null
      metadata.publishedAt = null
    }
  }
  if (!publisher && state === 'checked' && originalDoc?.[stateField] !== 'checked')
    throw new PublicationError('Nur Herausgeber dürfen eine Fassung freigeben.', 403)
  const publishing =
    data._status === 'published' ||
    (!intent?.draft && data._status == null && originalDoc?._status === 'published')
  if (
    kind === 'system-module-configurations' &&
    originalDoc?._status === 'published' &&
    !intent?.draft &&
    data._status !== 'published'
  )
    throw new PublicationError(
      'Eine veröffentlichte Modulkonfiguration kann nicht zurückgezogen werden; eine neue Veröffentlichung ersetzt sie.',
      400,
    )
  if (publishing) {
    if (kind === 'pages') {
      const review = validatePageStructure(merged)
      if (review.errors.length) throw new PublicationError('Struktur: ' + review.errors.join(' '), 400)
    }
    if (!publisher) throw new PublicationError('Keine Veröffentlichungsrechte.', 403)
    if (changed || state !== 'checked' || metadata.reviewedHash !== hash)
      throw new PublicationError(
        'Diese Fassung ist noch nicht freigegeben. Zuerst den Entwurf speichern, dann als Herausgeber „Geprüft“ setzen und erneut als Entwurf speichern.',
        400,
      )
    metadata.publishedBy = actor
    metadata.publishedAt = now
  }

  return { editorialStatus: state, publication: metadata }
}
