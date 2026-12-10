import {readFileSync} from 'node:fs'
import path from 'node:path'
import type {DesignSystem, Implementation, Page} from '../payload-types'
import type {DocumentationData} from './documentation-data'
import {snapshotModuleState} from '../modules/publication-state'
import {projectModuleContent} from '../modules/content-state'
import {mapHomeTargets} from './system-home-template'
import {normalizeSnapshot} from './snapshot-format'
import {resolvePackageBinding} from '../modules/package-intake'
import {staticExampleRenderUrl} from '../modules/static-example-url'

/**
 * Format 1 carried exactly one system. Format 2 carries several systems with
 * their own pages, implementations and optional contract revision.
 */
const snapshot = normalizeSnapshot(JSON.parse(readFileSync(process.env.ARVE_STATIC_SNAPSHOT ?? path.resolve('scripts/content/handbook-snapshot.json'), 'utf8')))
/** Draft pages never enter the published snapshot read model, even when the seed carries them. */
const seeds = snapshot.systems
  .map((seed: any) => ({...seed, pages: seed.pages.filter((page: any) => page._status === 'published')}))
  .filter((seed: any) => seed.pages.length > 0)
// Portable seeds use category keys; the published read model uses relationships.
const catalogueCategories = (snapshot.catalogueCategories ?? []).map((category: any, index: number) => ({...category, id: index + 1}))
const categoryIDs = new Map(catalogueCategories.map((category: any) => [category.key, category.id]))
const media = new Map((snapshot.media as {key: string; alt: string}[]).map(item => [item.key, item]))
const needsPackages = seeds.some(seed => seed.pages.some((page: any) => (page.content ?? []).some((block: any) => block.blockType === 'extensionExample')))
let packages: Awaited<ReturnType<typeof import('../modules/package-intake').loadPackagesFromEnv>> = []
if (needsPackages) {
  try { packages = await (await import('../modules/package-intake')).loadPackagesFromEnv() } catch { packages = [] }
}

const staticBasePath = process.env.ARVE_STATIC_EXPORT === '1' || process.env.NEXT_PUBLIC_ARVE_STATIC === '1'
  ? (process.env.NEXT_PUBLIC_ARVE_BASE_PATH ?? process.env.ARVE_BASE_PATH ?? '')
  : null

let pageID = 1
let implementationID = 1
const systems = seeds.map((seed, index) => {
  const moduleState = snapshotModuleState(seed)
  const systemID = index + 1
  const pageIDs = new Map<string, number>()
  for (const page of seed.pages) pageIDs.set(page.slug, pageID++)
  const system = {...seed.system, id: systemID, home: pageIDs.get(seed.system.home), createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt} as DesignSystem
  const pages = projectModuleContent(seed.pages, moduleState).map((page: any) => {
    const content = (page.content ?? []).map((block: any) => {
      if (block.blockType !== 'extensionExample') return block
      if (block.moduleState && block.moduleState !== 'enabled') return {...block, exampleState:block.moduleState, exampleRenderUrl:null}
      const resolution = resolvePackageBinding(packages, {packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId})
      if (block.exampleState === 'blocked' || resolution.state === 'blocked') {
        return {...block, exampleState: 'blocked', exampleRenderUrl: staticBasePath != null ? null : (block.exampleRenderUrl ?? resolution.renderUrl ?? null)}
      }
      if (staticBasePath != null) {
        const loaded = packages.find(candidate => candidate.manifest.id === block.packageId && candidate.manifest.version === block.packageVersion)
        const renderUrl = resolution.state === 'enabled' && resolution.entry && loaded?.manifest.static
          ? staticExampleRenderUrl({packageId: block.packageId, packageVersion: block.packageVersion}, resolution.entry, staticBasePath)
          : resolution.renderUrl
        return {...block, exampleState: resolution.state, exampleRenderUrl: renderUrl ?? null}
      }
      if (block.exampleState) return block
      return {...block, exampleState: resolution.state, exampleRenderUrl: resolution.renderUrl ?? null}
    })
    const catalogue = page.catalogue ? {...page.catalogue, category: categoryIDs.get(page.catalogue.category) ?? null} : undefined
    return {...page, catalogue, id: pageIDs.get(page.slug), designSystem: systemID, content, createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt}
  }) as any[]
  for (const page of pages) {
    if (page.parent) page.parent = pageIDs.get(page.parent) ?? null
    page.homeTemplate = mapHomeTargets(page.homeTemplate, (target: string) => {
      const id = pageIDs.get(target)
      if (!id) throw Error('Snapshot home target missing: ' + target)
      return id
    })
    page.content = page.content.map((block: any) => {
      if (block.blockType !== 'guideline' || !('image' in block) || typeof block.image !== 'string') return block
      const image = media.get(block.image)
      if (!image) throw Error('Snapshot image missing: ' + block.image)
      return {...block, image: {id: -1, alt: image.alt, url: '/media/' + encodeURIComponent(image.key)}}
    })
    page.contractAssetSet = page.contractAssets && typeof page.contractAssets === 'object' ? page.contractAssets : undefined
  }
  pages.sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) || a.title.localeCompare(b.title, 'de'))
  const implementations = seed.implementations.map((entry: any) => ({...entry, id: implementationID++, componentPage: pageIDs.get(entry.componentPage), createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt})) as unknown as Implementation[]
  implementations.sort((a, b) => a.platform.localeCompare(b.platform) || a.name.localeCompare(b.name, 'de'))
  return {system, pages: pages as unknown as Page[], implementations, moduleState}
})

export const snapshotData: DocumentationData = {
  async catalogueCategories() { return catalogueCategories as any },
  async systems() { return systems.map(entry => entry.system) },
  async pages(selected) { return systems.find(entry => entry.system.id === selected.id)?.pages ?? [] },
  async page(selected, selector) {
    const entry = systems.find(candidate => candidate.system.id === selected.id)
    if (!entry) return undefined
    return entry.pages.find(page => 'component' in selector ? page.component === selector.component : 'slugs' in selector ? !page.component && selector.slugs.includes(page.slug) : page.id === selector.id)
  },
  async implementations(page) { return systems.flatMap(entry => entry.implementations).filter(entry => entry.componentPage === page.id) },
  async moduleState(selected) {
    const captured = systems.find(entry => entry.system.id === selected.id)?.moduleState
    if (captured) return captured
    return snapshotModuleState({})
  },
}
