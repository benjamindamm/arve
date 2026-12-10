import {APIError, type CollectionBeforeChangeHook} from 'payload'
import {diffBlocks} from './enforcement'
import {loadPackagesFromEnv} from './package-intake'
import {validateProps} from './packages'

/** New or modified example bindings must reference an available entry and valid props; unchanged bindings stay editable. */
export const validateExampleBlocks: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  if (!Array.isArray(data.content)) return data
  // Trusted reference seeds may run before optional example packages are mounted.
  if ((req.context as any)?.arveModuleMigration || (req.context as any)?.arveReferenceSeed) return data
  const {added, changed} = diffBlocks((originalDoc?.content ?? []) as any[], data.content as any[])
  const examples = [...added, ...changed].filter((block: any) => block.blockType === 'extensionExample')
  if (!examples.length) return data
  const packages = await loadPackagesFromEnv()
  for (const block of examples as any[]) {
    const loaded = packages.find(candidate => candidate.manifest.id === block.packageId && candidate.manifest.version === block.packageVersion)
    if (!loaded) throw new APIError(`Paket ${block.packageId}@${block.packageVersion} ist nicht verfügbar.`, 400)
    const entry = loaded.manifest.entries.find(candidate => candidate.id === block.entryId)
    if (!entry) throw new APIError(`Eintrag ${block.entryId} ist im Paket nicht vorhanden.`, 400)
    if (block.propsSchemaVersion !== entry.propsSchemaVersion) throw new APIError('Props-Schema-Version passt nicht zum Eintrag.', 400)
    try {
      validateProps(entry.propsSchema, block.props ?? {})
    } catch (error) {
      throw new APIError(error instanceof Error ? error.message : 'Props ungültig.', 400)
    }
  }
  return data
}
