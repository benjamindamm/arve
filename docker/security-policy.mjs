/** Release policy: known unfixed CVEs remain visible; fixable HIGH/CRITICAL block. */
export function securityFindings(report){
 const blocking=[],unfixed=[]
 for(const result of report.Results??[]){
  for(const vulnerability of result.Vulnerabilities??[]){
   if(!['HIGH','CRITICAL'].includes(vulnerability.Severity))continue
   const item={target:result.Target,id:vulnerability.VulnerabilityID,package:vulnerability.PkgName,severity:vulnerability.Severity,fixedVersion:vulnerability.FixedVersion??null}
   ;(vulnerability.FixedVersion?blocking:unfixed).push(item)
  }
  for(const secret of result.Secrets??[])if(['HIGH','CRITICAL'].includes(secret.Severity))blocking.push({target:result.Target,id:secret.RuleID,severity:secret.Severity,kind:'secret'})
 }
 return {blocking,unfixed}
}
export function redactSecrets(report){
 for(const result of report.Results??[])for(const secret of result.Secrets??[]){secret.Match='[redacted]';delete secret.Code}
 return report
}
