'use client'
import {useId} from 'react'
import {TextField,useField} from '@payloadcms/ui'
import type {TextFieldClientProps} from 'payload'
/** Keep Payload's text input, errors and validation; add a linked native picker. */
export function ColorField(props:TextFieldClientProps){
 const {value,setValue,disabled}=useField<string>({potentiallyStalePath:props.path})
 const id=useId(),valid=/^#[a-f0-9]{6}$/i.test(value??'')
 return <div className="arve-admin-color"><TextField {...props}/><div className="arve-admin-color-picker">
  <label htmlFor={id}>Farbe auswählen</label><input id={id} type="color" aria-label={`Farbe auswählen: ${typeof props.field.label==='string'?props.field.label:props.path}`} value={valid?value:'#ffffff'} disabled={props.readOnly||disabled} onChange={e=>setValue(e.target.value.toUpperCase())}/>
  {!valid&&<span>Noch kein gültiger Farbwert</span>}
 </div></div>
}
