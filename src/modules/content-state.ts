import {arveRegistry} from './native'
import type {PublishedModuleState} from './publication-state'

/** Stored content is preserved; unavailable contributions become non-executing semantic content. */
export function projectModuleContent<T extends {content?: any[] | null}>(pages: readonly T[], state: PublishedModuleState): T[] {
  const states = new Map(state.modules.map(module => [module.moduleId, module.state]))
  return pages.map(page => !Array.isArray(page.content) ? page : ({...page, content: page.content.map(block => {
    const owner = arveRegistry.blockOwner(block.blockType)
    if (!owner) return block
    const moduleState = states.get(owner) ?? (state.configurationPublished ? 'unavailable' : 'enabled')
    return {...block, moduleState, moduleAlternative: moduleState === 'enabled' ? undefined : arveRegistry.semanticText(block),
      ...(moduleState !== 'enabled' && block.blockType === 'extensionExample' ? {exampleState:moduleState,exampleRenderUrl:null} : {}),
      ...(moduleState !== 'enabled' && block.blockType === 'externalEmbed' ? {embedState:moduleState} : {}),
    }
  })}))
}
