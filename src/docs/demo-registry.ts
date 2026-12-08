/** Executable examples are opt-in per system. Labels may change; stored keys do not. */
export const demoRegistry=[
 {system:'shadcn',value:'spartan-button',label:'Button · Angular / Spartan'},
 {system:'shadcn',value:'spartan-input',label:'Eingabefeld · Angular / Spartan'},
 {system:'shadcn',value:'spartan-checkbox',label:'Checkbox · Angular / Spartan'},
 {system:'shadcn',value:'spartan-switch',label:'Schalter · Angular / Spartan'},
] as const
export function demoOptions(system:string|undefined,current?:string){
 const options:{value:string;label:string;isDisabled?:boolean}[]=demoRegistry.filter(d=>d.system===system).map(({value,label})=>({value,label}))
 if(current&&!options.some(o=>o.value===current))options.push({value:current,label:`${current} · bestehende Zuordnung`,isDisabled:true})
 return options
}
