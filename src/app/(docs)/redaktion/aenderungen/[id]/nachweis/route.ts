import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { reviewData } from '../../../../../../docs/review/data'
import { editorialPageId } from '../../../../../../docs/editorial-preview-paths'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = editorialPageId((await params).id)
  const image = new URL(request.url).searchParams.get('bild')
  const dir = process.env.ARVE_CONTINUITY_DIR
  const deny = () => new Response(null, { status: 404 })
  if (!dir || !id || !image || !/^[a-f0-9]{64}$/.test(image)) return deny()
  const result = await reviewData(request.headers, id)
  if (!result?.detail?.findings?.some((f) => [f.before, f.after, f.diff].includes(image))) return deny()
  const data = await readFile(join(dir, 'images', image + '.png')).catch(() => null)
  if (!data || createHash('sha256').update(data).digest('hex') !== image) return deny()
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
