/** Canonical page types shared by the handbook, navigation and validation. */
export const pageTypeKeys = ['overview', 'foundation', 'layout', 'pattern', 'component', 'guide'] as const

export type PageTypeKey = (typeof pageTypeKeys)[number]

export const pageTypeLabels: Record<PageTypeKey, string> = {
  overview: 'Übersicht',
  foundation: 'Grundlagen',
  layout: 'Layout',
  pattern: 'UX-Pattern',
  component: 'Komponente',
  guide: 'Leitfaden',
}

export function isPageType(value: unknown): value is PageTypeKey {
  return typeof value === 'string' && (pageTypeKeys as readonly string[]).includes(value)
}
