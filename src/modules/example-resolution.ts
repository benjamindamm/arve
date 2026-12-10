import {resolvePackageBinding, type LoadedPackage} from './package-intake'
import {resolveEmbedState} from './embed-validation'
import {exampleRenderUrlAtBase, staticExampleRenderUrl} from './static-example-url'

export type ExampleResolutionInput = {
  /** Allowlisted example origins (extension-origins, enabled). */
  allowed: readonly string[]
  /** Denied example origins (extension-origin-blocks). */
  blocked: readonly string[]
  /** Packages registered on the current host; URL embeds do not need any. */
  packages?: readonly LoadedPackage[]
  /** Publication prefix for static builds. Null/undefined keeps the registered origin. */
  staticBasePath?: string | null
  /** Public base of prebuilt example artifacts for the live CMS, e.g. `/examples`. */
  staticExamplesBase?: string | null
}

export {staticExampleRenderUrl} from './static-example-url'

/** Pure resolution of external example blocks for rendering. Shared by the live data adapter and static snapshot capture. */
export function resolveExampleBlocks<T extends {content?: any[] | null}>(pages: readonly T[], input: ExampleResolutionInput): T[] {
  const packages = input.packages ?? []
  return pages.map(page => {
    if (!Array.isArray(page.content)) return page
    return {...page, content: page.content.map((block: any) => {
      if (block.moduleState && block.moduleState !== 'enabled') {
        if (block.blockType === 'extensionExample') return {...block, exampleState: block.moduleState, exampleRenderUrl: null}
        if (block.blockType === 'externalEmbed') return {...block, embedState: block.moduleState}
        return block
      }
      if (block.blockType === 'extensionExample') {
        const resolution = resolvePackageBinding(packages, {packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId}, input.blocked)
        const loaded = packages.find(candidate => candidate.manifest.id === block.packageId && candidate.manifest.version === block.packageVersion)
        const binding = {packageId: block.packageId, packageVersion: block.packageVersion}
        const renderUrl = resolution.state === 'enabled' && resolution.entry && loaded?.manifest.static
          ? input.staticExamplesBase != null
            ? exampleRenderUrlAtBase(binding, resolution.entry, input.staticExamplesBase)
            : input.staticBasePath != null
              ? staticExampleRenderUrl(binding, resolution.entry, input.staticBasePath)
              : resolution.renderUrl
          : resolution.renderUrl
        return {...block, exampleState: resolution.state, exampleRenderUrl: renderUrl ?? null}
      }
      if (block.blockType === 'externalEmbed') {
        return {...block, embedState: resolveEmbedState(block.url, input.allowed, input.blocked).state}
      }
      return block
    })}
  })
}
