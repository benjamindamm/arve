import {mapHomeTargets} from './system-home-template'
import {readFileSync} from 'node:fs'
import path from 'node:path'
import type { DesignSystem, Page, Implementation } from '../payload-types'
import type { DocumentationData } from './documentation-data'
import { resolveModules } from '../modules/resolve'
import { arveRegistry } from '../modules/native'

const snapshot = JSON.parse(readFileSync(process.env.ARVE_STATIC_SNAPSHOT ?? path.resolve('scripts/content/handbook-snapshot.json'), 'utf8')) as {format:number;pages:any[];media:any[];system:any;implementations:any[];capturedAt:string;[key:string]:any}

const ids = new Map(snapshot.pages.map((page:any, index:number) => [page.slug, index + 1]))
const media = new Map((snapshot.media as {key:string;alt:string}[]).map(item=>[item.key,item]))
const system = { ...snapshot.system, id: 1, home: ids.get(snapshot.system.home), createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt } as DesignSystem
let resolvedPages: any[]
try {
  // Package bindings are resolved from the committed manifests; a captured example state wins.
  const {loadPackagesFromEnv, resolvePackageBinding} = await import('../modules/package-intake')
  const packages = snapshot.pages.some((page:any) => (page.content ?? []).some((block:any) => block.blockType === 'extensionExample')) ? await loadPackagesFromEnv() : []
  resolvedPages = snapshot.pages.map((page:any) => ({...page, content: (page.content ?? []).map((block:any) => {
    if (block.blockType !== 'extensionExample' || block.exampleState) return block
    const resolution = resolvePackageBinding(packages, {packageId: block.packageId, packageVersion: block.packageVersion, entryId: block.entryId})
    return {...block, exampleState: resolution.state, exampleRenderUrl: resolution.renderUrl ?? null}
  })}))
} catch { resolvedPages = snapshot.pages }
const pages = resolvedPages.map((page:any) => ({ ...page, id: ids.get(page.slug), designSystem: system.id,
  content: page.content.map((block:any) => {
    if(block.blockType !== 'guideline' || !('image' in block) || typeof block.image !== 'string') return block
    const image = media.get(block.image)
    if(!image)throw Error('Snapshot image missing: '+block.image)
    return {...block,image:{id:-1,alt:image.alt,url:'/media/'+encodeURIComponent(image.key)}}
  }),
  homeTemplate: mapHomeTargets((page as any).homeTemplate,target=>{const id=ids.get(target);if(!id)throw Error('Snapshot home target missing: '+target);return id}),
  parent: 'parent' in page && page.parent ? ids.get(page.parent) : null,
  contractAssetSet: (page as any).contractAssets && typeof (page as any).contractAssets==='object' ? (page as any).contractAssets : undefined,
  createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt,
})) as unknown as Page[]
pages.sort((a,b)=>(a.order??Number.MAX_SAFE_INTEGER)-(b.order??Number.MAX_SAFE_INTEGER)||a.title.localeCompare(b.title,'de'))
const implementations = snapshot.implementations.map((entry:any, index:number) => ({ ...entry, id: index + 1,
  componentPage: ids.get(entry.componentPage), createdAt: snapshot.capturedAt, updatedAt: snapshot.capturedAt,
})) as unknown as Implementation[]
implementations.sort((a,b)=>a.platform.localeCompare(b.platform)||a.name.localeCompare(b.name,'de'))

export const snapshotData: DocumentationData = {
  async systems() { return [system] },
  async pages(selected) { return selected.id === system.id ? pages : [] },
  async page(selected, selector) {
    if(selected.id !== system.id)return undefined
    return pages.find(page=>'component' in selector ? page.component===selector.component : 'slugs' in selector ? !page.component && selector.slugs.includes(page.slug) : page.id===selector.id)
  },
  async implementations(page) { return implementations.filter(entry => entry.componentPage === page.id) },
  async moduleState() {
    const captured=(snapshot as any).moduleState
    if(captured)return captured
    return {configurationPublished:false,revision:null,modules:resolveModules({registry:arveRegistry,configurationPublished:false}).map(resolution=>({moduleId:resolution.moduleId,state:resolution.state,reason:resolution.reason}))}
  },
}
