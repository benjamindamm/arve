'use client'
import {useRowLabel} from '@payloadcms/ui'
export function EditorRowLabel(){
 const {data,rowNumber}=useRowLabel<Record<string,unknown>>()
 const title=['title','role','label','name','token'].map(k=>data?.[k]).find(v=>typeof v==='string'&&v.trim()) as string|undefined
 return <span>{title?.slice(0,100)||`Eintrag ${(rowNumber??0)+1}`}</span>
}

import {useField} from '@payloadcms/ui'
const kinds:Record<string,string>={spacingRelations:'Gruppierung',spacingInset:'Innenraum',motionRoles:'Bewegungsrollen',motionDuration:'Dauervergleich',motionCurves:'Verlaufvergleich',text:'Text',colorPalette:'Farbproben',contrastComparison:'Kontrastvergleich',typographySpecimen:'Typografieprobe',spacingScale:'Abstandsskala',spacingExample:'Abstandsanwendung',layoutSpecimen:'Layoutprobe',componentSpecimen:'Komponentenprobe',guideline:'Do / Don’t',study:'Gestaltungsstudie',componentStudy:'Komponentenstudie',workflowStudy:'Ablaufstudie',messageComparison:'Meldungsvergleich'}
function text(node:any):string{return typeof node?.text==='string'?node.text:(node?.children??[]).map(text).join('')}
export function EditorBlockLabel({readOnly=false}:{readOnly?:boolean}){
 const {data,path,rowNumber}=useRowLabel<Record<string,any>>()
 const {value,setValue,disabled}=useField<string>({path:`${path}.blockName`})
 const kind=kinds[data?.blockType]??'Baustein'
 const heading=data?.body?.root?.children?.find((node:any)=>node.type==='heading')
 const title=(data?.title||text(heading)||(data?.body?.root?.children??[]).map(text).find((v:string)=>v.trim())||kind).slice(0,120)
 return <div className="arve-admin-block-label"><span className="arve-admin-block-number">{String((rowNumber??0)+1).padStart(2,'0')}</span><strong>{title}</strong><span className="arve-admin-block-kind">{kind}</span>
  <details onClick={e=>e.stopPropagation()} onKeyDown={e=>e.stopPropagation()}><summary>Kennung</summary><label>Abschnittskennung<input aria-label={`Abschnittskennung: ${title}`} value={value??''} disabled={disabled||readOnly} onChange={e=>setValue(e.target.value)}/></label><small>Für bestehende Abschnittsbezüge. Nur bewusst ändern.</small></details>
 </div>
}
