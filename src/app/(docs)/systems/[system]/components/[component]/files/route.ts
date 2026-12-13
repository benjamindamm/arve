import { getComponentPage } from '../../../../../../../docs/component-pages'
import { componentArtifactResponse } from '../../../../../../../docs/component-artifact-response'

export async function GET(request: Request, { params }: { params: Promise<{ system: string; component: string }> }) {
  const { system, component } = await params
  const query = new URL(request.url).searchParams
  return componentArtifactResponse(await getComponentPage(system, component), query.get('path'), query.get('display') === 'inline')
}
