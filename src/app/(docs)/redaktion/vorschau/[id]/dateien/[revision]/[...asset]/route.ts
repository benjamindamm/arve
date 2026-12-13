import { readEditorialDraft } from '../../../../../../../../docs/editorial-preview'
import { buildComponentPage } from '../../../../../../../../docs/component-pages'
import { componentArtifactResponse, inlineStyleAsset } from '../../../../../../../../docs/component-artifact-response'

export async function GET(request: Request, { params }: { params: Promise<{ id: string; revision: string; asset: string[] }> }) {
  const { id, revision, asset } = await params
  const draft = await readEditorialDraft(id, request.headers)
  if (!draft?.page.component) return new Response(null, { status: 404 })
  const page = await buildComponentPage(draft.system, draft.page, draft.page.component, true)
  if (page.contract?.revision !== revision) return new Response(null, { status: 404 })
  const name = asset.join('/')
  const inline = new URL(request.url).searchParams.get('anzeige') === 'inline'
  return inlineStyleAsset(await componentArtifactResponse(page, name, inline), name)
}
