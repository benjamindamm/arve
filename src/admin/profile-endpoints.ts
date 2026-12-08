import {APIError, type Endpoint, type PayloadRequest} from 'payload'
import {hasSystemRole} from '../access/permissions'
import {arveRegistry} from '../modules/native'
import {applyProfile, previewProfile} from '../modules/profile-apply'
import {loadArveProfiles} from '../modules/profile-loader'
import {publishedModuleState} from '../modules/publication-state'

async function requireEditor(req: PayloadRequest, raw: string | null) {
  if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
  if (!raw || !/^\d+$/.test(raw)) throw new APIError('Ungültiges Design-System.', 400)
  const system = Number(raw)
  if (!hasSystemRole(req.user, system, 'author')) throw new APIError('Keine Schreibrechte für dieses Design-System.', 403)
  return system
}

async function selectedProfile(req: PayloadRequest) {
  const url = new URL(req.url!)
  const id = url.searchParams.get('id') ?? ''
  const version = url.searchParams.get('version') ?? ''
  const profile = (await loadArveProfiles()).find(entry => entry.id === id && entry.version === version)
  if (!profile) throw new APIError('Profil nicht gefunden.', 404)
  return profile
}

/** Admin help: profiles, module state and available blocks for one system. */
export const profileOptionsEndpoint: Endpoint = {
  path: '/profiles/options',
  method: 'get',
  handler: async req => {
    const url = new URL(req.url!)
    const system = await requireEditor(req, url.searchParams.get('system'))
    const [profiles, moduleState] = await Promise.all([loadArveProfiles(), publishedModuleState(req.payload, system)])
    return Response.json({
      profiles: profiles.map(profile => ({id: profile.id, version: profile.version, chapters: profile.chapters.length})),
      moduleState,
      blocks: arveRegistry.contentBlocks().map(block => block.slug),
      examples: arveRegistry.examples().map(example => ({system: example.system, value: example.value, label: example.label})),
    }, {headers: {'Cache-Control': 'private, no-store'}})
  },
}

export const profilePreviewEndpoint: Endpoint = {
  path: '/profiles/preview',
  method: 'get',
  handler: async req => {
    const url = new URL(req.url!)
    const system = await requireEditor(req, url.searchParams.get('system'))
    const profile = await selectedProfile(req)
    return Response.json({profile: {id: profile.id, version: profile.version}, preview: await previewProfile(req.payload, system, profile)}, {headers: {'Cache-Control': 'private, no-store'}})
  },
}

export const profileApplyEndpoint: Endpoint = {
  path: '/profiles/apply',
  method: 'post',
  handler: async req => {
    const url = new URL(req.url!)
    const system = await requireEditor(req, url.searchParams.get('system'))
    const profile = await selectedProfile(req)
    if (url.searchParams.get('confirm') !== '1') throw new APIError('Bestätigung erforderlich.', 400)
    return Response.json(await applyProfile(req.payload, system, profile, {req, confirmed: true}))
  },
}
