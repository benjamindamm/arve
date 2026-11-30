/** Opaque six-digit sRGB pairs only. Targets are local choices of the shadcn showcase. */
export const foundationContrastTargets={text:4.5,boundary:3,focus:3} as const
export type ContrastKind=keyof typeof foundationContrastTargets
export function contrastRatio(foreground:string,background:string){
 const luminance=(hex:string)=>{
  if(!/^#[a-f0-9]{6}$/i.test(hex))throw new Error('An opaque six-digit sRGB value is required.')
  return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)
 }
 const a=luminance(foreground),b=luminance(background)
 return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
export function evaluateContrast(foreground:string,background:string,target:number){
 if(!Number.isFinite(target)||target<1||target>21)throw new Error('Contrast target must be within 1..21.')
 const ratio=contrastRatio(foreground,background)
 return {foreground,background,ratio,target,meetsTarget:ratio>=target}
}
export const contrastNumber=(value:number)=>value.toFixed(2).replace('.',',')
export const contrastTarget=(value:number)=>String(value).replace('.',',')
