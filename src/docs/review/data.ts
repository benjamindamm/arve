import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import type { Page } from '../../payload-types'
import { editorialSession } from '../editorial-preview'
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
function valid(v: any): v is Decision {
  return (
    ['Geprüft', 'Klären'].includes(v?.status) &&
    typeof v.stamp === 'string' &&
    typeof v.note === 'string' &&
    typeof v.date === 'string' &&
    Number.isFinite(Date.parse(v.date)) &&
    Array.isArray(v.evidence) &&
    v.evidence.every(
      (e: any) =>
        Array.isArray(e?.items) &&
        e.items.every((i: unknown) => typeof i === 'string') &&
        Array.isArray(e.states),
    )
  )
}
function pathFor(slug: string, p: Parameters<typeof pagePath>[1], pages: Parameters<typeof pagePath>[2]) {
  if (p.structureRole === 'home') return '/systems/' + encodeURIComponent(slug)
  try {
    return pagePath(slug, p, pages)
  } catch {
    return ''
  }
}
export async function reviewData(headers: Headers, id?: number) {
  const session = await editorialSession(headers)
  if (!session) return null
  const { payload, user } = session
  const read = { user, overrideAccess: false, depth: 0, pagination: false } as const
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
  const [systems, publishedTree, currentTree, prefs, packages, release] = await Promise.all([
    payload.find({ ...read, collection: 'design-systems' }),
    payload.find({
      ...read,
      collection: 'pages',
      select: tree,
      draft: false,
      where: { _status: { equals: 'published' } },
    }),
    payload.find({ ...read, collection: 'pages', select: tree, draft: true }),
    payload.find({ ...read, collection: 'payload-preferences', where: { key: { like: 'arve-review-' } } }),
    loadPackagesFromEnv().catch(() => []),
    process.env.NODE_ENV === 'development'
      ? Promise.resolve('Entwicklung')
      : readFile('.next/BUILD_ID', 'utf8')
          .then((s) => s.trim())
          .catch(() => 'Entwicklung'),
  ])
  const drafts = currentTree.docs
    .filter((p) => p._status === 'draft' && (!id || p.id === id))
    .map((p) => p.id)
  const [publicPages, latest] = await Promise.all([
    payload.find({
      ...read,
      collection: 'pages',
      draft: false,
      where: { _status: { equals: 'published' }, ...(id ? { id: { equals: id } } : {}) },
    }),
    drafts.length
      ? payload.find({ ...read, collection: 'pages', draft: true, where: { id: { in: drafts } } })
      : { docs: [] },
  ])
  const saved = new Map(prefs.docs.map((p) => [p.key, p.value]))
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
    const projected = await resolveExamples(payload, candidates, system.id)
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
        version: digest(p).slice(0, 10),
        examples,
        media,
        by: p._status === 'published' ? (p.publication?.publishedBy ?? undefined) : undefined,
      }
    }
    for (const p of selected) {
      const old = publishedByID.get(p.id)
      const published = old ? side(old, pathFor(system.slug, old, pub)) : undefined
      const draft = p._status === 'draft' ? side(p, draftPreviewHref(p.id)) : undefined
      const changes = draft ? changesBetween(old, p) : []
      const issues = new Set<string>()
      const path = pathFor(system.slug, p, current)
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
      const targets = (p.content ?? []).flatMap((b) =>
        b.blockType === 'presentationCard' ? [b.pageSlug] : [],
      )
      if (targets.some((slug) => !current.some((page) => page.slug === slug))) issues.add('Kartenziel fehlt')
      const links = current
        .filter((t) => targets.includes(t.slug))
        .map((t) => [t.id, pathFor(system.slug, t, current)])
        .sort()
      if (
        links.some(([targetId, targetPath]) => {
          const previous = pub.find((t) => t.id === targetId)
          return !previous || pathFor(system.slug, previous, pub) !== targetPath
        })
      )
        issues.add('Kartenziel im Entwurf')
      const stamp = digest([release, system.updatedAt, published, draft, path, links])
      const value = saved.get(preferenceKey(p.id)),
        decision = valid(value) ? value : undefined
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
              checked: 'Freigegeben',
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
        decision,
        stale,
      }
      rows.push({ ...row, decision: decision && { ...decision, note: '', evidence: [] } })
      if (id === p.id)
        detail = {
          row,
          published,
          draft,
          changes,
          editorialNote: p.editorialNote,
          edit: payload.config.routes.admin + '/collections/pages/' + p.id,
          release,
        }
    }
  }
  return {
    rows: rows.sort((a, b) => Number(!!b.count) - Number(!!a.count) || b.date.localeCompare(a.date)),
    detail,
  }
}
