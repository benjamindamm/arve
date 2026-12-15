import {normalizeCatalogue} from './component-catalogue-data'
import type {PresentationCardLink} from './presentation-cards'
import type {SearchMetadata} from './search-metadata'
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

export type PatternGuide={title:string; summary?:string|null; path:string; cardId?:string; synonyms?:string[]}

/** Curated cards take the place of the same child destination, retaining its title for discovery. */
export function catalogueGuides(cards:PresentationCardLink[], children:PatternGuide[], metadata:SearchMetadata):PatternGuide[] {
 const cardPaths = new Set(cards.map(card => card.href))
 return [
   ...cards.map(card => {
     const child = children.find(guide => guide.path === card.href)
     const synonyms = (metadata.guidance ?? []).filter(item => item.section === card.section).flatMap(item => item.synonyms)
     if (child) synonyms.push(child.title)
     return {cardId:card.id, title:card.title, summary:card.summary, path:card.href, synonyms}
   }),
   ...children.filter(guide => !cardPaths.has(guide.path)),
 ]
}

/** Explicit tasks and ordinary guide pages share a search, but never change the observation register. */
export function filterPatternGuides(guides:PatternGuide[], query:string){
 const terms=normalizeCatalogue(query).trim().split(/\s+/).filter(Boolean)
 return guides.filter(guide=>terms.every(term=>normalizeCatalogue([guide.title,guide.summary,...(guide.synonyms ?? [])].join(' ')).includes(term)))
}
