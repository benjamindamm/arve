import legacy from './layout-legacy.json'
import {globalGuidance} from './global-guidance'
const guidanceSections=new Set(globalGuidance.map(entry=>entry.slug))
/** Legacy addresses are compatibility only; canonical addresses come from CMS parents. */
export const legacyLayoutSections:Record<string,string>=legacy.sections
export const legacyLayoutHrefs:Record<string,string>=legacy.hrefs
export function canonicalHandbookHref(value:string){
 const match=value.match(/^(\/systems\/([a-z][a-z0-9-]+)\/)([^?#]*)(.*)$/)
 if(!match)return value
 const prefix=match[1]
 const section=match[3].replace(/\/$/,'')
 if(guidanceSections.has(section))return '/handbuch/wissen/'+section+match[4]
 return legacyLayoutHrefs[section]?prefix+legacyLayoutHrefs[section]+match[4]:value
}
export function isLayoutRedirect(page:{content?:{blockName?:string|null}[]|null}){
 return page.content?.[0]?.blockName==='layout-redirect'
}
