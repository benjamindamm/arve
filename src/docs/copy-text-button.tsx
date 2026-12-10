'use client'
import {CopyButton} from './copy-button'
export function CopyTextButton({value,label='Kopieren'}:{value:string;label?:string}){
 return <CopyButton value={value} label={label}/>
}
