import type {Payload,PayloadRequest} from 'payload'
import {arveRegistry} from './native'
import {resolveModules, type ModuleBinding, type ModuleState} from './resolve'

export type PublishedModuleResolution = {
  moduleId: string
  state: ModuleState
  reason: string
  moduleVersion?: string
  moduleApiVersion?: number
}
export type PublishedModuleState = {
  configurationPublished: boolean
  /** Hash of the published configuration revision; null in legacy mode. */
  revision: string | null
  modules: PublishedModuleResolution[]
}

/** Portable exports carry configuration; older captured snapshots may carry the resolved state. */
export function snapshotModuleState(seed: {moduleConfiguration?: {published: boolean; revision: string | null; modules: ModuleBinding[]}; moduleState?: PublishedModuleState}): PublishedModuleState {
  if (!seed.moduleConfiguration && seed.moduleState) return seed.moduleState
  const configuration = seed.moduleConfiguration
  return {
    configurationPublished: configuration?.published === true,
    revision: configuration?.published ? configuration.revision : null,
    modules: resolveModules({registry: arveRegistry, configurationPublished: configuration?.published === true, bindings: configuration?.modules ?? []})
      .map(({moduleId,state,reason,binding}) => ({moduleId,state,reason,...(binding ? {moduleVersion:binding.moduleVersion,moduleApiVersion:binding.moduleApiVersion} : {})})),
  }
}

/** Shared published resolution for portal, search, MCP and exports. */
export async function publishedModuleState(payload: Payload, system: number | string,req?:PayloadRequest): Promise<PublishedModuleState> {
  const configs = await payload.find({req,collection: 'system-module-configurations' as any, where: {and: [{designSystem: {equals: system}}, {_status: {equals: 'published'}}]}, draft: false, limit: 1, depth: 0, overrideAccess: true})
  const configuration = configs.docs[0] as any
  if (!configuration) {
    return {configurationPublished: false, revision: null, modules: resolveModules({registry: arveRegistry, configurationPublished: false}).map(resolution => ({moduleId: resolution.moduleId, state: resolution.state, reason: resolution.reason}))}
  }
  return {
    configurationPublished: true,
    revision: configuration.publication?.contentHash ?? null,
    modules: resolveModules({registry: arveRegistry, configurationPublished: true, bindings: (configuration.modules ?? []) as ModuleBinding[]}).map(resolution => ({
      moduleId: resolution.moduleId,
      state: resolution.state,
      reason: resolution.reason,
      moduleVersion: resolution.binding?.moduleVersion,
      moduleApiVersion: resolution.binding?.moduleApiVersion,
    })),
  }
}
