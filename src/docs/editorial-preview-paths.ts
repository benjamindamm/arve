export type EditorialActions = { editHref: string; hasDraft: boolean }
export type DraftPageActions = { editHref: string; publishedHref?: string }

export const draftPreviewHref = (id: number | string) => `/redaktion/vorschau/${id}`
export const editorialActionsHref = (id: number) => `/redaktion/aktionen/${id}`

export function editorialPageId(value: string) {
  if (!/^[1-9][0-9]*$/.test(value)) return undefined
  const id = Number(value)
  return Number.isSafeInteger(id) ? id : undefined
}

export function draftArtifactHref(id: number, revision: string, path: string, inline: boolean) {
  return `${draftPreviewHref(id)}/dateien/${encodeURIComponent(revision)}/${path.split('/').map(encodeURIComponent).join('/')}${inline ? '?anzeige=inline' : ''}`
}
