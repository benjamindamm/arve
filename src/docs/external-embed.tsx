import {ExampleAlternative} from './extension-example-fallback'
import {ExternalEmbedHost} from './external-embed-host'

type EmbedBlock = {
  url: string
  title: string
  height?: number | null
  alternativeTitle?: string | null
  alternativeText?: string | null
  embedState?: 'enabled' | 'blocked' | 'unavailable' | 'disabled'
}

/** Pure renderer: the live adapter has already checked the allowlist and deny list. */
export function ExternalEmbed(block: EmbedBlock) {
  const alternative = {title: block.alternativeTitle ?? null, text: block.alternativeText ?? null}
  if (block.embedState !== 'enabled') return <ExampleAlternative state={block.embedState === 'blocked' || block.embedState === 'disabled' ? block.embedState : 'unavailable'} alternative={alternative}/>
  return <ExternalEmbedHost url={block.url} title={block.title} height={block.height ?? 480} alternative={alternative}/>
}
