import {relationID} from '../access/permissions'

/** Provenance is checked on both writes and reads, including pins stored before this guard existed. */
export async function assetSetBelongsToSystem(payload: any, set: {page?: unknown; designSystem?: unknown}, system: number, req?: any) {
  const owner = relationID(set.designSystem)
  if (owner !== undefined) return owner === system
  // Compatibility for pre-migration sets while their original page still exists.
  const source = relationID(set.page)
  if (!source) return false
  const page = await payload.findByID({collection:'pages',id:source,depth:0,draft:true,overrideAccess:true,disableErrors:true,...(req ? {req} : {})})
  return Boolean(page && relationID(page.designSystem) === system)
}
