import type {ModuleRegistry} from './registry'

export type ModuleBinding = {
  moduleId: string
  moduleVersion: string
  moduleApiVersion: number
  enabled: boolean
}
export type ModuleState = 'enabled' | 'disabled' | 'unavailable' | 'blocked'
export type ModuleResolution = {
  moduleId: string
  state: ModuleState
  reason: string
  binding?: ModuleBinding
}
export type ResolveInput = {
  registry: ModuleRegistry
  /** Legacy mode: no published configuration exists yet, so current behavior stays. */
  configurationPublished: boolean
  bindings?: readonly ModuleBinding[]
  blockedOrigins?: readonly string[]
}

/**
 * Pure resolution of installed modules against the published configuration.
 * Native bindings resolve by module API compatibility; package bindings stay exactly pinned.
 */
export function resolveModules({registry, configurationPublished, bindings = [], blockedOrigins = []}: ResolveInput): ModuleResolution[] {
  const byModule = new Map<string, ModuleBinding>()
  for (const binding of bindings) {
    if (byModule.has(binding.moduleId)) throw new Error(`Doppelte Bindung für Modul ${binding.moduleId}`)
    byModule.set(binding.moduleId, binding)
  }
  const resolutions: ModuleResolution[] = registry.definitions.map(def => {
    if (!configurationPublished) return {moduleId: def.id, state: 'enabled' as const, reason: 'legacy'}
    const binding = byModule.get(def.id)
    if (def.kind === 'package' && def.origin && blockedOrigins.includes(def.origin)) {
      return {moduleId: def.id, state: 'blocked' as const, reason: 'origin-blocked', binding}
    }
    if (!binding) return {moduleId: def.id, state: 'disabled' as const, reason: 'not-bound'}
    if (!binding.enabled) return {moduleId: def.id, state: 'disabled' as const, reason: 'disabled', binding}
    if (def.kind === 'package') {
      return binding.moduleVersion === def.version
        ? {moduleId: def.id, state: 'enabled' as const, reason: 'pinned-version', binding}
        : {moduleId: def.id, state: 'unavailable' as const, reason: 'version-mismatch', binding}
    }
    return binding.moduleApiVersion === def.moduleApiVersion
      ? {moduleId: def.id, state: 'enabled' as const, reason: 'api-compatible', binding}
      : {moduleId: def.id, state: 'unavailable' as const, reason: 'api-version-mismatch', binding}
  })
  if (configurationPublished) {
    for (const binding of bindings) {
      if (!registry.get(binding.moduleId)) resolutions.push({moduleId: binding.moduleId, state: 'unavailable', reason: 'module-missing', binding})
    }
  }
  const states = new Map(resolutions.map(resolution => [resolution.moduleId, resolution]))
  for (const resolution of resolutions) {
    if (resolution.state !== 'enabled') continue
    const missing = (registry.get(resolution.moduleId)?.dependsOn ?? []).find(dep => states.get(dep)?.state !== 'enabled')
    if (missing) {
      resolution.state = 'unavailable'
      resolution.reason = `dependency-unavailable:${missing}`
    }
  }
  return resolutions
}
