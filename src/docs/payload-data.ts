import config from '@payload-config'
import { getPayload, type Payload, type PayloadRequest, type Where } from 'payload'
import { publishedModuleState } from '../modules/publication-state'
import {projectModuleContent} from '../modules/content-state'
import {assetSetBelongsToSystem} from '../contracts/asset-set-access'
import { normalizeExamplesBase } from '../modules/static-example-url'
import type { Page } from '../payload-types'
import type { DocumentationData } from './documentation-data'

/** Live data adapter resolves example bindings; the renderer stays Payload- and filesystem-free. */
export async function resolveExamples(payload: any, pages: any[], system: number, req?:PayloadRequest, installed?:any[]) {
  pages = projectModuleContent(pages, await publishedModuleState(payload, system, req))
  const blocks = pages.flatMap(page => page.content ?? [])
  if (!blocks.some(block => block.blockType === 'extensionExample' || block.blockType === 'externalEmbed')) return pages
  let packages: any[] = installed ?? []
  if (!installed && blocks.some(block => block.blockType === 'extensionExample')) {
    try {
      const {loadPackagesFromEnv} = await import('../modules/package-intake')
      packages = await loadPackagesFromEnv()
    } catch {
      packages = []
    }
  }
  return (await exampleProjection(payload, req, packages))(pages)
}

// The closure belongs to one read or transaction. Never share origin policy across requests.
export async function exampleProjection(payload: any, req: PayloadRequest | undefined, packages: any[]) {
  const staticExamplesBase = process.env.ARVE_EXAMPLE_PUBLIC_BASE ? normalizeExamplesBase(process.env.ARVE_EXAMPLE_PUBLIC_BASE) : null
  const blocked = (await payload.find({req,collection: 'extension-origin-blocks' as any, pagination: false, depth: 0, overrideAccess: true})).docs.map((doc: any) => doc.origin)
  const allowed = (await payload.find({req,collection: 'extension-origins' as any, where: {enabled: {equals: true}}, pagination: false, depth: 0, overrideAccess: true})).docs.map((doc: any) => doc.origin)
  const {resolveExampleBlocks} = await import('../modules/example-resolution')
  return (pages: any[]) => resolveExampleBlocks(pages, {allowed, blocked, packages, staticExamplesBase}) as any
}

export async function projectHandbookPage(payload: Payload, page: Page, system: number) {
  const candidate = typeof page.contractAssets === 'object' && page.contractAssets ? page.contractAssets : undefined
  const contractAssetSet = candidate && await assetSetBelongsToSystem(payload, candidate, system) ? candidate : undefined
  return (await resolveExamples(payload, [{...page, contractAssets:contractAssetSet ?? null, contractAssetSet}], system))[0] as Page
}

export const payloadData: DocumentationData = {
  async catalogueCategories() {
    return (await (await getPayload({config})).find({collection: 'catalogue-categories' as any, depth: 0, pagination: false, sort: 'order'})).docs as any
  },
  async systems() {
    return (await (await getPayload({ config })).find({ collection: 'design-systems', depth: 0, pagination: false, sort: 'name' })).docs
  },
  async pages(system) {
    const payload = await getPayload({ config })
    const pages = (await payload.find({ collection: 'pages', draft: false, pagination: false, depth: 0, sort: ['order', 'title'],
      where: { and: [{ designSystem: { equals: system.id } }, { _status: { equals: 'published' } }] },
    })).docs
    return resolveExamples(payload, pages, system.id) as any
  },
  async page(system, selector) {
    const payload = await getPayload({ config })
    const selection: Where = 'component' in selector ? {component:{equals:selector.component}} : 'slugs' in selector ? {and:[{slug:{in:selector.slugs}},{component:{exists:false}}]} : {id:{equals:selector.id}}
    const page = (await payload.find({collection:'pages',draft:false,limit:1,depth:1,overrideAccess:true,
      where:{and:[{designSystem:{equals:system.id}},{_status:{equals:'published'}},selection]},
    })).docs[0]
    if (!page) return undefined
    return projectHandbookPage(payload, page, system.id)
  },
  async implementations(page) {
    return (await (await getPayload({ config })).find({ collection: 'implementations', draft: false, pagination: false, depth: 0, sort: ['platform', 'name'],
      where: { and: [{ componentPage: { equals: page.id } }, { _status: { equals: 'published' } }] },
    })).docs
  },
  async moduleState(system) {
    return publishedModuleState(await getPayload({ config }), system.id)
  },
}
