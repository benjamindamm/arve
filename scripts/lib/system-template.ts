import {bindImportedReferences} from '../../src/contracts/payload/bootstrap-bindings'
/** Content-only copies: immutable contract references retain their original identity. */
import assert from 'node:assert/strict'
import {mapHomeTargets} from '../../src/docs/system-home-template'
import { readFile, rm } from 'node:fs/promises'
import { basename, resolve } from 'node:path'
import { randomUUID, createHash } from 'node:crypto'
export type Snapshot = { format: number; system: any; pages: any[]; implementations: any[]; media: any[]; [key: string]: any }
export function prepareTemplate(input: any, slug: string, name: string) {
  return prepareSnapshot(input,slug,name,true)
}
/** Initial deployment keeps the supplied identities; it never claims approval. */
export function prepareInitialTemplate(input:any){
  const seed=singleSeed(input)
  return prepareSnapshot(input,seed.system.slug,seed.system.name,false)
}
/** Formats 1 and 2 carry one system at the top; format 3 wraps exactly one system per template. */
function singleSeed(input:any){
  assert([1,2,3].includes(input?.format), 'Unsupported format')
  if(input.format===3){assert.equal(input.systems?.length,1,'A template carries exactly one system.');return input.systems[0]}
  return {system:input.system,pages:input.pages,implementations:input.implementations??[],contractRevision:input.contractRevision,moduleConfiguration:input.moduleConfiguration,media:input.media??[]}
}
function prepareSnapshot(input:any,slug:string,name:string,copy:boolean){
  const source:any=singleSeed(input)
  assert(/^[a-z][a-z0-9-]{0,79}$/.test(slug), 'Invalid target slug')
  assert(name.trim(), 'Target name required')
  if(copy)assert.notEqual(slug, source.system.slug, 'Choose a new system slug')
  const original = source.system.slug
  assert(/^[a-z][a-z0-9-]{0,79}$/.test(original), 'Invalid source slug')
  const slugs = new Map<string,string>(source.pages.map((p:any) => [p.slug, copy?slug + '-' + (p.slug.startsWith(original + '-') ? p.slug.slice(original.length + 1) : p.slug):p.slug]))
  assert.equal(slugs.size, source.pages.length, 'Duplicate page slug')
  assert.equal(new Set(slugs.values()).size, source.pages.length, 'Target page slug collision')
  assert(slugs.has(source.system.home), 'Missing home page')
  for (const page of source.pages) {
    assert(!page.parent || slugs.has(page.parent), 'External parent')
    const visited = new Set<string>([page.slug]); let parent = page.parent
    while (parent) { assert(!visited.has(parent), 'Parent cycle'); visited.add(parent); parent = source.pages.find((p:any) => p.slug === parent)?.parent }
  }
  // Only actual URLs are changed; source citations, contract IDs and prose survive verbatim.
  const rewrite = (value: any, key = ''): any => {
    if (Array.isArray(value)) return value.map(v => rewrite(v))
    if (value && typeof value === 'object') {
      assert(!(value.type === 'relationship' || value.type === 'upload' || value.fields?.linkType === 'internal'), 'Document relationships require explicit export mapping')
      return Object.fromEntries(Object.entries(value).filter(([k]) => !['id','createdAt','updatedAt'].includes(k)).map(([k,v]) => [k,rewrite(v,k)]))
    }
    if (typeof value === 'string' && ['url','href'].includes(key)) {
      return value.replace(new RegExp('^/systems/' + original + '(?=/|[?#]|$)'), '/systems/' + slug)
    }
    return value
  }
  const result = rewrite(source) as any
  result.system = { ...result.system, slug, name: name.trim(), home: slugs.get(source.system.home) }
  // A new system must choose its own documented release, never inherit a reference's claim.
  if(copy)delete result.system.componentRelease
  result.pages = result.pages.map((page:any) => ({ ...page, slug: slugs.get(page.slug), parent: page.parent ? slugs.get(page.parent) : undefined, system: slug, _status: 'draft', editorialStatus:'draft', editorialNote:null, editorialOwner:null, ...(page.homeTemplate?{homeTemplate:mapHomeTargets(page.homeTemplate,target=>{assert(slugs.has(target),'External home template target');return slugs.get(target)})}:{}) }))
  result.implementations = result.implementations.map((impl:any) => {
    assert(slugs.has(impl.componentPage), 'External implementation page')
    return { ...impl, componentPage: slugs.get(impl.componentPage), _status: 'draft', releaseStatus: 'draft', ...(!copy?{editorialStatus:'draft'}:{}), verification: { ...impl.verification, scope: copy?`Aus der Referenz ${original} übernommen; für ${name.trim()} noch nicht geprüft.\n${impl.verification?.scope ?? ''}`:impl.verification?.scope } }
  })
  // Without category definitions in the source, a key cannot become a relationship.
  const categoryKeys = new Set((input.catalogueCategories ?? []).map((category: any) => category.key))
  result.pages = result.pages.map((page: any) => page.catalogue?.category && !categoryKeys.has(page.catalogue.category) ? {...page, catalogue: {...page.catalogue, category: null}} : page)
  return {
    format: 3,
    systems: [result],
    catalogueCategories: structuredClone(input.catalogueCategories ?? []),
    authoringSkills: structuredClone(input.authoringSkills ?? []),
    media: input.media ?? [],
    ...(input.capturedAt?{capturedAt:input.capturedAt}:{}),
  }
}
export async function importTemplate(payload: any, template: any, apply = false, mediaDirectory?: string, options?:{onCreated?:(system:any,req:any)=>Promise<void>}) {
  const seed = singleSeed(template)
  const uploads = []
  for (const media of template.media ?? seed.media ?? []) {
    assert(mediaDirectory && basename(media.key) === media.key, 'Invalid media path')
    const data = await readFile(resolve(mediaDirectory,media.key))
    assert.equal(createHash('sha256').update(data).digest('hex'),media.sha256,'Media checksum mismatch')
    uploads.push({media,data})
  }
  const createdFiles: string[] = []
  const tx = await payload.db.beginTransaction(); assert(tx, 'Transactions required')
  const req = { transactionID: tx }
  try {
    const existing = await payload.find({ collection: 'design-systems', where: { slug: { equals: seed.system.slug } }, limit: 1, req })
    assert.equal(existing.docs.length, 0, 'Target system already exists; nothing overwritten')
    const conflicts = await payload.find({ collection: 'pages', where: { slug: { in: seed.pages.map((p:any) => p.slug) } }, limit: 1, draft: true, req })
    assert.equal(conflicts.docs.length, 0, 'Target page slug already exists')
    for (const page of seed.pages) for (const block of page.content ?? []) if(block.blockType === 'guideline' && block.image) assert(uploads.some(item=>item.media.key === block.image),'Missing media dependency')
    const report = { mode: apply ? 'apply' : 'preview', slug: seed.system.slug, pages: seed.pages.length, components: seed.pages.filter((page:any) => page.component).length, implementations: seed.implementations.length, status: 'draft' }
    if (apply) {
      const { home, ...systemData } = seed.system
      const system = await payload.create({ collection: 'design-systems', data: systemData, req })
      const categoryIDs=new Map<string,number>()
      for(const category of template.catalogueCategories ?? []){
        const existing=(await payload.find({collection:'catalogue-categories',where:{key:{equals:category.key}},limit:1,depth:0,req})).docs[0]
        const doc=existing??await payload.create({collection:'catalogue-categories',data:{key:category.key,title:category.title,hint:category.hint,order:category.order},req})
        categoryIDs.set(category.key,doc.id)
      }
      const skillShape=(value:any)=>JSON.stringify({title:value.title,description:value.description??null,scope:value.scope,baseSkillId:value.baseSkillId??null,files:(value.files??[]).map((file:any)=>({path:file.path,content:file.content}))})
      for(const skill of template.authoringSkills ?? []){
        const existing=(await payload.find({collection:'authoring-skills',where:{skillId:{equals:skill.skillId}},limit:1,depth:0,req})).docs[0]
        if(existing){assert.equal(skillShape(existing),skillShape(skill),'Authoring skill differs from the template: '+skill.skillId);continue}
        await payload.create({collection:'authoring-skills',data:{...skill,status:skill.status??'published'},req})
      }
      const mediaIDs = new Map<string,number>()
      for (const {media,data} of uploads) {
        const name = seed.system.slug + '-' + randomUUID() + '-' + media.key
        const path = resolve('media',name); createdFiles.push(path)
        const upload = await payload.create({collection:'media',data:{alt:media.alt},file:{data,name,mimetype:media.mimeType ?? 'image/png',size:data.length},req})
        if(upload.filename) createdFiles.push(resolve('media',upload.filename))
        mediaIDs.set(media.key,upload.id)
      }
      const pages = new Map<string,any>()
      for (const { parent, homeTemplate, contractAssets, ...page } of seed.pages) pages.set(page.slug, await payload.create({ collection: 'pages', data: { ...page, ...(page.catalogue?.category && categoryIDs.has(page.catalogue.category) ? {catalogue:{...page.catalogue,category:categoryIDs.get(page.catalogue.category)}} : {}), content: page.content?.map((block:any)=>block.blockType==='guideline' && block.image ? {...block,image:mediaIDs.get(block.image)} : block), designSystem: system.id }, draft: true, req }))
      for (const page of seed.pages) if (page.contractAssets) {
        const set = page.contractAssets
        const created = await payload.create({ collection: 'contract-asset-sets', data: {
          page: pages.get(page.slug).id, component: set.component ?? page.component, label: set.label,
          revision: set.revision, files: set.files, sources: set.sources, status: set.status,
          fileCount: set.fileCount, totalBytes: set.totalBytes,
        }, overrideAccess: true, req })
        await payload.update({ collection: 'pages', id: pages.get(page.slug).id, data: { contractAssets: created.id }, draft: true, req })
      }
      for (const page of seed.pages) if (page.parent) await payload.update({ collection: 'pages', id: pages.get(page.slug).id, data: { parent: pages.get(page.parent).id }, draft: true, req })
      for(const page of seed.pages)if(page.homeTemplate)await payload.update({collection:'pages',id:pages.get(page.slug).id,data:{homeTemplate:mapHomeTargets(page.homeTemplate,target=>{assert(pages.has(target),'Missing home template target');return pages.get(target).id})},draft:true,req})
      await payload.update({ collection: 'design-systems', id: system.id, data: { home: pages.get(home).id }, req })
      await bindImportedReferences(payload,system.id,[...seed.pages,...seed.implementations].map((item:any)=>item.contract),req)
      for (const impl of seed.implementations) await payload.create({ collection: 'implementations', data: { ...impl, componentPage: pages.get(impl.componentPage).id }, draft: true, req })
      const moduleConfiguration=seed.moduleConfiguration ?? (template as any).moduleConfiguration
      if(moduleConfiguration?.modules?.length){
        const migrationReq={...(req as any),context:{...(req as any).context,arveModuleMigration:true}}
        await payload.create({collection:'system-module-configurations',data:{designSystem:system.id,modules:moduleConfiguration.modules.map(({moduleId,moduleVersion,moduleApiVersion,enabled}:any)=>({moduleId,moduleVersion,moduleApiVersion,enabled}))},draft:true,req:migrationReq})
      }
      await options?.onCreated?.(system,req)
    }
    if (apply) await payload.db.commitTransaction(tx); else await payload.db.rollbackTransaction(tx)
    return report
  } catch (error) { await payload.db.rollbackTransaction(tx); await Promise.all(createdFiles.map(path=>rm(path,{force:true}))); throw error }
}
