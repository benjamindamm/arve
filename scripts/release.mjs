import assert from 'node:assert/strict'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const semver=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
export function versionParts(version){
 assert.equal(typeof version,'string','Version must be a string')
 assert(semver.test(version),'Expected a stable version X.Y.Z without leading zeros')
 const parts=version.split('.').map(Number)
 assert(parts.every(Number.isSafeInteger),'Version number too large')
 return parts
}
export function parseChangelog(text){
 const matches=[...text.matchAll(/^## \[([^\]]+)\](?: - (\d{4}-\d{2}-\d{2}))?\s*$/gm)]
 assert(matches.length&&matches[0][1]==='Unreleased','Changelog must begin with Unreleased')
 assert.equal((text.match(/^## /gm)??[]).length,matches.length,'Invalid release heading')
 const entries=matches.map((m,i)=>({version:m[1],date:m[2],body:text.slice(m.index+m[0].length,matches[i+1]?.index??text.length).trim()}))
 assert.equal(new Set(entries.map(e=>e.version)).size,entries.length,'Duplicate changelog version')
 assert(!entries[0].date,'Unreleased must not have a release date')
 for(const entry of entries.slice(1)){
  versionParts(entry.version)
  assert(entry.date&&Number.isFinite(Date.parse(entry.date))&&new Date(entry.date).toISOString().slice(0,10)===entry.date,'Invalid release date')
  assert(/\S/.test(entry.body.replace(/^### .*$/gm,'')),'Release needs meaningful notes')
 }
 for(let i=2;i<entries.length;i++)assert(isNewer(entries[i-1].version,entries[i].version),'Release entries must be newest first')
 return entries
}
function isNewer(next,current){
 const a=versionParts(next),b=versionParts(current)
 const different=a.findIndex((n,i)=>n!==b[i])
 return different>=0&&a[different]>b[different]
}
export function checkRelease({manifest,lock,mcp,cli,storybook,changelog},requested,{publishing=false}={}){
 versionParts(manifest.version)
 assert.equal(mcp?.version,manifest.version,'MCP package version differs from Arve')
 assert.equal(cli?.name,'arve-cli','Wrong CLI package')
 assert.equal(cli.version,manifest.version,'CLI package version differs from Arve')
 assert.equal(lock.version,manifest.version,'Lockfile version differs')
 assert.equal(lock.packages?.['']?.version,manifest.version,'Root package lock version differs')
 if(storybook){
  assert.equal(storybook.manifest.version,manifest.version,'Storybook package version differs from Arve')
  assert.equal(storybook.lock.version,manifest.version,'Storybook lockfile version differs')
  assert.equal(storybook.lock.packages?.['']?.version,manifest.version,'Storybook root lock version differs')
 }
 const entries=parseChangelog(changelog)
 assert.equal(entries[1]?.version,manifest.version,'Current Arve version must match newest changelog release')
 if(requested!==undefined)assert.equal(requested,manifest.version,'Requested version differs from prepared Arve version')
 if(publishing)assert.equal(entries[0].body,'','Prepare the Unreleased changes before publishing')
 return {version:manifest.version,tag:'arve-v'+manifest.version,notes:entries[1].body}
}
export function prepareRelease(state,next,date=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Zurich'})){
 checkRelease(state)
 assert(isNewer(next,state.manifest.version),'New version must be greater than current version')
 const entries=parseChangelog(state.changelog)
 assert(/\S/.test(entries[0].body.replace(/^### .*$/gm,'')),'Add meaningful Unreleased changes first')
 assert(!entries.some(e=>e.version===next),'Version already exists in changelog')
 const updated={manifest:structuredClone(state.manifest),lock:structuredClone(state.lock),mcp:structuredClone(state.mcp),changelog:state.changelog.replace(/^## \[Unreleased\]\s*\n/m,`## [Unreleased]\n\n## [${next}] - ${date}\n\n`)}
 updated.manifest.version=next;updated.mcp.version=next;updated.lock.version=next;updated.lock.packages[''].version=next
 updated.cli={...state.cli,version:next}
 if(state.storybook){
  updated.storybook=structuredClone(state.storybook)
  updated.storybook.manifest.version=next
  updated.storybook.lock.version=next
  updated.storybook.lock.packages[''].version=next
 }
 checkRelease(updated,next,{publishing:true})
 return updated
}
export async function releaseCommand(args,root=process.cwd()){
 const [command,...rest]=args
 assert(['check','prepare'].includes(command),'Use check [--version X.Y.Z] [--notes FILE] or prepare X.Y.Z')
 const state={mcp:JSON.parse(await readFile(resolve(root,'packages/arve-mcp/package.json'),'utf8')),manifest:JSON.parse(await readFile(resolve(root,'package.json'),'utf8')),lock:JSON.parse(await readFile(resolve(root,'package-lock.json'),'utf8')),changelog:await readFile(resolve(root,'CHANGELOG.md'),'utf8')}
 const readStorybook=async file=>JSON.parse(await readFile(resolve(root,'storybook',file),'utf8'))
 state.cli=JSON.parse(await readFile(resolve(root,'packages/arve-cli/package.json'),'utf8'))
 state.storybook={manifest:await readStorybook('package.json'),lock:await readStorybook('package-lock.json')}
 const guides=['README.md','packages/arve-cli/README.md','docs/cli.md']
 // Match the CLI only, including its archive in a path. Keep other packages with similar names unchanged.
 const installExample=/(?<![\w@-])(arve-cli-(?=\d+\.\d+\.\d+\.tgz\b)|(?<!\/)arve-cli@)(\d+\.\d+\.\d+)\b/g
 const documentation=[]
 for(const file of guides){
  const text=await readFile(resolve(root,file),'utf8')
  const samples=[...text.matchAll(installExample)]
  assert(samples.length&&samples.every(m=>m[2]===state.manifest.version),file+' · CLI installation example differs from Arve')
  documentation.push([file,text])
 }
 if(command==='prepare'){
  assert.equal(rest.length,1,'prepare requires exactly one version')
  const next=prepareRelease(state,rest[0])
  const extra=next.storybook?[
   ...documentation.map(([file,text])=>[file,text.replace(installExample,(_,prefix)=>prefix+next.cli.version)]),
   ['packages/arve-cli/package.json',JSON.stringify(next.cli,null,2)+'\n'],
   ['storybook/package.json',JSON.stringify(next.storybook.manifest,null,2)+'\n'],
   ['storybook/package-lock.json',JSON.stringify(next.storybook.lock,null,2)+'\n'],
  ]:[]
  for(const [file,value]of [...extra,['packages/arve-mcp/package.json',JSON.stringify(next.mcp,null,2)+'\n'],['package.json',JSON.stringify(next.manifest,null,2)+'\n'],['package-lock.json',JSON.stringify(next.lock,null,2)+'\n'],['CHANGELOG.md',next.changelog]])await writeFile(resolve(root,file),value)
  console.log(`Arve ${rest[0]} prepared. Review and commit the changes; nothing has been published.`)
 }else{
  let requested,notesPath
  for(let i=0;i<rest.length;i+=2){assert(rest[i+1],'Missing option value');if(rest[i]==='--version'){assert(!requested);requested=rest[i+1]}else if(rest[i]==='--notes'){assert(!notesPath);notesPath=rest[i+1]}else throw Error('Unknown option: '+rest[i])}
  if(notesPath)assert(requested,'Release notes require an explicit --version')
  const result=checkRelease(state,requested,{publishing:requested!==undefined})
  if(notesPath){const file=resolve(root,notesPath);await mkdir(dirname(file),{recursive:true});await writeFile(file,`# Arve ${result.version}\n\n${result.notes}\n`)}
  console.log(`Arve ${result.version}: Arve, CLI, MCP, lockfiles and changelog agree (${result.tag}).`)
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{await releaseCommand(process.argv.slice(2))}catch(error){console.error(error.message);process.exitCode=1}
}
