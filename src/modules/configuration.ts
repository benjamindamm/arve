import {APIError, type CollectionBeforeChangeHook} from 'payload'
import {arveRegistry} from './native'

export type ModuleBindingInput = {
  moduleId: string
  moduleVersion: string
  moduleApiVersion: number
  enabled: boolean
}

/**
 * Only new or changed bindings that are being enabled must be installable.
 * Unchanged unavailable bindings and deliberate disables never block other edits.
 */
export function validateModuleBindings(bindings: readonly ModuleBindingInput[] = [], original: readonly ModuleBindingInput[] = []) {
  const previous = new Map(original.map(binding => [binding.moduleId, binding]))
  const seen = new Set<string>()
  for (const binding of bindings) {
    if (seen.has(binding.moduleId)) throw new APIError(`Modul ${binding.moduleId} ist mehrfach gebunden.`, 400)
    seen.add(binding.moduleId)
    const old = previous.get(binding.moduleId)
    if (old && old.moduleVersion === binding.moduleVersion && old.moduleApiVersion === binding.moduleApiVersion && old.enabled === binding.enabled) continue
    if (!binding.enabled) continue
    const installed = arveRegistry.get(binding.moduleId)
    if (!installed) throw new APIError(`Modul ${binding.moduleId} ist nicht installiert.`, 400)
    if (installed.kind === 'package') {
      if (binding.moduleVersion !== installed.version) throw new APIError(`Modul ${binding.moduleId} erwartet Version ${installed.version}, gebunden ist ${binding.moduleVersion}.`, 400)
    } else if (binding.moduleApiVersion !== installed.moduleApiVersion) {
      throw new APIError(`Modul ${binding.moduleId} erwartet Modul-API ${installed.moduleApiVersion}, gebunden ist ${binding.moduleApiVersion}.`, 400)
    }
  }
}

export const validateModuleConfiguration: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  if((req.context as any)?.arveModuleMigration)return data
  validateModuleBindings(data.modules ?? [], originalDoc?.modules ?? [])
  return data
}
