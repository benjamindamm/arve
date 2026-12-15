import {arveVersion} from '../src/version'
import { readFile, mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import {exportMcpData} from './export-mcp-data'
import resources from '../docs/handbook/design-resources/manifest.json'
import { getContract, contractArtifactPath } from '../src/contracts/catalog'
import { GET as invoicePdf } from '../src/app/(docs)/systems/[system]/beispiele/rechnungen/[id]/pdf/route'
import { invoices } from '../src/docs/invoices/data'
import {normalizeSnapshot} from '../src/docs/snapshot-format'

const snapshotFile = process.env.ARVE_STATIC_SNAPSHOT ?? path.resolve('scripts/content/handbook-snapshot.json')
const snapshot = normalizeSnapshot(JSON.parse(await readFile(snapshotFile, 'utf8')))
/** Published-only copy: drafts must never ship as a static artifact. */
const pages = snapshot.systems.flatMap((entry: any) => entry.pages).filter((page: any) => page._status === 'published')
const publishedSnapshot = {...snapshot, systems: snapshot.systems.map((entry: any) => ({...entry, pages: entry.pages.filter((page: any) => page._status === 'published')})).filter((entry: any) => entry.pages.length > 0)}

const output=path.resolve('.runtime/static-site/public'), hashes=new Map<string,string>()
const hash=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex')
async function emit(name:string, bytes:Uint8Array, expected?:string) {
  if(name.includes('\\')||name.split('/').some(p=>!p||p==='.'||p==='..'))throw Error('Unsafe asset path')
  const actual=hash(bytes)
  if(expected&&actual!==expected)throw Error('Asset integrity failed: '+name)
  if(hashes.has(name)) { if(hashes.get(name)!==actual)throw Error('Conflicting asset: '+name);return }
  hashes.set(name,actual)
  await mkdir(path.dirname(path.join(output,name)),{recursive:true})
  await writeFile(path.join(output,name),bytes)
}
for(const page of pages) {
  if(!page.component || page.contractAssets || !page.contract?.library)continue
  const contract=getContract(page.contract)
  if(!contract)throw Error('Contract unavailable: '+page.slug)
  for(const [name,sha]of Object.entries(contract.artifacts??{})) {
    const target=`contracts/${contract.library}/${contract.revision}/${name}`
    if(hashes.has(target)){if(hashes.get(target)!==sha)throw Error('Conflicting hash');continue}
    const filename=contractArtifactPath(contract,name)
    const bytes=contract.files[name]?Buffer.from(contract.files[name].content):filename?await readFile(filename):undefined
    if(!bytes)throw Error('Missing contract artifact: '+name)
    await emit(target,bytes,sha)
  }
}
for(const resource of resources.templates)await emit(`design-resources/${resource.id}.${resource.kind}`,await readFile(path.join('docs/handbook/design-resources',resource.path)),resource.sha256)
for(const media of snapshot.media as {key:string;sha256:string}[])await emit('media/'+media.key,await readFile(path.join('scripts/content/handbook-snapshot-media',media.key)),media.sha256)
for(const invoice of invoices) {
  const response=await invoicePdf(new Request('http://static-export.invalid'),{params:Promise.resolve({system:'invoice-example',id:invoice.id})})
  if(!response.ok)throw Error('PDF export failed')
  await emit(`examples/invoices/${invoice.id}.pdf`,new Uint8Array(await response.arrayBuffer()))
}
// Static example artifacts are opaque file trees built by the packages themselves.
const examplesRoot=path.resolve(process.env.ARVE_STATIC_EXPORT === '1' ? '.runtime/static-site/examples' : '.runtime/examples')
async function emitExamples(directory:string) {
  for(const entry of await readdir(directory,{withFileTypes:true})) {
    const filename=path.join(directory,entry.name)
    if(entry.isDirectory())await emitExamples(filename)
    else if(entry.isFile())await emit(`examples/${path.relative(examplesRoot,filename).split(path.sep).join('/')}`,await readFile(filename))
  }
}
try { await emitExamples(examplesRoot) } catch(error:any) { if(error?.code!=='ENOENT')throw error }
await writeFile(path.join(output,'handbook-snapshot.json'),JSON.stringify(publishedSnapshot,null,2)+'\n')
const machine=await exportMcpData(output,emit,{skills:process.env.ARVE_STATIC_SKILLS!=='0'})
await writeFile(path.join(output,'publication.json'),JSON.stringify({format:1,kind:'static-handbook',software:{name:'Arve',version:arveVersion},capturedAt:snapshot.capturedAt,pages:pages.length,components:pages.filter((p:any)=>p.component).length,mcp:false,machineReadable:machine,admin:false,assets:Object.fromEntries(hashes)},null,2)+'\n')
console.log(JSON.stringify({status:'PASS',files:hashes.size,pages:pages.length,output}))
