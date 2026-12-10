/** Add only the two authored reference pages. No database access, preview by default. */
import {readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {validateBootstrap} from './lib/bootstrap-format'
import {loadingSeedPage} from './content/loading-pages'
export function addLoadingPages(snapshot:any){
 const result=structuredClone(snapshot)
 for(const system of ['shadcn','bootstrap'] as const){
  const seed=result.systems.find((s:any)=>s.system.slug===system)
  if(!seed?.pages.some((p:any)=>p.slug===system+'-patterns'))throw Error('Missing pattern chapter: '+system)
  const authored=loadingSeedPage(system),index=seed.pages.findIndex((p:any)=>p.slug===authored.slug)
  if(index<0)seed.pages.push(authored)
  else seed.pages[index]={...seed.pages[index],...authored}
 }
 validateBootstrap(result)
 return result
}
if(process.argv[1]&&resolve(process.argv[1])===resolve('scripts/add-loading-pages.ts')){
 const filename='scripts/content/handbook-snapshot.json',snapshot=JSON.parse(await readFile(filename,'utf8'))
 const result=addLoadingPages(snapshot),apply=process.argv.includes('--apply')
 if(process.argv.includes('--database')){
  if(!apply)console.log(JSON.stringify({mode:'preview',pages:2,database:'not opened',apply:'--database --apply writes drafts only'}))
  else{
   if(!process.env.DATABASE_URI)throw Error('Explicit DATABASE_URI required')
   const [{connect},{writeLoadingPageDrafts}]=await Promise.all([import('./bootstrap-handbook'),import('./lib/loading-page-drafts')])
   const payload=await connect(process.env.DATABASE_URI)
   try{console.log(JSON.stringify(await writeLoadingPageDrafts(payload)))}finally{await payload.destroy()}
  }
 }else{
  if(apply)await writeFile(filename,JSON.stringify(result,null,2)+'\n')
  console.log(JSON.stringify({mode:apply?'applied':'preview',pages:['/systems/shadcn/patterns/laden-und-fortschritt','/systems/bootstrap/patterns/laden-und-fortschritt'],database:false}))
 }
}
