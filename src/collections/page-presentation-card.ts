import type {Block} from 'payload'

/** Bounded schematic previews for overview cards; no free renderer keys from content. */
export const presentationPreviews = ['palette', 'typography', 'spacing', 'shape', 'icons', 'motion', 'interaction', 'layout', 'themes'] as const
export type PresentationPreview = (typeof presentationPreviews)[number]

export const presentationPreviewLabels: Record<PresentationPreview, string> = {
  palette: 'Farbpalette',
  typography: 'Typografie',
  spacing: 'Abstände',
  shape: 'Form und Ebenen',
  icons: 'Icons',
  motion: 'Bewegung',
  interaction: 'Interaktion',
  layout: 'Layout',
  themes: 'Themes und Zustände',
}

export const presentationCardBlock: Block = {
  slug: 'presentationCard',
  labels: {singular: 'Darstellungskarte', plural: 'Darstellungskarten'},
  fields: [
    {name: 'title', type: 'text', label: 'Titel', required: true, maxLength: 200},
    {name: 'summary', type: 'textarea', label: 'Kurzbeschreibung', maxLength: 500},
    {name: 'preview', type: 'select', label: 'Vorschau', required: true, defaultValue: 'palette',
      options: presentationPreviews.map(value => ({value, label: presentationPreviewLabels[value]}))},
    {name: 'pageSlug', type: 'text', label: 'Zielseite (URL-Kennung)', required: true, maxLength: 160, admin: {description: 'Stabile URL-Kennung einer Seite im selben Design-System, z. B. shadcn-farben.'}},
  ],
}

export function presentationCardText(block: {title?: string | null; summary?: string | null; preview?: string | null; pageSlug?: string | null}) {
  return [block.title, block.summary, block.preview && 'Vorschau: ' + (presentationPreviewLabels as Record<string, string>)[block.preview], block.pageSlug && 'Seite: ' + block.pageSlug].filter(Boolean).join(' — ')
}
