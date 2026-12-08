import type {BlockSchemaContribution} from './contributions'
import type {PresentationDescriptor} from './presentations'

/** Build-time module contract. Native modules ship inside the Arve image; package modules stay declarative plus browser artifacts. */
export const supportedModuleApiVersions = [1] as const
export type ModuleApiVersion = typeof supportedModuleApiVersions[number]
export type ModuleKind = 'native' | 'package'
export type ExampleCatalogEntry = {system: string; value: string; label: string}
export type ModuleDefinition = {
  /** Stable module identity, e.g. arve.color-specimens. */
  id: string
  /** Exact implementation version. Native modules may follow the Arve release. */
  version: string
  /** API contract this module implements; resolution matches on this value for native modules. */
  moduleApiVersion: number
  /** Native code in the image (default) or an external example package. */
  kind?: ModuleKind
  /** Module IDs this module needs at runtime. */
  dependsOn?: readonly string[]
  /** Block slugs owned exclusively by this module. */
  blocks?: readonly string[]
  /** Payload block definitions and semantic projections contributed by this module. */
  contentBlocks?: readonly BlockSchemaContribution[]
  /** Declarative example catalog entries scoped to one design system. */
  examples?: readonly ExampleCatalogEntry[]
  /** Versioned page presentations contributed by this module. */
  presentations?: readonly PresentationDescriptor[]
  /** Render origin of a package module; operational blocks match this origin. */
  origin?: string
}
export const moduleIdPattern = /^[a-z0-9]+(?:\.[a-z0-9-]+)+$/
export const blockSlugPattern = /^[A-Za-z][A-Za-z0-9]*$/
export const exactVersionPattern = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/
