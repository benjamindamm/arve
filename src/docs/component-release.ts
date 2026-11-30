export type ComponentRelease={version:string|null;libraries:{library:string;platform:string|null;version:string}[]}
type Source={componentRelease?:{version?:string|null;libraries?:{library?:string|null;platform?:string|null;version?:string|null}[]|null}|null}
const text=(value:string|null|undefined)=>value?.trim()||null
/** A declared documentation target, never inferred package coverage or technical approval. */
export function componentReleaseOf(system?:Source|null):ComponentRelease|null{
 const value=system?.componentRelease
 const version=text(value?.version)
 const libraries=(value?.libraries??[]).flatMap(row=>{
  const library=text(row.library),version=text(row.version)
  return library&&version?[{library,version,platform:text(row.platform)}]:[]
 })
 return version||libraries.length?{version,libraries}:null
}
