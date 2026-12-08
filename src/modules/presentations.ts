import type {PageTypeKey} from '../docs/page-types'

/** How a presentation reads its structured input. */
export const presentationInputKinds = ['page-content', 'explicit-page-relations', 'catalogue'] as const
export type PresentationInputKind = (typeof presentationInputKinds)[number]

/**
 * Stable, versioned page presentation contributed by a module.
 * Presentations never load code from the database; the renderer is a build-time key.
 */
export type PresentationDescriptor = {
  /** Stable presentation id, e.g. arve.foundations-overview. */
  id: string
  /** Exact version; pages bind id + version, no latest fallback. */
  version: string
  label: string
  /** Page types this presentation may render. */
  supportedPageTypes: readonly PageTypeKey[]
  /** Input contract: page content, explicit page relations or a catalogue. */
  input: PresentationInputKind
  /** Stable native renderer key. */
  renderer: string
  /** Modules whose blocks or data the presentation needs. */
  requiredModules?: readonly string[]
}

export const presentationRendererPattern = /^[a-z][a-z0-9-]*$/
