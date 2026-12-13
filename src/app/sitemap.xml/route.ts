import { publicSitemap, sitemapXML } from '../../docs/public-sitemap'

export const dynamic = 'force-dynamic'
export async function GET(request: Request) {
  const configured =
    process.env.ARVE_PUBLIC_ORIGINS?.split(/[, ]+/).find(Boolean)
  const host = request.headers.get('host')
  const protocol =
    request.headers.get('x-forwarded-proto') === 'https'
      ? 'https:'
      : new URL(request.url).protocol
  const origin = configured || (host ? protocol + '//' + host : request.url)
  return new Response(sitemapXML(await publicSitemap(), origin), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}
