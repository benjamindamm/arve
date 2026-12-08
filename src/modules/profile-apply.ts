import type {Payload, PayloadRequest} from 'payload'
import {publishedModuleState} from './publication-state'
import type {StructureProfile} from './profiles'

export type ChapterStatus = 'existing' | 'new' | 'conflict'
export type ProfileChapterPreview = {key: string; title: string; pageType: string; status: ChapterStatus; pageId?: number}
export type ProfilePreview = {
  chapters: ProfileChapterPreview[]
  disabledModules: string[]
  counts: {existing: number; new: number; conflict: number}
}

/** Read-only comparison: existing chapter mappings, additions, slug conflicts and disabled contributions. */
export async function previewProfile(payload: Payload, system: number | string, profile: StructureProfile): Promise<ProfilePreview> {
  const systemDoc = await payload.findByID({collection: 'design-systems', id: system as any, depth: 0, overrideAccess: true})
  const pages = await payload.find({collection: 'pages', where: {designSystem: {equals: system}}, draft: true, pagination: false, depth: 0, overrideAccess: true})
  const byKey = new Map(pages.docs.filter(page => page.profileChapterKey).map(page => [page.profileChapterKey as string, page]))
  const states = await publishedModuleState(payload, system)
  const enabled = new Map(states.modules.map(module => [module.moduleId, module.state]))
  const disabledModules = [...new Set(profile.chapters.flatMap(chapter => (chapter.modules ?? []).map(module => module.moduleId)))].filter(id => enabled.get(id) !== 'enabled')
  const chapters = profile.chapters.map(chapter => {
    const existing = byKey.get(chapter.key)
    if (existing) return {key: chapter.key, title: chapter.title, pageType: chapter.pageType, status: 'existing' as const, pageId: existing.id}
    const clash = pages.docs.find(page => page.slug === `${systemDoc.slug}-${chapter.key}`)
    return {key: chapter.key, title: chapter.title, pageType: chapter.pageType, status: clash ? 'conflict' as const : 'new' as const}
  })
  return {
    chapters,
    disabledModules,
    counts: {
      existing: chapters.filter(chapter => chapter.status === 'existing').length,
      new: chapters.filter(chapter => chapter.status === 'new').length,
      conflict: chapters.filter(chapter => chapter.status === 'conflict').length,
    },
  }
}

function questionsBlock(questions: string[]) {
  const paragraph = (text: string) => ({type: 'paragraph', version: 1, children: [{type: 'text', version: 1, text}]})
  return {
    blockType: 'text',
    body: {root: {type: 'root', version: 1, direction: null, format: '', indent: 0, children: [paragraph('Autorenfragen'), ...questions.map(paragraph)]}},
  }
}

/** Creates only missing chapter drafts after explicit confirmation; never overwrites authored content. */
export async function applyProfile(payload: Payload, system: number | string, profile: StructureProfile, {req, confirmed}: {req: PayloadRequest; confirmed: boolean}) {
  if (!confirmed) throw new Error('Profile application requires an explicit confirmation.')
  const preview = await previewProfile(payload, system, profile)
  const systemDoc = await payload.findByID({collection: 'design-systems', id: system as any, depth: 0, overrideAccess: true, req})
  const created: number[] = []
  for (const [index, chapter] of profile.chapters.entries()) {
    const entry = preview.chapters[index]
    if (!entry || entry.status !== 'new') continue
    const page = await payload.create({
      collection: 'pages',
      data: {
        title: chapter.title,
        slug: `${systemDoc.slug}-${chapter.key}`,
        designSystem: system as any,
        pageType: chapter.pageType as any,
        profileChapterKey: chapter.key,
        content: [questionsBlock(chapter.questions) as any],
        _status: 'draft',
        editorialStatus: 'draft',
      },
      draft: true,
      req,
    })
    created.push(page.id)
  }
  return {created, previewAfter: await previewProfile(payload, system, profile)}
}
