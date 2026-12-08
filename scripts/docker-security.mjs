import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises'
import path from 'node:path'
import {securityFindings,redactSecrets} from '../docker/security-policy.mjs'
const image=process.argv[2];assert(image,'Usage: node scripts/docker-security.mjs IMAGE [REPORT_DIRECTORY]')
// Trivy 0.77.0, multi-platform manifest pinned independently of mutable tags.
const scanner='aquasec/trivy@sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36'
const directory=path.resolve(process.argv[3]??'.runtime/container-security'),cache=path.resolve('.runtime/trivy-cache')
await mkdir(directory,{recursive:true});await mkdir(cache,{recursive:true})
function docker(args){return execFileSync('docker',args,{stdio:'inherit',timeout:900_000})}
const archive=path.join(directory,'image.tar')
const scan=(args)=>docker(['run','--rm','--user',`${process.getuid?.()??1000}:${process.getgid?.()??1000}`,'--mount',`type=bind,src=${directory},dst=/reports`,'--mount',`type=bind,src=${cache},dst=/cache`,scanner,'image','--cache-dir','/cache','--input','/reports/image.tar',...args])
try{
 docker(['save','-o',archive,image])
 scan(['--scanners','vuln,secret','--format','json','--output','/reports/trivy.json'])
 const report=JSON.parse(await readFile(path.join(directory,'trivy.json'),'utf8'))
 assert.equal(report.SchemaVersion,2,'Unexpected scanner report format')
 assert(report.Metadata?.ImageID,'Scanner must identify the tested image')
 assert(report.Results?.some(r=>r.Class==='os-pkgs'),'OS packages were not scanned')
 assert(report.Results?.some(r=>r.Type==='node-pkg'),'Node packages were not scanned')
 await writeFile(path.join(directory,'trivy.json'),JSON.stringify(redactSecrets(report),null,2)+'\n')
 scan(['--format','cyclonedx','--output','/reports/sbom.cdx.json'])
 const findings=securityFindings(report)
 await writeFile(path.join(directory,'policy.json'),JSON.stringify({image,scanner,checkedAt:new Date().toISOString(),policy:'Block fixable HIGH/CRITICAL vulnerabilities and HIGH/CRITICAL secrets',...findings},null,2)+'\n')
 console.log(JSON.stringify({blocking:findings.blocking,unfixedHighCritical:findings.unfixed.length,reports:directory}))
 assert.equal(findings.blocking.length,0,'Container security policy failed; see policy.json')
}finally{await rm(archive,{force:true})}
