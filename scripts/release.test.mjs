import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,rm,mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {checkRelease,prepareRelease,parseChangelog,releaseCommand} from './release.mjs'
const state=()=>({cli:{name:'arve-cli',version:'0.1.0'},mcp:{version:'0.1.0'},manifest:{version:'0.1.0'},lock:{version:'0.1.0',packages:{'':{version:'0.1.0'},mcp:{version:'0.5.0'}}},changelog:'# Changelog\n\n## [Unreleased]\n\n### Behoben\n\n- Feldkorrektur.\n\n## [0.1.0] - 2026-11-30\n\nErste Basis.\n'})
test('preparation moves only pending notes and updates both root versions',()=>{
 const before=state(),after=prepareRelease(before,'0.1.1','2026-12-01')
 assert.equal(before.manifest.version,'0.1.0')
 assert.equal(after.lock.packages.mcp.version,'0.5.0')
 assert.equal(after.cli.version,'0.1.1')
 assert.throws(()=>checkRelease({...after,cli:state().cli}),/CLI package version/)
 assert.equal(after.mcp.version,'0.1.1')
 assert.equal(after.lock.packages[''].version,'0.1.1')
 assert.deepEqual(parseChangelog(after.changelog).map(e=>e.version),['Unreleased','0.1.1','0.1.0'])
 assert.equal(parseChangelog(after.changelog)[0].body,'')
 assert.match(checkRelease(after,'0.1.1',{publishing:true}).notes,/Feldkorrektur/)
 assert.doesNotMatch(checkRelease(after,'0.1.1').notes,/Erste Basis/)
})
test('keep the Storybook package and its own lockfile aligned with Arve',()=>{
 const fixture=state()
 fixture.storybook={manifest:{version:'0.1.0'},lock:structuredClone(fixture.lock)}
 const next=prepareRelease(fixture,'0.2.0')
 assert.equal(next.storybook.manifest.version,'0.2.0')
 assert.equal(next.storybook.lock.version,'0.2.0')
 assert.equal(next.storybook.lock.packages[''].version,'0.2.0')
 assert.equal(fixture.storybook.lock.version,'0.1.0')
 next.storybook.lock.version='0.1.0'
 assert.throws(()=>checkRelease(next),/Storybook lockfile/)
})
test('publication rejects pending changes, mismatches and absent release notes',()=>{
 assert.throws(()=>checkRelease(state(),'0.1.0',{publishing:true}),/Unreleased/)
 const prepared=prepareRelease(state(),'0.2.0','2026-12-01')
 assert.throws(()=>checkRelease(prepared,'0.1.0'),/Requested version/)
 const mismatched=structuredClone(prepared);mismatched.mcp.version='0.1.0';assert.throws(()=>checkRelease(mismatched),/MCP package/)
 prepared.lock.version='0.1.0';assert.throws(()=>checkRelease(prepared),/Lockfile/)
 const blank=state();blank.changelog=blank.changelog.replace('Erste Basis.','### Behoben\n')
 assert.throws(()=>checkRelease(blank),/meaningful notes/)
})
test('invalid numbering, duplicate releases and fabricated dates are rejected',()=>{
 for(const value of ['0.1.0','0.0.9','01.2.3','1.2.3;echo','1.2.3-beta.1'])assert.throws(()=>prepareRelease(state(),value))
 assert.throws(()=>prepareRelease(state(),'0.1.1','2026-02-30'),/date/)
 assert.throws(()=>parseChangelog(state().changelog+'\n## [0.1.0] - 2026-11-30\nDuplicate'),/Duplicate/)
 assert.throws(()=>prepareRelease({...state(),changelog:state().changelog.replace('- Feldkorrektur.','')},'0.1.1'),/meaningful/)
})
test('CLI validates before writing; failed preparation preserves all files',async()=>{
 const root=await mkdtemp(join(tmpdir(),'arve-release-'))
 try{
  await mkdir(join(root,'packages/arve-mcp'),{recursive:true})
  await mkdir(join(root,'packages/arve-cli'))
  const s=state(),original={'packages/arve-cli/package.json':JSON.stringify(s.cli),'packages/arve-mcp/package.json':JSON.stringify(s.mcp),'package.json':JSON.stringify(s.manifest),'package-lock.json':JSON.stringify(s.lock),'CHANGELOG.md':s.changelog}
  await mkdir(join(root,'storybook'))
  await mkdir(join(root,'docs'))
  for(const file of ['README.md','packages/arve-cli/README.md','docs/cli.md'])
   original[file]='arve-cli-0.1.0.tgz and arve-cli@0.1.0 with library 0.1.0 and @example/arve-cli@0.1.0 other-arve-cli-0.1.0.tgz'
  original['storybook/package.json']=JSON.stringify(s.manifest)
  original['storybook/package-lock.json']=JSON.stringify(s.lock)
  for(const [file,value]of Object.entries(original))await writeFile(join(root,file),value)
  await assert.rejects(releaseCommand(['prepare','bad'],root))
  for(const [file,value]of Object.entries(original))assert.equal(await readFile(join(root,file),'utf8'),value)
  await releaseCommand(['prepare','0.1.1'],root)
  assert.equal(await readFile(join(root,'docs/cli.md'),'utf8'),'arve-cli-0.1.1.tgz and arve-cli@0.1.1 with library 0.1.0 and @example/arve-cli@0.1.0 other-arve-cli-0.1.0.tgz')
  await releaseCommand(['check','--version','0.1.1','--notes','notes.md'],root)
  assert.match(await readFile(join(root,'notes.md'),'utf8'),/^# Arve 0.1.1/)
 }finally{await rm(root,{recursive:true,force:true})}
})
