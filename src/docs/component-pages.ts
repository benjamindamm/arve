import {componentReleaseOf} from './component-release'
import {externalSourcesOf} from './external-sources'
import {editorialOf} from './editorial'
import { readTemplate } from './page-templates'
import { documentationData } from './documentation-data'
import { contractFileUrl, contractAssetUrl, staticPublication } from './site-path'
import { legacyLayoutSections } from './handbook-paths'
import { pagePath, readSystem } from './systems'
import type { DesignSystem, Page } from '../payload-types'
import { getContract } from '../contracts/catalog'
import { pageAssetContract } from '../contracts/page-assets'
import { catalogueMeta } from './component-catalogue-data'
import { resolvePageAuthoringSkill } from './authoring-skill-binding'
import { getComponentComparisons } from './component-comparison-data'
import {arveRegistry} from '../modules/native'
import { componentNextSteps } from './component-next-steps-data'
import { frameworkReferences } from './framework-references'
import { draftArtifactHref } from './editorial-preview-paths'

export async function getComponentPage(system: string, component: string) {
  return (await getComponentPageViewData(system, component))?.page ?? null
}

export async function getComponentPageViewData(system: string, component: string) {
  const designSystem = await readSystem(system)
  if (!designSystem) return null
  const data = await documentationData()
  const page = await data.page(designSystem, { component })
  if (!page) return null
  return { pageId: page.id, page: await buildComponentPage(designSystem, page, component) }
}

export async function buildComponentPage(designSystem: DesignSystem, page: Page, component: string, draft = false) {
  const system = designSystem.slug
  const data = await documentationData()
  const implementations = await data.implementations(page)
  const assetSet = (page as any).contractAssetSet as {id:number;revision:string;files:any[];sources?:Record<string,string>|null;status:string} | undefined
  const contract = assetSet ? pageAssetContract(assetSet, page.component ?? component) : getContract(page.contract)
  const demo = page.demo?.key && arveRegistry.example(system, page.demo.key) ? page.demo : null
  const references = frameworkReferences((await readPublishedSection(system, 'frameworks'))?.content)
  const published = await data.pages(designSystem)
  const categories = await data.catalogueCategories()
  const stored = (page as any).catalogue as {category?:any; description?:string|null; keywords?:string|null; shape?:string|null}|undefined
  const categoryID = stored?.category && typeof stored.category === 'object' ? stored.category.id : stored?.category
  const category = categoryID ? categories.find(entry => entry.id === Number(categoryID)) : undefined
  const fallback = catalogueMeta({slug:component,path:pagePath(system,page),summary:page.summary ?? undefined})
  const catalogue = {group: category?.key ?? fallback.group, description: stored?.description ?? fallback.description ?? page.summary ?? '', keywords: stored?.keywords ?? fallback.keywords ?? '', shape: stored?.shape ?? fallback.shape ?? 'content', category: category ? {key:category.key,title:category.title,hint:category.hint ?? null} : null}
  const nextSteps = componentNextSteps({system,component,pagePath:pagePath(system,page),contract,implementations,referenceFrameworks:references,documentation:published.map(entry=>({slug:entry.slug,path:pagePath(system,entry,published),title:entry.title}))})
  const previewPath = assetSet ? 'preview.png' : `components/${contract?.component}/preview.png`
  const previewHash = contract?.artifacts?.[previewPath]

  const artifactUrl = (revision: string, path: string, inline = false) => draft
    ? draftArtifactHref(page.id, revision, path, inline)
    : contractFileUrl(staticPublication ? contract!.library : system, component, revision, path, inline)

  return {
    system,
    component,
    path: pagePath(system, page),
    title: page.title,
    editorial:editorialOf(page),
    componentRelease:componentReleaseOf(designSystem),
    externalLinks:externalSourcesOf(page),
    summary: page.summary,
    authoringSkill: resolvePageAuthoringSkill(page, published),
    updatedAt: page.updatedAt,
    nextSteps,
    content: publicContent(page.content),
    templateSections: readTemplate(page.pageType, page.template),
    catalogue,
    visualComparisons: {
      kind: 'static-editorial' as const,
      variants: getComponentComparisons(component, contract, 'variants'),
      states: getComponentComparisons(component, contract, 'states'),
    },
    contractReference: assetSet ? {library: 'page', component: page.component ?? component, revision: contract!.revision} : page.contract ?? null,
    libraryContractReference: page.contract ?? null,
    contractAssetSetId: assetSet?.id ?? null,
    contractAssetSet: assetSet ?? null,
    contract: contract ?? null,
    contractArtifacts: contract ? Object.entries(contract.artifacts ?? Object.fromEntries(Object.entries(contract.files).map(([name, file]) => [name, file.sha256]))).map(([path, sha256]) => ({
      path, sha256, url: artifactUrl(contract.revision, path),
    })) : [],
    demo,
    styleAssets: contract?.styleAssets?.map(asset=>({...asset,url:draft ? draftArtifactHref(page.id, contract.revision, asset.path, true) : assetSet ? artifactUrl(contract.revision, asset.path) : contractAssetUrl(system, component, contract.library, contract.revision, asset.path)})) ?? [],
    referenceFrameworks: references,
    designPreview: previewHash ? { path: previewPath, sha256: previewHash, kind: 'static-design' as const, url: artifactUrl(contract!.revision, previewPath, true) } : null,
    implementations: implementations.map(({ id, name, platform, releaseStatus, packageName, packageVersion, owner, contexts, contract, verification }) => ({
      id, name, platform, releaseStatus, packageName, packageVersion, owner, contexts, contract, verification,
      framework: references.find(ref => ref.packagePrefix && packageName?.startsWith(ref.packagePrefix))?.framework ?? null,
    })),
  }
}

export async function readPublishedSection(system: string, section: string) {
  const designSystem = await readSystem(system)
  if (!designSystem) return null
  const data=await documentationData()
  if(section.includes('/')){
    const pages=await data.pages(designSystem)
    const match=pages.find(page=>!page.component&&pagePath(system,page,pages)==='/systems/'+encodeURIComponent(system)+'/'+section)
    if (!match) return undefined
    // The hierarchy lookup uses shallow records. Load the match with its content relations.
    const page=await data.page(designSystem,{id:match.id})
    return page?.component ? undefined : page
  }
  const alias=legacyLayoutSections[section]
  const selected=alias?await data.page(designSystem,{slugs:[system+'-'+alias,alias]}):undefined
  const page=selected??await data.page(designSystem,{slugs:[system+'-'+section,section]})
  return page?.component ? undefined : page
}

export async function listPublishedComponents(system: string) {
  const designSystem = await readSystem(system)
  if (!designSystem) return []
  return (await (await documentationData()).pages(designSystem)).filter(page => page.component).sort((a,b) => a.title.localeCompare(b.title))
}

export function publicContent(content: Page['content']) {
  return content?.map((block) => {
    // Internal row ids and null placeholders are not part of the published model;
    // the system export strips them the same way, so live and static digests match.
    const {id: _id, ...rest} = block as any
    const published: any = Object.fromEntries(Object.entries(rest).filter(([, value]) => value != null))
    if (published.blockType !== 'guideline') return published
    const image = published.image
    return typeof image === 'object' && image ? { ...published, image: { url: image.url, alt: image.alt } } : published
  }) ?? []
}
