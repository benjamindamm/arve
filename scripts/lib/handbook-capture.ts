import {componentReleaseOf} from '../../src/docs/component-release'
import {mapHomeTargets} from '../../src/docs/system-home-template'

/** Only the public reference systems are allowlisted; the capture stays read-only. */
export const referenceSystems = ['shadcn', 'bootstrap'] as const

const clean = (x: any): any => Array.isArray(x) ? x.map(clean) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k, v]) => !['id', 'createdAt', 'updatedAt'].includes(k) && v != null).map(([k, v]) => [k, clean(v)])) : x
const pick = (x: any, keys: string[]) => clean(Object.fromEntries(keys.filter(k => x[k] != null).map(k => [k, x[k]])))

const pageFields = ['title', 'system', 'pageType', 'presentation', 'searchMetadata', 'template', 'homeTemplate', 'externalLinks', 'order', 'summary', 'editorialStatus', 'editorialNote', 'editorialOwner', 'component', 'contract', 'demo', 'slug', 'content', '_status', 'structureRole', 'chapterRole', 'pathMode', 'authoringSkillMode', 'authoringSkill', 'catalogue']
const implementationKeys = ['name', 'platform', 'releaseStatus', 'packageName', 'packageVersion', 'owner', 'contexts', 'contract', 'verification', '_status']

/**
 * Materializes the committed seed for every allowlisted system. Media stay as
 * numeric references here; the caller copies the binaries and rewrites them.
 */
export async function captureHandbookSnapshot(payload: any, options: {allowlist?: readonly string[]; sourceCommit: string; capturedAt?: string}) {
  const allowlist = options.allowlist ?? referenceSystems
  const categories = (await payload.find({collection: 'catalogue-categories', depth: 0, pagination: false, sort: 'order'})).docs as any[]
  const categoryById = new Map(categories.map(category => [category.id, category.key]))
  const authoringSkills = (await payload.find({collection: 'authoring-skills', depth: 0, pagination: false})).docs as any[]
  const mediaIDs = new Map<number, string>()
  const systems: any[] = []
  for (const slug of allowlist) {
    const {docs: [system]} = await payload.find({collection: 'design-systems', where: {slug: {equals: slug}}, depth: 0, limit: 1})
    if (!system) {
      if (slug === 'shadcn') throw Error('shadcn missing')
      continue
    }
    const {docs: publishedPages} = await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {_status: {equals: 'published'}}]}, depth: 0, pagination: false, draft: false})
    // A reference system that has not published its start page yet ships its editorial drafts; the start page decides, not the slug.
    const draftSystem = !publishedPages.some((page: any) => page.id === system.home)
    const {docs: draftPages} = draftSystem ? await payload.find({collection: 'pages', where: {and: [{designSystem: {equals: system.id}}, {_status: {equals: 'draft'}}]}, depth: 0, pagination: false, draft: true}) : {docs: [] as any[]}
    const pages = [...publishedPages, ...draftPages]
    if (!pages.length) continue
    const ids = new Map<number, string>(pages.map((page: any) => [page.id, page.slug]))
    const pageData = pages.map((doc: any) => {
      const row = pick(doc, pageFields)
      if (doc.parent) {
        if (!ids.has(doc.parent)) throw Error('External parent')
        row.parent = ids.get(doc.parent)
      }
      row.structureRole = row.structureRole ?? 'page'
      row.pathMode = row.pathMode ?? 'flat'
      row.authoringSkillMode = row.authoringSkillMode ?? 'inherit'
      if (row.homeTemplate) row.homeTemplate = mapHomeTargets(row.homeTemplate, (target: number) => ids.has(target) ? ids.get(target) : null)
      if (row.catalogue?.category) row.catalogue = {...row.catalogue, category: categoryById.get(row.catalogue.category)}
      for (const block of row.content ?? []) if (block.blockType === 'guideline' && block.image) mediaIDs.set(block.image, ids.get(doc.id) as string)
      return row
    }).sort((a: any, b: any) => a.slug.localeCompare(b.slug))
    const {docs: implementations} = await payload.find({collection: 'implementations', depth: 0, pagination: false, draft: draftSystem, where: {and: [{componentPage: {in: [...ids.keys()]}}, {_status: {equals: draftSystem ? 'draft' : 'published'}}]}})
    const revisions = new Set(pages.filter(page => page.component).map(page => page.contract?.revision))
    const contractRevision = revisions.size ? [...revisions][0] : undefined
    if (revisions.size > 1 || (contractRevision && !/^[a-f0-9]{64}$/.test(contractRevision))) throw Error('Snapshot format requires one explicit contract revision per system')
    const impl = implementations.map((doc: any) => ({...pick(doc, implementationKeys), componentPage: ids.get(doc.componentPage)}))
    systems.push({
      system: {...pick(system, ['name', 'slug', 'description', 'theme', 'guidance']), ...(componentReleaseOf(system) ? {componentRelease: componentReleaseOf(system)} : {}), home: ids.get(system.home as number)},
      ...(contractRevision ? {contractRevision} : {}),
      pages: pageData,
      implementations: impl,
    })
  }
  return {
    snapshot: {
      format: 3,
      catalogueCategories: categories.map(category => ({key: category.key, title: category.title, hint: category.hint, order: category.order})),
      authoringSkills: authoringSkills.filter(skill => (skill.status ?? 'published') === 'published').map(skill => ({skillId: skill.skillId, title: skill.title, description: skill.description, scope: skill.scope, status: skill.status ?? 'published', baseSkillId: skill.baseSkillId, revision: skill.revision ?? '', files: skill.files})),
      sourceCommit: options.sourceCommit,
      capturedAt: options.capturedAt ?? new Date().toISOString(),
      systems,
      media: [] as any[],
    },
    mediaIDs,
  }
}
