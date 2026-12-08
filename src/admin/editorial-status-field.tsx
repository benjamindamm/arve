'use client'
import {SelectField,useDocumentInfo} from '@payloadcms/ui'
import type {SelectFieldClientProps} from 'payload'
import {editorialStates} from '../docs/editorial'

/** Keep the saved value readable, but never offer authors a new approval. */
export function EditorialStatusField(props:SelectFieldClientProps){
 const {hasPublishPermission}=useDocumentInfo()
 const options=(props.field.options??editorialStates).map(option=>typeof option==='object'&&option.value==='checked'?{...option,isDisabled:!hasPublishPermission}:option)
 return <SelectField {...props} field={{...props.field,options}}/>
}
