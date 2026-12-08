import {redirect} from 'next/navigation'
import type {AdminViewServerProps} from 'payload'
import {DefaultTemplate} from '@payloadcms/next/templates'
import {Gutter} from '@payloadcms/ui'
import {PageTree} from './page-tree'
export async function PageTreeView(props:AdminViewServerProps){
 const {req,visibleEntities}=props.initPageResult
 if(!req.user)redirect(`${req.payload.config.routes.admin}/login?redirect=${encodeURIComponent(req.payload.config.routes.admin+'/handbook'+(props.searchParams?.system?'?system='+encodeURIComponent(String(props.searchParams.system)):''))}`)
 const systems=req.user?(await req.payload.find({collection:'design-systems',pagination:false,sort:'name',depth:0,overrideAccess:false,req})).docs.map(s=>({id:s.id,name:s.name,slug:s.slug})):[]
 return <DefaultTemplate {...props} req={req} visibleEntities={visibleEntities}><Gutter><PageTree systems={systems} initialSystem={String(props.searchParams?.system??'')} initialPage={Number(props.searchParams?.page)||null}/></Gutter></DefaultTemplate>
}
