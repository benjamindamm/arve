import { Native } from '../../../view/Native'
import model from '../.generated/docs/navigation.json'

export function Page({ data }) {
  return <Native data={data} model={model} />
}
