import { Native } from '../../../view/Native'
import model from '../.generated/docs/navigation.json'
import { ExampleCode } from './ExampleCode'

export function Page({ data, stories }) {
  function renderExampleTools(example) {
    const code = stories?.[example.storyExport]?.parameters?.docs?.source?.code
    return code && <ExampleCode key={example.story} data={example} code={code} />
  }
  return <Native data={data} model={model} renderExampleTools={renderExampleTools} />
}
