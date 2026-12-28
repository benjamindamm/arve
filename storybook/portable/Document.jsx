import { addons } from 'storybook/preview-api'
import { CURRENT_STORY_WAS_SET } from 'storybook/internal/core-events'
import { Native } from '../view/Native'

// Every Docs entry points to this same compiled MDX module. The channel also
// knows the active ID when the manager reuses an already loaded preview.
export function Document() {
  const current = addons.getChannel().last(CURRENT_STORY_WAS_SET)?.[0]
  const id = current?.storyId ?? new URLSearchParams(location.search).get('id')
  const { pages, model } = globalThis.__ARVE__
  const page = pages[id]
  if (!page) return <p>Diese Seite ist nicht im Handbuch enthalten.</p>
  return <Native key={id} data={page} model={model} />
}
