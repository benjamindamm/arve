import {pagePath, relationId, sectionSlug} from '../src/docs/systems.ts'
import {systemSitemap, sitemapXML} from '../src/docs/public-sitemap.ts'
import {snapshotData} from '../src/docs/snapshot-data.ts'
import {normalizeSnapshot} from '../src/docs/snapshot-format.ts'
import { cp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd(), stage = path.join(root, '.runtime/static-site')
const basePath = process.env.ARVE_BASE_PATH ?? '/arve'
if (!/^(?:\/[a-zA-Z0-9_-]+)*$/.test(basePath)) throw Error('Invalid ARVE_BASE_PATH')
const snapshotFile = process.env.ARVE_STATIC_SNAPSHOT ? path.resolve(process.env.ARVE_STATIC_SNAPSHOT) : path.resolve('scripts/content/handbook-snapshot.json')
const snapshot = normalizeSnapshot(JSON.parse(await readFile(snapshotFile,'utf8')))
const publishedPages = snapshot.systems.flatMap(seed => seed.pages).filter(page => page._status === 'published')
if (!publishedPages.length) throw Error('Expected an explicit published handbook snapshot')
await rm(stage,{recursive:true,force:true})
await mkdir(stage,{recursive:true})
await cp('src',path.join(stage,'src'),{recursive:true})
await cp('.agents/skills',path.join(stage,'.agents/skills'),{recursive:true})
await cp('skill-packages',path.join(stage,'skill-packages'),{recursive:true})
// Package manifests only; the example origins stay external.
await cp('extension-packages',path.join(stage,'extension-packages'),{recursive:true})
await mkdir(path.join(stage,'scripts/content'),{recursive:true})
await cp(snapshotFile,path.join(stage,'scripts/content/handbook-snapshot.json'))
// Type checking also follows the CMS collection definitions into the admin
// export helpers. These dependencies are not public download/API routes.
await mkdir(path.join(stage,'scripts/lib'),{recursive:true})
for(const file of ['bootstrap-format.ts','export-system.ts','system-template.ts'])await cp(path.join('scripts/lib',file),path.join(stage,'scripts/lib',file))
await cp('docs/handbook/design-resources/manifest.json',path.join(stage,'docs/handbook/design-resources/manifest.json'),{recursive:true})
try { await cp('public',path.join(stage,'public'),{recursive:true}) } catch(error) { if(error.code!=='ENOENT')throw error }
await mkdir(path.join(stage,'public'),{recursive:true})
await symlink(path.join(root,'node_modules'),path.join(stage,'node_modules'),'dir')
await cp('package.json',path.join(stage,'package.json'))
// Product-UI CSS is compiled through the same PostCSS pipeline as the live app.
try { await cp('postcss.config.mjs',path.join(stage,'postcss.config.mjs')) } catch(error) { if(error.code!=='ENOENT')throw error }
const tsconfig = JSON.parse(await readFile('tsconfig.json','utf8'))
tsconfig.include=['next-env.d.ts','src/**/*.ts','src/**/*.tsx','.next/types/**/*.ts']
tsconfig.exclude=['node_modules','src/app/(payload)']
await writeFile(path.join(stage,'tsconfig.json'),JSON.stringify(tsconfig,null,2)+'\n')
await writeFile(path.join(stage,'next.config.mjs'),`export default ${JSON.stringify({output:'export',trailingSlash:true,basePath,images:{unoptimized:true},turbopack:{root},env:{ARVE_STATIC_EXPORT:'1',NEXT_PUBLIC_ARVE_STATIC:'1',NEXT_PUBLIC_ARVE_BASE_PATH:basePath}})}\n`)
await rm(path.join(stage,'src/app/(payload)'),{recursive:true})
await rm(path.join(stage,'src/app/mcp'),{recursive:true})
await rm(path.join(stage,'src/app/(docs)/docs'),{recursive:true})
await rm(path.join(stage,'src/app/(docs)/redaktion'),{recursive:true})
// Dynamic download endpoints become immutable files in public/.
for(const suffix of ['systems/[system]/components/[component]/files','systems/[system]/components/[component]/assets','systems/[system]/resources','systems/[system]/beispiele/rechnungen/[id]/pdf']) await rm(path.join(stage,'src/app/(docs)',suffix),{recursive:true})
const home = path.join(stage,'src/app/(docs)/page.tsx')
const homeSource = await readFile(home,'utf8')
if(!homeSource.includes("export const dynamic = 'force-dynamic'"))throw Error('Review static home route configuration')
await writeFile(home,homeSource.replace("export const dynamic = 'force-dynamic'",''))
const systems=await snapshotData.systems()
const legacy=JSON.parse(await readFile('src/docs/layout-legacy.json','utf8'))
const entries=[]
for(const system of systems)entries.push({system,pages:await snapshotData.pages(system)})
// Static deployments need the real origin at build time for absolute sitemap URLs.
await rm(path.join(stage,'src/app/sitemap.xml'),{recursive:true,force:true})
const treePage=path.join(stage,'src/app/(docs)/sitemap/page.tsx')
await writeFile(treePage,(await readFile(treePage,'utf8')).replace("export const dynamic = 'force-dynamic'",''))
const origin=process.env.ARVE_PUBLIC_ORIGINS?.split(/[, ]+/).find(Boolean)
if(origin)await writeFile(path.join(stage,'public/sitemap.xml'),sitemapXML(entries.flatMap(({system,pages})=>systemSitemap(system,pages)),origin,basePath,'/'))
const sectionParams=[],componentParams=[]
const seen=new Set()
for(const {system,pages} of entries){
  for(const page of pages.filter(page=>!page.component&&page.id!==system.home)){
    const section=pagePath(system.slug,page,pages).split('/systems/'+system.slug+'/')[1]
    if(!section)continue
    const key=system.slug+'|'+section
    if(seen.has(key))continue
    seen.add(key)
    sectionParams.push({system:system.slug,section:section.split('/')})
  }
  for(const page of pages.filter(page=>page.component))componentParams.push({system:system.slug,component:page.component})
}
// Include the former flat URL of nested foundations so the redirect route is exported too.
for(const {system,pages} of entries){
  const chapters=new Set(pages.filter(page=>page.chapterRole==='foundation').map(page=>page.id))
  for(const page of pages){
    if(page.component||page.pathMode==='flat'||!chapters.has(relationId(page.parent)))continue
    const section=sectionSlug(system.slug,page.slug)
    const key=system.slug+'|'+section
    if(seen.has(key))continue
    seen.add(key)
    sectionParams.push({system:system.slug,section:[section]})
  }
}
for(const href of Object.keys(legacy.hrefs)){
  const key='shadcn|'+href
  if(seen.has(key))continue
  seen.add(key)
  sectionParams.push({system:'shadcn',section:href.split('/')})
}
const params = [
  ['systems/[system]/page.tsx',entries.map(({system})=>({system:system.slug}))],
  ['systems/[system]/[...section]/page.tsx',sectionParams],
  ['systems/[system]/components/[component]/page.tsx',componentParams],
  ['systems/[system]/beispiele/rechnungen/page.tsx',entries.filter(({pages})=>pages.some(page=>JSON.stringify(page.content??[]).includes('/beispiele/rechnungen'))).map(({system})=>({system:system.slug}))],
  ['systems/[system]/beispiele/rechnungen/[id]/page.tsx',entries.filter(({pages})=>pages.some(page=>JSON.stringify(page.content??[]).includes('/beispiele/rechnungen'))).flatMap(({system})=>['RE-1048','RE-1047','RE-1046','RE-1045','RE-1044'].map(id=>({system:system.slug,id})))],
]
for(const [relative,values]of params) {
  const file=path.join(stage,'src/app/(docs)',relative)
  // Next requires a concrete URL for each dynamic route in a static export.
  if (!values.length) {
    await rm(file)
    continue
  }
  await writeFile(file,(await readFile(file,'utf8'))+`\nexport const dynamicParams = false\nexport function generateStaticParams() { return ${JSON.stringify(values)} }\n`)
}
await writeFile(path.join(stage,'public/.nojekyll'),'')
console.log(JSON.stringify({stage,basePath,systems:systems.length,pages:entries.reduce((sum,entry)=>sum+entry.pages.length,0),components:componentParams.length,snapshot:snapshot.capturedAt}))
