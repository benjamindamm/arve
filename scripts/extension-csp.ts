import {parseArgs} from 'node:util'
import {loadPackagesFromEnv} from '../src/modules/package-intake'
import {buildExtensionCsp} from '../src/modules/extension-csp'

const {values}=parseArgs({options:{
  origin:{type:'string',multiple:true},
  'allowed-origin':{type:'string',multiple:true},
  help:{type:'boolean'},
}})
if(values.help){
  console.log('npm run extension:csp -- --origin https://arve.example.com [--origin https://staging.example.com] [--allowed-origin https://storybook.company.example]\nPrints the example-origin headers (including frame-ancestors) and the host frame-src directive for registered packages plus allowlisted URL embeds. The example operator must apply the headers at the HTTP origin; meta tags are not sufficient.')
  process.exit(0)
}
const origins=[...(values.origin??[]), ...(process.env.ARVE_PUBLIC_ORIGINS??'').split(/[, ]+/).filter(Boolean)]
if(!origins.length)throw new Error('At least one Arve origin is required (--origin or ARVE_PUBLIC_ORIGINS).')
const allowedOrigins=[...(values['allowed-origin']??[]), ...(process.env.ARVE_ALLOWED_ORIGINS??'').split(/[, ]+/).filter(Boolean)]
const packages=await loadPackagesFromEnv()
if(!packages.length&&!allowedOrigins.length)throw new Error('No registered example packages or allowed URL origins found.')
console.log(JSON.stringify(buildExtensionCsp(packages,origins,allowedOrigins),null,2))
