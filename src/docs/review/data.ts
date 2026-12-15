import { continuityStore } from '../../access/continuity'
import { pageCheck } from '../../editorial/continuity'
import type { PayloadRequest, Where } from 'payload'
import { createHash } from 'node:crypto'
import { rendererRevision, evidenceResolver } from '../../access/output-evidence'
import type { Page } from '../../payload-types'
import { hasSystemRole, isAdministrator, systemIDs } from '../../editorial/roles'
import { reviewStamp } from '../../editorial/review-stamp'
import { reviewNotes } from './preferences'
import { editorialSession } from '../../access/editorial-session'
import { draftPreviewHref } from '../editorial-preview-paths'
import { pagePath, relationId } from '../systems'
import { resolveExamples } from '../payload-data'
import { loadPackagesFromEnv, resolvePackageBinding } from '../../modules/package-intake'
import {
  changesBetween,
  preferenceKey,
  type Side,
  type Detail,
  type Decision,
  type Row,
  type Example,
} from './model'

const digest = (data: unknown) => createHash('sha256').update(JSON.stringify(data)).digest('hex')
function pathFor(slug: string, p: Parameters<typeof pagePath>[1], pages: Parameters<typeof pagePath>[2]) {
  if (p.structureRole === 'home') return '/systems/' + encodeURIComponent(slug)
  try {
    return pagePath(slug, p, pages)
  } catch {
    return ''
  }
}
export type Session = NonNullable<Awaited<ReturnType<typeof editorialSession>>>

export async function reviewData(headers: Headers, id?: number) {
  const session = await editorialSession(headers)
  if (!session) return null
  return sessionReview(session, id)
}

export async function sessionReview(session: Session, id?: number) {
  const notes = await reviewNotes(session, id)
  const { rows, detail } = await readReview(session, id, notes)
  return { rows, detail }
}

/** Only the stamp and the selected draft cross the decision boundary. */
export async function currentReview(session: Session, id: number, req?: PayloadRequest) {
  return (await readReview(session, id, undefined, req)).stand
}

// Cache only document bodies. Re-read visible IDs, revisions, dependencies and
// personal notes on each list request. Details and decisions always bypass it.
const bodies = new WeakMap<object, Map<string, Map<number, Page>>>()
export function resetReviewIndex(payload: object) {
  bodies.delete(payload)
}
async function loadPages(session: Session, id?: number, req?: PayloadRequest) {
  const { payload, user } = session
  const read = { req, user, overrideAccess: false, depth: 0, pagination: false } as const
  const selectedPage = id
    ? await payload.findByID({
        collection: 'pages',
        id,
        draft: true,
        depth: 0,
        overrideAccess: false,
        user,
        req,
        disableErrors: true,
        select: { designSystem: true },
      })
    : null
  const systemId = selectedPage && relationId(selectedPage.designSystem)
  const scoped = user.collection === 'users' && !isAdministrator(user)
  if (id && (!systemId || (scoped && !hasSystemRole(user, systemId, 'author')))) return
  const scope: Where = systemId
    ? { designSystem: { equals: systemId } }
    : scoped
      ? { designSystem: { in: systemIDs(user, 'author') } }
      : {}
  // Paths need the hierarchy. Load the full document only for the selected pair.
  const tree = {
    title: true,
    designSystem: true,
    parent: true,
    slug: true,
    structureRole: true,
    pathMode: true,
    component: true,
    _status: true,
    updatedAt: true,
  } as const
  // Sequential reads also work on a single PostgreSQL transaction connection.
  const systems = await payload.find({
    ...read,
    collection: 'design-systems',
    where: systemId
      ? { id: { equals: systemId } }
      : scoped
        ? { id: { in: systemIDs(user, 'author') } }
        : undefined,
  })
  const publishedTree = await payload.find({
    ...read,
    collection: 'pages',
    select: tree,
    draft: false,
    where: { ...scope, _status: { equals: 'published' } },
  })
  const currentTree = await payload.find({
    ...read,
    collection: 'pages',
    select: tree,
    where: scope,
    draft: true,
  })
  const drafts = currentTree.docs
    .filter((p) => p._status === 'draft' && (!id || p.id === id))
    .map((p) => p.id)
  const indexed = !id && !req && process.env.ARVE_REVIEW_FULL !== '1'
  const cache = bodies.get(payload) ?? new Map<string, Map<number, Page>>()
  const staged = new Map<string, Map<number, Page>>()
  async function hydrate(draft: boolean, visible: { id: number; updatedAt: string }[]) {
    const key = digest([user.id, user.memberships, user.isAdministrator, user.accountKind, draft])
    const previous = indexed ? cache.get(key) : undefined
    const rows = new Map<number, Page>()
    const ids = visible.flatMap((row) => {
      const old = previous?.get(row.id)
      if (!old || !row.updatedAt || old.updatedAt !== row.updatedAt) return [row.id]
      rows.set(row.id, old)
      return []
    })
    if (ids.length) {
      const result = await payload.find({
        ...read,
        collection: 'pages',
        draft,
        where: { id: { in: ids }, ...(!draft ? { _status: { equals: 'published' as const } } : {}) },
      })
      for (const page of result.docs) rows.set(page.id, page)
    }
    staged.set(key, rows)
    return { docs: visible.flatMap((p) => rows.get(p.id) ?? []) }
  }
  const publicPages = await hydrate(
    false,
    publishedTree.docs.filter((p) => !id || p.id === id),
  )
  const latest = await hydrate(
    true,
    currentTree.docs.filter((p) => drafts.includes(p.id)),
  )
  if (indexed) {
    if (cache.size >= 12) cache.clear()
    for (const [key, rows] of staged) cache.set(key, rows)
    bodies.set(payload, cache)
  }
  return { systems, publishedTree, currentTree, drafts, publicPages, latest }
}

async function readReview(
  session: Session,
  id: number | undefined,
  notes?: Map<string, Decision>,
  req?: PayloadRequest,
) {
  const { payload } = session
  const result = await loadPages(session, id, req)
  if (!result) return { rows: [], detail: undefined, stand: undefined }
  const { systems, publishedTree, currentTree, drafts, publicPages, latest } = result
  const packages = await loadPackagesFromEnv().catch(() => [])
  const release = await rendererRevision()
  const index = await continuityStore.read()
  const rows: Row[] = []
  let detail: Detail | undefined
  for (const system of systems.docs) {
    const belongs = (p: Pick<Page, 'designSystem'>) => relationId(p.designSystem) === system.id
    const pub = publishedTree.docs.filter(belongs),
      current = currentTree.docs.filter(belongs)
    const publishedByID = new Map(publicPages.docs.filter(belongs).map((p) => [p.id, p]))
    const selected = [...publishedByID.values()]
      .filter((p) => !drafts.includes(p.id))
      .concat(latest.docs.filter(belongs))
    if (!selected.length) continue
    const candidates = selected.flatMap((p) =>
      [publishedByID.get(p.id), p._status === 'draft' ? p : undefined].filter((x): x is Page => !!x),
    )
    const resolveEvidence = await evidenceResolver(
      payload,
      system.id,
      req,
      packages,
      release,
      id ? undefined : publishedByID,
    )
    const projected = await resolveExamples(payload, candidates, system.id, req, packages)
    function side(p: Page, href: string): Side {
      const data = projected[candidates.indexOf(p)]
      const examples: Example[] = (data.content ?? []).flatMap((b: any) => {
        if (!['externalEmbed', 'extensionExample'].includes(b.blockType)) return []
        const external = b.blockType === 'externalEmbed'
        const source = external ? b.url : resolvePackageBinding(packages, b, []).renderUrl
        return [
          {
            key: b.blockId || b.id,
            name: external
              ? b.title || 'Externes Beispiel'
              : b.packageId + ' @ ' + b.packageVersion + ' / ' + b.entryId,
            source: source ?? '',
            url: external ? (b.embedState === 'enabled' ? source : '') : (b.exampleRenderUrl ?? ''),
            state: b.embedState ?? b.exampleState,
            alternative: b.alternativeText ?? '',
          },
        ]
      })
      const media: string[] = []
      JSON.stringify(p.content, (k, v) => {
        if (k === 'url' && typeof v === 'string' && /\.(svg|webp|png|jpe?g)([?#]|$)/i.test(v)) media.push(v)
        return v
      })
      return {
        href,
        date: p.updatedAt,
        version: digest(p),
        examples,
        media,
        by: p._status === 'published' ? (p.publication?.publishedBy ?? undefined) : undefined,
      }
    }
    for (const p of selected) {
      const old = publishedByID.get(p.id)
      const published = old ? side(old, pathFor(system.slug, old, pub)) : undefined
      const draft = p._status === 'draft' ? side(p, draftPreviewHref(p.id)) : undefined

      const path = pathFor(system.slug, p, current)
      const targets = (p.content ?? []).flatMap((b) =>
        b.blockType === 'presentationCard' ? [b.pageSlug] : [],
      )
      const links = current
        .filter((t) => targets.includes(t.slug))
        .map((t) => [t.id, pathFor(system.slug, t, current)])
        .sort()
      const evidence = await resolveEvidence(p)
      const prior = old && draft ? await resolveEvidence(old) : evidence
      const check =
        p.editorialStatus === 'checked' ? pageCheck(p, evidence, system.updatedAt, index) : undefined
      const stamp = reviewStamp(
        release,
        system.updatedAt,
        [published, prior.hash],
        check ? [draft, evidence.hash, check.valid, check.entry?.run] : [draft, evidence.hash],
        path,
        links,
      )
      const needsReview = !!check && !check.valid
      if (!notes) return { stand: { stamp, page: p, needsReview }, rows: [], detail: undefined }
      const issues = new Set<string>(evidence.unresolved)
      if (check?.message) issues.add(check.message)
      if (!path || (published && !published.href)) issues.add('Pfad nicht auflösbar')
      if (published && published.href !== path) issues.add('Pfad geändert')
      for (const ex of [...(published?.examples ?? []), ...(draft?.examples ?? [])])
        if (ex.state !== 'enabled' || !ex.url)
          issues.add(
            ex.name.split(' / ')[0] +
              ' · ' +
              (ex.state === 'blocked'
                ? 'gesperrt'
                : ex.state === 'disabled'
                  ? 'deaktiviert'
                  : 'nicht verfügbar'),
          )
      if (targets.some((slug) => !current.some((page) => page.slug === slug))) issues.add('Kartenziel fehlt')
      if (
        links.some(([targetId, targetPath]) => {
          const previous = pub.find((t) => t.id === targetId)
          return !previous || pathFor(system.slug, previous, pub) !== targetPath
        })
      )
        issues.add('Kartenziel im Entwurf')
      const changes = draft ? changesBetween(old, p) : []
      const decision = notes.get(preferenceKey(p.id))
      const stale = !!decision && decision.stamp !== stamp
      if (stale) issues.add('Prüfstand geändert')
      let chapter: (typeof current)[number] = p
      const seen = new Set<number>()
      while (!seen.has(chapter.id)) {
        seen.add(chapter.id)
        const up = current.find((a) => a.id === relationId(chapter.parent))
        if (!up || up.structureRole === 'home') break
        chapter = up
      }
      const row: Row = {
        id: p.id,
        title: p.title,
        system: system.name,
        chapter: chapter.title,
        path,
        date: p.updatedAt,
        editorial: draft
          ? {
              draft: 'Entwurf',
              review: 'Im Review',
              clarify: 'Änderungen angefordert',
              checked: needsReview ? 'Erneut prüfen' : 'Freigegeben',
            }[p.editorialStatus ?? 'draft']
          : undefined,
        status: !published
          ? 'Ohne Veröffentlichung'
          : !draft
            ? 'Veröffentlicht'
            : changes.length
              ? 'Geändert'
              : 'Identischer Entwurf',
        count: changes.length,
        areas: [...new Set(changes.map((c) => c.label.split(' → ')[0]))].slice(0, 3),
        stamp,
        issues: [...issues],
        checkGroup: check?.group,
        decision,
        stale,
      }
      rows.push({ ...row, decision: decision && { ...decision, note: '', evidence: [] } })
      if (id === p.id)
        detail = {
          canDecide:
            session.user.accountKind === 'human' && hasSystemRole(session.user, system.id, 'publisher'),
          row,
          published,
          draft,
          changes,
          editorialNote: p.editorialNote,
          edit: payload.config.routes.admin + '/collections/pages/' + p.id,
          findings: check?.entry?.findings,
          release,
        }
    }
  }
  return {
    stand: undefined,
    rows: rows.sort((a, b) => Number(!!b.count) - Number(!!a.count) || b.date.localeCompare(a.date)),
    detail,
  }
}
