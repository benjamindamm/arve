import {normalizeCatalogue} from './component-catalogue-data'
import type {Page} from '../payload-types'
/** Public catalogue projection from the same CMS blocks used by the portal. */
export function patternCatalog(content:Page['content']) {
 return (content??[]).flatMap(block=>{
  if(block.blockType!=='workflowStudy'||typeof block.blockName!=='string'||!/^UX-\d{3}$/.test(block.blockName))return []
  const [category='',tagText='']=block.caption.split(' · Tags: ')
  return [{id:block.blockName,title:block.title,task:block.summary,status:'candidate',category:category.replace(/^Kategorie: /,''),tags:tagText==='ohne Tags'?[]:tagText.split(', ').filter(Boolean),steps:block.steps,observations:block.source}]
 })
}

export function filterPatterns<T extends {id:string;title:string;task:string;category:string;tags:string[]}>(entries:T[],query:string,category='') {
  const terms=normalizeCatalogue(query).trim().split(/\s+/).filter(Boolean)
  return entries.filter(entry=>(!category||entry.category===category)&&terms.every(term=>normalizeCatalogue([entry.id,entry.title,entry.task,entry.category,...entry.tags].join(' ')).includes(term)))
}
