import {resolvePackageBinding, type LoadedPackage} from './package-intake'
import {resolveEmbedState} from './embed-validation'

export type ExampleResolutionInput = {
  /** Allowlisted example origins (extension-origins, enabled). */
  allowed: readonly string[]
  /** Denied example origins (extension-origin-blocks). */
  blocked: readonly string[]
  /** Packages registered on the current host; URL embeds do not need any. */
  packages?: readonly LoadedPackage[]
}

/** Pure resolution of external example blocks for rendering. Shared by the live data adapter and static snapshot capture. */
export function resolveExampleBlocks<T extends {content?: any[] | null}>(pages: readonly T[], input: ExampleResolutionInput): T[] {
  const packages = input.packages ?? []
  return pages.map(page => {
    if (!Array.isArray(page.content)) return page
    return {...page, content: page.content.map((block: any) => {
      if (block.blockType === 'extensionExample') {
        const resolution = resolvePackageBinding(packages, {packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId}, input.blocked)
        return {...block, exampleState: resolution.state, exampleRenderUrl: resolution.renderUrl ?? null}
      }
      if (block.blockType === 'externalEmbed') {
        return {...block, embedState: resolveEmbedState(block.url, input.allowed, input.blocked).state}
      }
      return block
    })}
  })
}