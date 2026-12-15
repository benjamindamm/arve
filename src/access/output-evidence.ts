import { assetSetBelongsToSystem } from '../contracts/asset-set-access'
import { readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import type { PayloadRequest } from 'payload'
import { fingerprint } from '../editorial/evidence'
import { relationID } from '../editorial/roles'
import { mapHomeTargets } from '../editorial/home-targets'
import { contentHash } from '../editorial/publication'
import { loadPackagesFromEnv, type LoadedPackage } from '../modules/package-intake'
import { publishedModuleState } from '../modules/publication-state'
import { projectModuleContent } from '../modules/content-state'
import type { Page } from '../payload-types'
import { arveRegistry } from '../modules/native'

export async function rendererRevision() {
  const value =
    process.env.NODE_ENV === 'production' ? (await readFile('.next/BUILD_ID', 'utf8')).trim() : 'Entwicklung'
  if (!value) throw Error('Der Renderer-Stand fehlt.')
  return value
}

// Resolve only local, published dependencies. No live network I/O inside a transaction.
export async function evidenceResolver(
  payload: any,
  system: number,
  req?: PayloadRequest,
  installed?: LoadedPackage[],
  release?: string,
  published?: ReadonlyMap<number, Page>,
) {
  const modules = await publishedModuleState(payload, system, req)
  const packages = installed ?? (await loadPackagesFromEnv().catch(() => []))
  const build = release ?? (await rendererRevision())
  let revisions: Record<string, { origin: string; sha256: string }> = {}
  try {
    revisions = JSON.parse(process.env.ARVE_EXAMPLE_REVISIONS ?? '{}') ?? {}
  } catch {
    // Invalid deployment metadata must never enable approval.
  }
  let project: ((pages: any[]) => any[]) | undefined
  const hashes = new Map<number, string>()
  const bySlug = new Map<string, Page | null>()
  for (const page of published?.values() ?? []) {
    if (page._status !== 'published' || relationID(page.designSystem) !== system) continue
    bySlug.set(page.slug, bySlug.has(page.slug) ? null : page)
  }
  const cache = new Map<string, Promise<any>>()
  const query = (collection: string, where: any) => {
    if (collection === 'pages' && published) {
      const page = where.id ? published.get(where.id.equals) : bySlug.get(where.slug.equals)
      if (page?._status === 'published' && relationID(page.designSystem) === system)
        return Promise.resolve(page)
    }
    const key = JSON.stringify([collection, where])
    if (!cache.has(key))
      cache.set(
        key,
        Promise.resolve(
          payload.find({ collection, where, draft: false, depth: 0, limit: 1, req, overrideAccess: true }),
        ).then((r: any) => r.docs[0]),
      )
    return cache.get(key)!
  }
  return async (root: any) => {
    const dependencies: Record<string, string> = { build }
    const missing = new Set<string>(),
      seen = new Set<number>()
    const visit = async (p: any) => {
      if (p.id && seen.has(p.id)) return
      if (p.id) seen.add(p.id)
      const links = new Set<number>()
      const add = (v: any) => {
        const id = relationID(v)
        if (id) links.add(id)
      }
      add(p.parent)
      mapHomeTargets(p.homeTemplate, add)
      if (p.contractAssets) {
        const id = relationID(p.contractAssets)
        const assets = await query('contract-asset-sets', { id: { equals: id } })
        if (!assets || !(await assetSetBelongsToSystem(payload, assets, system, req)))
          missing.add('Vertragsdateien ' + id)
        else dependencies['assets:' + id] = fingerprint(assets)
      }
      if (p.presentation?.key)
        dependencies['presentation:' + p.presentation.key] = fingerprint(p.presentation)
      const blocks = p.content ?? []
      for (const b of blocks) {
        const owner = arveRegistry.blockOwner(b.blockType)
        if (owner) {
          const binding = modules.modules.find((m) => m.moduleId === owner)
          dependencies['module:' + owner] = fingerprint(binding ?? 'unavailable')
          if (!binding || binding.state === 'unavailable') missing.add('Modul ' + owner)
        }
        if (b.blockType === 'presentationCard') {
          const target = await query('pages', {
            slug: { equals: b.pageSlug },
            designSystem: { equals: system },
            _status: { equals: 'published' },
          })
          if (target) add(target.id)
          else missing.add('Kartenziel ' + b.pageSlug)
        }
        if (b.blockType === 'guideline' && b.image) {
          const id = relationID(b.image),
            media = await query('media', { id: { equals: id } })
          if (
            !media?.filename ||
            basename(media.filename) !== media.filename ||
            relationID(media.designSystem) !== system
          ) {
            missing.add('Bild ' + id)
            continue
          }
          try {
            const bytes = await readFile(
              join(payload.collections.media.config.upload.staticDir, media.filename),
            )
            dependencies['media:' + id] = fingerprint([media, bytes.toString('base64')])
          } catch {
            missing.add('Bilddatei ' + id)
          }
        }
        if (b.blockType === 'extensionExample' || b.blockType === 'externalEmbed') {
          project ??= await (await import('../docs/payload-data')).exampleProjection(payload, req, packages)
          const [projection] = project(projectModuleContent([{ content: [b] }], modules))
          const block = projection.content[0]
          const pkg = packages.find(
            (v) => v.manifest.id === b.packageId && v.manifest.version === b.packageVersion,
          )
          if (block.exampleState === 'unavailable') missing.add('Beispielpaket ' + b.packageId)
          const key = 'example:' + p.id + ':' + (b.blockId || b.id)
          // Bind the operator's immutable artifact digest to the serving origin and manifest.
          const embed = b.blockType === 'externalEmbed'
          const enabled = embed ? block.embedState === 'enabled' : block.exampleState === 'enabled'
          const url = embed ? block.url : block.exampleRenderUrl
          const revisionKey = embed ? url : pkg?.manifestHash
          const binding = enabled && revisionKey ? revisions[revisionKey] : undefined
          let integrity: string | undefined
          if (binding && typeof binding.sha256 === 'string' && /^[0-9a-f]{64}$/.test(binding.sha256)) {
            try {
              if (binding.origin === new URL(url).origin) integrity = binding.sha256
            } catch {
              // A relative or invalid URL has no independently verifiable origin.
            }
          }
          dependencies[key] = fingerprint([pkg?.manifestHash, integrity, block])
          if (enabled && !integrity)
            missing.add('Externe Ausgabe ohne verifizierbare Revision')
        }
      }
      for (const id of [...links].sort((a, b) => a - b)) {
        if (seen.has(id)) continue
        const target = await query('pages', {
          id: { equals: id },
          designSystem: { equals: system },
          _status: { equals: 'published' },
        })
        if (!target || relationID(target.designSystem) !== system) {
          missing.add('Ziel ' + id)
          continue
        }
        if (!hashes.has(id)) hashes.set(id, contentHash('pages', target))
        dependencies['page:' + id] = hashes.get(id)!
        await visit(target)
      }
    }
    await visit(root)
    const unresolved = [...missing].sort()
    return { hash: fingerprint([dependencies, unresolved]), dependencies, unresolved }
  }
}
