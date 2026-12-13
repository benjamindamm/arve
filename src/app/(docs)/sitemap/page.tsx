import { publicSitemap, type SitemapNode } from '../../../docs/public-sitemap'
import { SiteAnchor } from '../../../docs/site-anchor'
import './tree.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Sitemap' }

function Branch({ nodes }: { nodes: SitemapNode[] }) {
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.path}>
          <SiteAnchor href={node.path}>{node.title}</SiteAnchor>
          {node.children.length > 0 && <Branch nodes={node.children} />}
        </li>
      ))}
    </ul>
  )
}
export default async function Sitemap() {
  const roots = await publicSitemap()
  return (
    <main className="shell public-tree" id="inhalt">
      <h1>Sitemap</h1>
      {(process.env.ARVE_STATIC_EXPORT !== '1' || process.env.ARVE_PUBLIC_ORIGINS) && (
        <SiteAnchor href="/sitemap.xml">sitemap.xml</SiteAnchor>
      )}
      {roots.length ? (
        <nav aria-label="Veröffentlichte Seiten">
          <Branch nodes={roots} />
        </nav>
      ) : (
        <p>Noch keine Seiten veröffentlicht.</p>
      )}
    </main>
  )
}
