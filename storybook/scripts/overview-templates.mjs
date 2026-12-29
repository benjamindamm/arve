import { foundationBindingIssue, foundationSourceIssue, foundationTemplate } from './foundation-overview.mjs'

// Canonical roles, not page names. Standalone Docs, Studio and new books use the
// same defaults. Older Markdown without an explicit key resolves by role.
export const overviewTemplates = {
  home: { key: 'arve.system-home', version: '1.0.0' },
  foundation: foundationTemplate,
  layout: { key: 'arve.layout-overview', version: '1.0.0' },
  pattern: { key: 'arve.pattern-catalog', version: '1.0.0' },
  guide: { key: 'arve.guide-overview', version: '1.0.0' },
  component: { key: 'arve.component-catalogue', version: '1.0.0' },
}

export const templateId = ({ key, version }) => key + '@' + version
// Optional lists shared by home, chapters and subchapters.
export const followUpSlots = ['next-steps', 'related-links']
export const homeTasks = ['home-page', 'home-flow', 'home-components']
export const homeReferences = ['home-foundations', 'home-collaboration']
export const homeSlots = ['home-tasks', ...homeTasks, 'home-references', ...homeReferences, 'home-example']
export const sketchParts = { single: 1, grid: 4, sections: 3, 'main-sidebar': 2 }

export function overviewRole(page) {
  if (page.role === 'home') return 'home'
  if (page.role === 'chapter' || page.role === 'subchapter') return page.chapterRole
}

export function showsCharts(page) {
  return (
    overviewRole(page) === 'guide' &&
    (Object.values(page.presentation?.sketches ?? {}).includes('comparison') ||
      page.sections.some((s) => s.name === 'data-viz-guide'))
  )
}

function bindingIssue(page) {
  const role = overviewRole(page)
  const binding = page.presentation
  if (!role) {
    if (binding && Object.values(overviewTemplates).some((t) => t.key === binding.key))
      return 'Eine Übersichtsvorlage kann keiner Fachseite zugeordnet werden.'
    return
  }
  const expected = overviewTemplates[role]
  if (binding != null && (binding.key !== expected.key || binding.version !== expected.version))
    return 'Unpassende Übersichtsvorlage. Erwartet wird ' + templateId(expected) + '.'
  // Keep legacy prose readable. Explicitly named slots must actually render
  // their heading, icon and links, even after a Markdown edit outside Studio.
  for (const { name, text } of page.sections) {
    if (
      followUpSlots.includes(name) &&
      !text
        ?.trim()
        .split(/\r?\n/)
        .filter((line) => line.trim())
        .every((line) => /^- \[[^\]]+\]\([^)]+\)\s*$/.test(line))
    )
      return name + ' · Pro Zeile einen Link als Listeneintrag angeben.'
    if (role === 'home' && name?.startsWith('home-')) {
      if (!homeSlots.includes(name)) return 'Unbekannter Platz auf dem Systemstart · ' + name
      const prefix = name === 'home-tasks' || name === 'home-references' ? '## ' : '### '
      if (!text?.startsWith(prefix) || !text.slice(prefix.length).split('\n')[0].trim())
        return name + ' · Die erste Zeile braucht eine Überschrift mit ' + prefix.trim() + '.'
    }
    if (role === 'layout' && name?.startsWith('guide-sketch-') && !Object.hasOwn(sketchParts, name.slice(13)))
      return 'Unbekannte Layoutskizze · ' + name
  }
}

export function overviewBindingIssue(page) {
  return foundationBindingIssue(page) ?? bindingIssue(page)
}

export function overviewSourceIssue(page, byId) {
  return foundationSourceIssue(page, byId) ?? bindingIssue(page)
}
