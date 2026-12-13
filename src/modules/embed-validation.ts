import {APIError, type CollectionBeforeChangeHook} from 'payload'
import {diffBlocks} from './enforcement'

export class EmbedValidationError extends Error {}

export function normalizeOrigin(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) throw new EmbedValidationError('Origin fehlt.')
  let url: URL
  try { url = new URL(value.trim()) }
  catch { throw new EmbedValidationError('Ungültige Origin: ' + value) }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) throw new EmbedValidationError('Origins müssen HTTPS sein (localhost ausgenommen): ' + value)
  if (url.username || url.password) throw new EmbedValidationError('Origins dürfen keine Zugangsdaten enthalten: ' + value)
  if (url.pathname !== '/' || url.search || url.hash) throw new EmbedValidationError('Nur eine exakte Origin ohne Pfad, Query oder Fragment ist erlaubt: ' + value)
  return url.origin
}

export function normalizeEmbedUrl(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) throw new EmbedValidationError('URL fehlt.')
  let url: URL
  try { url = new URL(value.trim()) }
  catch { throw new EmbedValidationError('Ungültige URL: ' + value) }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) throw new EmbedValidationError('Beispiel-URLs müssen HTTPS sein (localhost ausgenommen): ' + value)
  if (url.username || url.password) throw new EmbedValidationError('URLs dürfen keine Zugangsdaten enthalten: ' + value)
  return {url: url.href, origin: url.origin}
}

export async function allowedEmbedOrigins(payload: any, req?: import('payload').PayloadRequest) {
  const result = await payload.find({req, collection: 'extension-origins', where: {enabled: {equals: true}}, pagination: false, depth: 0, overrideAccess: true})
  return result.docs.map((doc: any) => doc.origin).filter((value: any) => typeof value === 'string')
}

export async function blockedEmbedOrigins(payload: any) {
  const result = await payload.find({collection: 'extension-origin-blocks', pagination: false, depth: 0, overrideAccess: true})
  return result.docs.map((doc: any) => doc.origin).filter((value: any) => typeof value === 'string')
}

/** Pure allowlist/deny resolution shared by the live adapter and static snapshot capture. */
export function resolveEmbedState(value: unknown, allowed: readonly string[], blocked: readonly string[]): {state: 'enabled' | 'blocked' | 'unavailable'; origin?: string} {
  let normalized: {url: string; origin: string}
  try { normalized = normalizeEmbedUrl(value) }
  catch { return {state: 'unavailable'} }
  if (blocked.includes('*') || blocked.includes(normalized.origin)) return {state: 'blocked', origin: normalized.origin}
  if (!allowed.includes(normalized.origin)) return {state: 'unavailable', origin: normalized.origin}
  return {state: 'enabled', origin: normalized.origin}
}

export async function resolveExternalEmbed(payload: any, value: string): Promise<{state: 'enabled' | 'blocked' | 'unavailable'; origin?: string}> {
  const [allowed, blocked] = await Promise.all([allowedEmbedOrigins(payload), blockedEmbedOrigins(payload)])
  return resolveEmbedState(value, allowed, blocked)
}

/** New or changed URL embeds must use an allowlisted, non-blocked origin. Unchanged legacy blocks stay editable. */
export const validateExternalEmbedBlocks: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  if (!Array.isArray(data.content)) return data
  if ((req.context as any)?.arveModuleMigration) return data
  const {added, changed} = diffBlocks((originalDoc?.content ?? []) as any[], data.content as any[])
  const embeds = [...added, ...changed].filter((block: any) => block.blockType === 'externalEmbed')
  if (!embeds.length) return data
  const [allowed, blocked] = await Promise.all([allowedEmbedOrigins(req.payload, req), blockedEmbedOrigins(req.payload)])
  for (const block of embeds as any[]) {
    let normalized
    try { normalized = normalizeEmbedUrl(block.url) }
    catch (error) { throw new APIError(error instanceof Error ? error.message : 'URL ungültig.', 400) }
    if (block.height != null && (!Number.isInteger(block.height) || block.height < 120 || block.height > 1600)) throw new APIError('Die Höhe muss eine ganze Zahl zwischen 120 und 1600 sein.', 400)
    if (blocked.includes('*') || blocked.includes(normalized.origin)) throw new APIError(`Die Origin ${normalized.origin} ist gesperrt.`, 400)
    if (!allowed.includes(normalized.origin)) throw new APIError(`Die Origin ${normalized.origin} ist nicht freigegeben.`, 400)
  }
  return data
}
