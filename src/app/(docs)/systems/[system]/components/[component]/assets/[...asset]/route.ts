import { inlineStyleAsset } from '../../../../../../../../docs/component-artifact-response'
import { GET as download } from '../../files/route'

// Preserve package directories so CSS @import and url() resolve in the browser.
export async function GET(request: Request, {params}: {params: Promise<{system:string;component:string;asset:string[]}>}) {
  const {system,component,asset}=await params
  const name=asset.join('/'), url=new URL(request.url)
  url.searchParams.set('path',name)
  const response=await download(new Request(url),{params:Promise.resolve({system,component})})
  return inlineStyleAsset(response, name)
}
