import { PortalLink } from './PortalLink'
import { addons } from 'storybook/preview-api'
import { SELECT_STORY } from 'storybook/internal/core-events'
import { Handbook } from './Page'

function navigate({ id, mode }) {
  if (parent === window) return false
  // Links.jsx carries the section in this preview. Asking the manager to
  // scroll as well creates two history entries for the same destination.
  addons.getChannel().emit(SELECT_STORY, { storyId: id, viewMode: mode })
  return true
}
export function Native({ data, model, renderExampleTools }) {
  return (
    <>
      <PortalLink page={data} />
      <Handbook data={data} model={model} navigate={navigate} renderExampleTools={renderExampleTools} />
    </>
  )
}
