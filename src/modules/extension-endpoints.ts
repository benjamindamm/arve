import {APIError, type Endpoint, type PayloadRequest} from 'payload'
import {loadPackagesFromEnv, resolvePackageBinding} from './package-intake'
import {normalizeEmbedUrl, resolveExternalEmbed} from './embed-validation'

export type ExtensionPackageOption = {
  id: string
  version: string
  framework: {name: string; version: string}
  library?: {name: string; version: string}
  entries: {
    id: string
    title: string
    description?: string
    propsSchemaVersion: number
    propsSchema: unknown
  }[]
}

/** Admin-side package/entry inventory. Manifest URLs are deliberately not exposed. */
export async function extensionPackageOptions(req: PayloadRequest): Promise<ExtensionPackageOption[]> {
  if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
  let packages
  try {
    packages = await loadPackagesFromEnv()
  } catch {
    throw new APIError('Die registrierten Beispielpakete konnten nicht gelesen werden.', 500)
  }
  return packages
    .map(loaded => ({
      id: loaded.manifest.id,
      version: loaded.manifest.version,
      framework: loaded.manifest.framework,
      ...(loaded.manifest.library ? {library: loaded.manifest.library} : {}),
      entries: loaded.manifest.entries.map(entry => ({
        id: entry.id,
        title: entry.title,
        ...(entry.description ? {description: entry.description} : {}),
        propsSchemaVersion: entry.propsSchemaVersion,
        propsSchema: entry.propsSchema,
      })),
    }))
    .sort((a, b) => a.id.localeCompare(b.id) || a.version.localeCompare(b.version))
}

export const extensionPackageOptionsEndpoint: Endpoint = {
  path: '/extension-packages/options',
  method: 'get',
  handler: async req => Response.json({packages: await extensionPackageOptions(req)}, {
    headers: {'Cache-Control': 'private, no-store'},
  }),
}

/** Resolve a draft block binding to its registered render URL; arbitrary URLs are never accepted. */
export const extensionPackageResolveEndpoint: Endpoint = {
  path: '/extension-packages/resolve',
  method: 'get',
  handler: async req => {
    if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
    const url = new URL(req.url!)
    const packageId = url.searchParams.get('package') ?? ''
    const packageVersion = url.searchParams.get('version') ?? ''
    const entryId = url.searchParams.get('entry') ?? ''
    if (!packageId || packageId.length > 120 || !packageVersion || !entryId || entryId.length > 80) throw new APIError('Unvollständige Beispielbindung.', 400)
    let packages
    try { packages = await loadPackagesFromEnv() }
    catch { throw new APIError('Die registrierten Beispielpakete konnten nicht gelesen werden.', 500) }
    const blocked = (await req.payload.find({
      collection: 'extension-origin-blocks', pagination: false, depth: 0, overrideAccess: true, req,
    })).docs.map(doc => doc.origin)
    const resolution = resolvePackageBinding(packages, {packageId, packageVersion, entryId}, blocked)
    const body = resolution.state === 'enabled'
      ? {state: resolution.state, origin: resolution.origin, renderUrl: resolution.renderUrl}
      : resolution.state === 'blocked'
        ? {state: resolution.state, origin: resolution.origin}
        : {state: resolution.state}
    return Response.json(body, {headers: {'Cache-Control': 'private, no-store'}})
  },
}

function arveOrigins(req: PayloadRequest) {
  const configured = (process.env.ARVE_PUBLIC_ORIGINS ?? '').split(/[, ]+/).filter(Boolean)
  if (configured.length) return configured
  try { return [new URL(req.url!).origin] } catch { return [] }
}

/** Advisory only; the browser enforces the source's framing policy. Only allowlisted origins should reach this function. */
export async function checkEmbedHeaders(value: string, ancestors: readonly string[], fetcher: typeof fetch = fetch) {
  let url: URL
  try { url = new URL(value) } catch { return {status: 'unknown' as const, reason: 'invalid-url'} }
  let response: Response
  try {
    response = await fetcher(url, {method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(5000), credentials: 'omit'})
  } catch { return {status: 'unknown' as const, reason: 'network'} }
  if (response.status >= 300 && response.status < 400) return {status: 'unknown' as const, reason: 'redirect'}
  if (!response.ok) return {status: 'unknown' as const, reason: 'http-' + response.status}
  const xfo = (response.headers.get('x-frame-options') ?? '').toUpperCase()
  const csp = response.headers.get('content-security-policy') ?? ''
  const directive = csp.split(';').map(part => part.trim()).find(part => part.toLowerCase().startsWith('frame-ancestors'))
  const values = directive ? directive.split(/\s+/).slice(1) : []
  if (xfo.includes('DENY') || xfo.includes('SAMEORIGIN')) return {status: 'denied' as const, reason: 'x-frame-options', xFrameOptions: xfo, frameAncestors: values}
  if (values.includes("'none'")) return {status: 'denied' as const, reason: 'frame-ancestors-none', xFrameOptions: xfo, frameAncestors: values}
  if (values.includes('*')) return {status: 'allowed' as const, reason: 'frame-ancestors-wildcard', xFrameOptions: xfo, frameAncestors: values}
  if (values.length) return {status: values.some(ancestor => ancestors.includes(ancestor)) ? 'allowed' as const : 'denied' as const, reason: 'frame-ancestors', xFrameOptions: xfo, frameAncestors: values}
  return {status: 'allowed' as const, reason: 'headers-absent', xFrameOptions: xfo, frameAncestors: values}
}

export const extensionEmbedResolveEndpoint: Endpoint = {
  path: '/extension-embeds/resolve',
  method: 'get',
  handler: async req => {
    if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
    const value = new URL(req.url!).searchParams.get('url') ?? ''
    if (!value) throw new APIError('URL fehlt.', 400)
    const resolution = await resolveExternalEmbed(req.payload, value)
    if (resolution.state !== 'enabled') return Response.json({state: resolution.state, origin: resolution.origin ?? null, frame: null}, {headers: {'Cache-Control': 'private, no-store'}})
    const frame = await checkEmbedHeaders(value, arveOrigins(req))
    return Response.json({state: resolution.state, origin: resolution.origin, frame}, {headers: {'Cache-Control': 'private, no-store'}})
  },
}
