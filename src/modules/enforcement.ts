import {randomUUID} from 'node:crypto'
import {APIError, type CollectionBeforeChangeHook, type PayloadRequest} from 'payload'
import {relationID} from '../access/permissions'
import {arveRegistry} from './native'
import {resolveModules, type ModuleBinding} from './resolve'

type PageBlock = {blockType: string; id?: string | null; blockId?: string | null} & Record<string, unknown>

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().filter(key => key !== 'blockId' && (value as Record<string, unknown>)[key] != null).map(key => [key, canonical((value as Record<string, unknown>)[key])]))
  }
  return value ?? null
}

/** Editorial payload of a block without its identities. */
function blockPayload(block: PageBlock) {
  return JSON.stringify(canonical({...block, id: undefined, blockId: undefined}))
}

/** Added blocks must be authorized; changed blocks must still be authorized; unchanged and removed blocks stay untouched. */
export function diffBlocks(previous: readonly PageBlock[] = [], next: readonly PageBlock[] = []) {
  const consumed = new Set<PageBlock>()
  const added: PageBlock[] = []
  const changed: PageBlock[] = []
  const unchanged: PageBlock[] = []
  for (const block of next) {
    const old = block.id
      ? previous.find(candidate => candidate.id === block.id)
      : previous.find(candidate => !candidate.id && !consumed.has(candidate) && candidate.blockType === block.blockType && blockPayload(candidate) === blockPayload(block))
    if (!old) {
      added.push(block)
      continue
    }
    consumed.add(old)
    if (blockPayload(old) === blockPayload(block)) unchanged.push(block)
    else changed.push(block)
  }
  return {added, changed, unchanged, removed: previous.filter(block => !consumed.has(block))}
}

async function publishedModuleStates(req: PayloadRequest, system: number | string) {
  const configs = await req.payload.find({collection: 'system-module-configurations' as any, where: {and: [{designSystem: {equals: system}}, {_status: {equals: 'published'}}]}, draft: false, limit: 1, depth: 0, overrideAccess: true, req})
  const configuration = configs.docs[0] as any
  return new Map(resolveModules({registry: arveRegistry, configurationPublished: Boolean(configuration), bindings: (configuration?.modules ?? []) as ModuleBinding[]}).map(resolution => [resolution.moduleId, resolution.state]))
}

/** Fill portable ids for new blocks and keep them stable across reordering and API saves. */
export const assignPortableBlockIds: CollectionBeforeChangeHook = async ({data, originalDoc}) => {
  if (!Array.isArray(data.content)) return data
  const previous = new Map((originalDoc?.content ?? []).filter((block: any) => block.id).map((block: any) => [block.id, block.blockId]))
  for (const block of data.content as any[]) {
    if (block.blockId) continue
    block.blockId = previous.get(block.id) ?? randomUUID()
  }
  return data
}

/** Server-enforced write check: no new or modified blocks of modules that are not enabled for the system. */
export const enforceModuleBlocks: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  if (!Array.isArray(data.content)) return data
  if ((req.context as any)?.arveModuleMigration) return data
  const system = relationID(data.designSystem ?? originalDoc?.designSystem)
  if (system === undefined) return data
  const states = await publishedModuleStates(req, system)
  const {added, changed} = diffBlocks((originalDoc?.content ?? []) as PageBlock[], data.content as PageBlock[])
  for (const block of [...added, ...changed]) {
    const owner = arveRegistry.blockOwner(block.blockType)
    if (owner && states.get(owner) !== 'enabled') throw new APIError(`Das Modul für den Block ${block.blockType} ist für dieses System nicht aktiv.`, 403)
  }
  return data
}
