import { PortalLink } from './PortalLink'
import { addons } from 'storybook/preview-api'
import { SELECT_STORY } from 'storybook/internal/core-events'
import { Handbook } from './Page'

function navigate({ id, mode, fragment }) {
  if (parent === window) return false
  addons.getChannel().emit(SELECT_STORY, { storyId: id, viewMode: mode, scrollTo: fragment })
  return true
}
export function Native({ data, model }) {
  return (
    <>
      <PortalLink page={data} />
      <Handbook data={data} model={model} navigate={navigate} />
    </>
  )
}
