import {ExampleAlternative} from './extension-example-fallback'
import {ExtensionExampleHost} from './extension-example-host'

type ExampleBlock = {
  packageId: string
  packageVersion: string
  entryId: string
  props?: unknown
  alternativeTitle?: string | null
  alternativeText?: string | null
  exampleState?: 'enabled' | 'unavailable' | 'blocked' | 'disabled'
  exampleRenderUrl?: string | null
}

/** Pure renderer: the live data adapter resolves the package; pages never carry render URLs. */
export function ExtensionExample(block: ExampleBlock) {
  const alternative = {title: block.alternativeTitle ?? null, text: block.alternativeText ?? null}
  if (block.exampleState !== 'enabled' || !block.exampleRenderUrl) {
    return <ExampleAlternative state={block.exampleState === 'blocked' || block.exampleState === 'disabled' ? block.exampleState : 'unavailable'} alternative={alternative} />
  }
  return <ExtensionExampleHost renderUrl={block.exampleRenderUrl} props={block.props} alternative={alternative} />
}
