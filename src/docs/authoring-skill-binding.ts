export const defaultAuthoringSkills: Record<string, string> = {
  component: 'arve-component-handbook',
  pattern: 'arve-pattern-handbook',
  layout: 'arve-page-layouts-handbook',
}

export type AuthoringSkillBinding = {
  mode?: 'inherit' | 'override' | 'detached' | null
  override?: string | null
  chapterSkill?: string | null
  pageType?: string | null
}

/** Page override → nearest chapter default → page-type default → none. */
export function resolveAuthoringSkill(binding: AuthoringSkillBinding): {skill: string | null; source: 'override' | 'chapter' | 'page-type' | 'detached' | 'none'} {
  if (binding.mode === 'detached') return {skill: null, source: 'detached'}
  if (binding.mode === 'override' && binding.override) return {skill: binding.override, source: 'override'}
  if (binding.chapterSkill) return {skill: binding.chapterSkill, source: 'chapter'}
  const fallback = binding.pageType ? defaultAuthoringSkills[binding.pageType] : undefined
  return fallback ? {skill: fallback, source: 'page-type'} : {skill: null, source: 'none'}
}

/** Resolves the binding for a page inside its own published tree. */
export function resolvePageAuthoringSkill(page: any, pages: any[]): {skill: string | null; source: 'override' | 'chapter' | 'page-type' | 'detached' | 'none'} {
  const byId = new Map(pages.map(candidate => [candidate.id, candidate]))
  let chapterSkill: string | null = null
  let parentId = typeof page.parent === 'object' ? page.parent?.id : page.parent
  const seen = new Set<number>()
  while (parentId && !seen.has(parentId)) {
    seen.add(parentId)
    const parent = byId.get(parentId) as any
    if (!parent) break
    if (parent.authoringSkillMode !== 'detached' && parent.authoringSkill) { chapterSkill = parent.authoringSkill; break }
    parentId = typeof parent.parent === 'object' ? parent.parent?.id : parent.parent
  }
  return resolveAuthoringSkill({mode: page.authoringSkillMode, override: page.authoringSkill, chapterSkill, pageType: page.pageType})
}
