import {insertEditorFields,copyEditorContainers} from '../../admin/editor-fields'
import type {Config,Field,Plugin} from 'payload'
import {ContractBindings,connectorOptions,validateContractReference} from './bindings'
import {ContractAssetSets,contractAssetOptions,contractAssetUpload,pageContractAssetFields,validatePageContractAssets} from './page-assets'

/** Optional Payload module. The registry reader has no Payload dependency. */
export const uiContractsPlugin=({enabled=true}:{enabled?:boolean}={}):Plugin=>config=>{
 if(!enabled)return config
 const contractFields:Field[]=[
  {name:'contractPicker',type:'ui',admin:{condition:(_,siblings)=>siblings.pageType==null||siblings.pageType==='component',components:{Field:'/src/contracts/payload/contract-picker#ContractPicker'}}},
  {name:'contract',type:'group',label:'Technischer Contract',admin:{hidden:true},fields:[
   {name:'library',type:'text',label:'Bibliothek'},
   {name:'component',type:'text',label:'Contract-Kennung'},
   {name:'revision',type:'text',label:'Export-Revision'},
  ]},
 ]
 return {...config,
  collections:[...(config.collections??[]).map(collection=>{if(!['pages','implementations'].includes(collection.slug))return collection;const fields=copyEditorContainers(collection.fields);if(!insertEditorFields(fields,['demo','verification'],contractFields))fields.push(...contractFields);if(collection.slug==='pages'&&!insertEditorFields(fields,['demo','verification'],pageContractAssetFields))fields.push(...pageContractAssetFields);return {...collection,fields,hooks:{...collection.hooks,beforeChange:[...(collection.slug==='pages'?[validatePageContractAssets]:[]),validateContractReference,...collection.hooks?.beforeChange??[]]}}}),ContractBindings,ContractAssetSets],
  endpoints:[...config.endpoints??[],connectorOptions,contractAssetOptions,contractAssetUpload],
 } satisfies Config
}
