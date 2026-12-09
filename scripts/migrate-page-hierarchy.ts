/** Preview by default; writes only with --apply. Structural migration, no content changes. */
import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import {readFile} from 'node:fs/promises'
import config from '../src/payload.config'

type Update = {id: number; slug: string; structureRole: string; chapterRole: string | null; pathMode: string; parent: number | null}

const shadcn = {
  slug: 'shadcn',
  home: 'shadcn-uebersicht',
  chapters: {'shadcn-grundlagen': 'foundation', 'shadcn-komponenten': 'component', 'shadcn-patterns': 'pattern', 'shadcn-layout': 'layout', 'shadcn-datenvisualisierung': 'guide'},
  subchapters: {'shadcn-page-layouts': 'layout'},
}
const bootstrap = {
  slug: 'bootstrap',
  home: 'bootstrap-uebersicht',
  chapters: {'bootstrap-grundlagen': 'foundation', 'bootstrap-komponenten': 'component', 'bootstrap-patterns': 'pattern', 'bootstrap-layouts': 'layout'},
  subchapters: {},
}
const systems = [shadcn, bootstrap]
const typeChapter: Record<string, string | undefined> = {foundation: 'foundation', component: 'component', pattern: 'pattern', layout: 'layout', guide: 'guide'}

const snapshot=JSON.parse(await readFile('scripts/content/handbook-snapshot.json','utf8'))
const oldParent = (system: string, slug: string) => {
  const systemSnapshot=snapshot.systems.find((entry:any)=>entry.system.slug===system)
  return systemSnapshot?.pages.find((page:any)=>page.slug===slug)?.parent as string | undefined
}
const oldAncestry = (system: string, slug: string) => {
  const systemSnapshot=snapshot.systems.find((entry:any)=>entry.system.slug===system)
  const pages=systemSnapshot?.pages??[]
  const bySlug=new Map(pages.map((page:any)=>[page.slug,page]))
  const trail:string[]=[]
  let current:any=bySlug.get(slug)
  while(current&&trail.length<20){trail.unshift(current.slug);current=current.parent?bySlug.get(current.parent):undefined}
  return trail.some(part=>['shadcn-layout','shadcn-page-layouts','shadcn-datenvisualisierung'].includes(part))
}
const payload = await getPayload({config})
const apply = process.argv.includes('--apply')
try {
  const updates: Update[] = []
  for (const definition of systems) {
    const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: definition.slug}}, limit: 1, depth: 0})).docs[0]
    assert(system, `System ${definition.slug} fehlt`)
    const pages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, pagination: false, depth: 0, draft: true})).docs as any[]
    const bySlug = new Map(pages.map(page => [page.slug, page]))
    const chapterByRole = new Map<string, any>()
    for (const [slug, role] of Object.entries(definition.chapters)) {
      const page = bySlug.get(slug)
      assert(page, `Kapitel ${slug} fehlt`)
      chapterByRole.set(role, page)
    }
    const home = bySlug.get(definition.home)
    assert(home, `Startseite ${definition.home} fehlt`)
    const targetParent = new Map<number, number | null>()
    const targetRole = new Map<number, {structureRole: string; chapterRole: string | null}>()
    targetParent.set(home.id, null)
    targetRole.set(home.id, {structureRole: 'home', chapterRole: null})
    for (const [slug, role] of Object.entries(definition.chapters)) {
      const page = bySlug.get(slug)!
      targetParent.set(page.id, home.id)
      targetRole.set(page.id, {structureRole: 'chapter', chapterRole: role})
    }
    for (const [slug, role] of Object.entries(definition.subchapters)) {
      const page = bySlug.get(slug)!
      const parent = chapterByRole.get('layout')
      assert(parent, 'Layout-Kapitel fehlt')
      targetParent.set(page.id, parent.id)
      targetRole.set(page.id, {structureRole: 'subchapter', chapterRole: role})
    }
    for (const page of pages) {
      if (targetRole.has(page.id)) continue
      const role = typeChapter[page.pageType as string]
      const chapter = role ? chapterByRole.get(role) : undefined
      let parent = chapter?.id ?? null
      // Layout pages keep their existing nesting (subchapters, example groups) from the old tree.
      if (page.pageType === 'layout') {
        const previousParent = oldParent(definition.slug, page.slug)
        const currentParent = previousParent ? pages.find(candidate => candidate.slug === previousParent) : undefined
        if (currentParent) parent = currentParent.id
      }
      // Non-chapter overview/guide pages belong to the thematic guide chapter.
      if (!chapter && role === undefined) parent = chapterByRole.get('guide')?.id ?? home.id
      targetParent.set(page.id, parent)
      targetRole.set(page.id, {structureRole: 'page', chapterRole: null})
    }
    const ancestorSlugs = (id: number): string[] => {
      const result: string[] = []
      let current = pages.find(page => page.id === targetParent.get(id))
      while (current) {
        result.unshift(current.slug)
        current = pages.find(page => page.id === targetParent.get(current.id))
      }
      return result
    }
    for (const page of pages) {
      const role = targetRole.get(page.id)!
      const parent = targetParent.get(page.id) ?? null
      const pathMode = role.structureRole === 'page' || role.structureRole === 'subchapter'
        ? (oldAncestry(definition.slug, page.slug) ? 'ancestry' : 'flat')
        : 'flat'
      if (role.structureRole === page.structureRole && (role.chapterRole ?? null) === (page.chapterRole ?? null) && pathMode === (page.pathMode ?? null) && parent === (page.parent ?? null)) continue
      updates.push({id: page.id, slug: page.slug, structureRole: role.structureRole, chapterRole: role.chapterRole, pathMode, parent})
    }
  }
  console.log(JSON.stringify({mode: apply ? 'apply' : 'preview', changes: updates.length, updated: updates.slice(0, 25)}, null, 2))
  if (!apply) process.exit(0)
  const transactionID = await payload.db.beginTransaction()
  assert(transactionID, 'Transaktion erforderlich')
  const req = {transactionID}
  try {
    for (const update of updates) {
      const current = await payload.findByID({collection: 'pages', id: update.id, depth: 0, draft: true, overrideAccess: true, req})
      if (current.parent !== update.parent && current.publication?.reviewedHash) throw new Error(`Freigegebene Seite würde umgehängt: ${update.slug}`)
      await payload.update({collection: 'pages', id: update.id, data: {structureRole: update.structureRole, chapterRole: update.chapterRole, pathMode: update.pathMode, parent: update.parent} as any, draft: false, overrideAccess: true, req})
    }
    await payload.db.commitTransaction(transactionID)
    console.log(JSON.stringify({applied: updates.length}))
  } catch (error) {
    await payload.db.rollbackTransaction(transactionID)
    throw error
  }
} finally {
  await payload.destroy()
}
process.exit(0)
