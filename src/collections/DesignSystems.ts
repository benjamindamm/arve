import {lockSystemPages} from '../access/transaction-lock'
import {componentReleaseField} from './component-release'
import {administrators,scope,relationID,isAdministrator} from '../access/permissions'
import {APIError,type CollectionConfig } from 'payload'
import {systemExportEndpoint} from '../admin/system-export'
import {systemDeleteEndpoint} from '../admin/system-delete-endpoint'
import {checkGuidanceIds} from '../docs/global-guidance'

export const systemSlug = /^[a-z][a-z0-9-]{0,79}$/

export const DesignSystems: CollectionConfig = {
  slug: 'design-systems',
  labels: { singular: 'Design-System', plural: 'Design-Systeme' },
  admin: { useAsTitle: 'name' },
  endpoints:[systemExportEndpoint,systemDeleteEndpoint],
  access:{read:()=>true,create:administrators,update:({req})=>scope(req.user,'id','publisher'),delete:administrators},
  hooks:{beforeChange:[async({data,originalDoc,req})=>{
  if(originalDoc?.id)await lockSystemPages(req,originalDoc.id)
    const home=relationID(data.home);
    if(home){const page=await req.payload.findByID({collection:'pages',id:home,depth:0,draft:true,overrideAccess:true,req});if(relationID(page.designSystem)!==originalDoc?.id)throw new APIError('Die Startseite muss zu diesem Design-System gehören.',400)}
    try{checkGuidanceIds(data.guidance)}catch(error){throw new APIError(error instanceof Error?error.message:'Ungültige Arbeitshilfen.',400)}
    return data
  }]},
  fields: [
    {name:'fourEyes',type:'checkbox',label:'Freigabe durch eine zweite Person',access:{create:({req})=>isAdministrator(req.user),update:({req})=>isAdministrator(req.user)}},
    {name:'pageTree',type:'ui',admin:{components:{Field:'/src/admin/page-tree-links#PageTreeSystemLink'}}},
    {name:'profilePanel',type:'ui',admin:{components:{Field:'/src/admin/profile-panel#ProfilePanel'}}},
    { name: 'name', type: 'text', required: true },
    { name: 'slug', label:'URL-Kennung', type: 'text', required: true, unique: true,
      validate: (value: string | null | undefined) => Boolean(value && systemSlug.test(value)) || 'Kleinbuchstaben, Ziffern und Bindestriche verwenden.' },
    { name: 'description', type: 'textarea', label: 'Beschreibung' },
    componentReleaseField,
    { name: 'theme', type: 'select', label: 'Portalgestaltung', defaultValue: 'neutral', options: [{value:'neutral',label:'Neutral'},{value:'blue',label:'Blau'}] },
    { name: 'home', type: 'relationship', relationTo: 'pages', label: 'Startseite' },
    { name: 'guidance', type: 'json', label: 'Arbeitshilfen aus Arve',
      admin: { description: 'Geordnete Auswahl globaler Arve-Leitfäden für die zweite Sidebar-Sektion. Leer lassen, wenn keine nötig sind.', components: {Field: '/src/admin/guidance-field#GuidanceField'} } },
    {name:'jsonExport',type:'ui',admin:{components:{Field:'/src/admin/system-export-field#SystemExportField'}}},
    {name:'deletePanel',type:'ui',admin:{components:{Field:'/src/admin/system-delete-panel#SystemDeletePanel'}}},
  ],
}
