import {test} from 'node:test'
import assert from 'node:assert/strict'
import {securityFindings,redactSecrets} from './security-policy.mjs'
test('fixable high/critical and severe secrets block; unfixed findings stay explicit',()=>{
 const report={Results:[{Target:'runtime',Vulnerabilities:[{VulnerabilityID:'fixed',Severity:'HIGH',FixedVersion:'2'},{VulnerabilityID:'unfixed',Severity:'CRITICAL'},{VulnerabilityID:'minor',Severity:'LOW',FixedVersion:'3'}],Secrets:[{RuleID:'token',Severity:'HIGH',Match:'must-not-leak',Code:{Lines:['must-not-leak']}}]}]}
 const findings=securityFindings(report)
 assert.deepEqual(findings.blocking.map(f=>f.id),['fixed','token']);assert.deepEqual(findings.unfixed.map(f=>f.id),['unfixed'])
 const output=JSON.stringify(redactSecrets(report));assert(!output.includes('must-not-leak'));assert(output.includes('token'))
})
