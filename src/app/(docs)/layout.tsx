import '../../docs/spacing-comparison.css'
import '../../docs/motion-specimens.css'
import '../../docs/component-specimen.css'
import { SiteAnchor } from '../../docs/site-anchor'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode, CSSProperties } from 'react'
import './docs.css'
import './handbook.css'
import './product-ui.css'
import '../../docs/native-select.css'
import '../../docs/color-blocks.css'
import '../../docs/type-spacing-blocks.css'
import '../../docs/layout-specimen.css'
import { sitePath, staticPublication } from '../../docs/site-path'
import {arveVersion} from '../../version'
import {SiteMenu} from '../../docs/site-menu'

export const metadata: Metadata = {
  generator: `Arve ${arveVersion}`,
  title: { default: 'Arve · Design-Systeme', template: '%s | Arve' },
  description: 'Arve verbindet Designwissen, UI Contracts und Komponentenbibliotheken. Eine gemeinsame Grundlage für Teams und KI-Agenten.',
  icons: { icon: [{ url: sitePath('/arve-favicon.svg'), type: 'image/svg+xml' }] },
}

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de-CH">
      <body style={{ '--arve-mark-image': `url("${sitePath('/arve-mark.svg')}")` } as CSSProperties}>
        <SiteAnchor className="fixed top-2 left-2 z-[2] -translate-y-[150%] bg-muted p-3 focus:translate-y-0" href="#inhalt">Zum Inhalt</SiteAnchor>
        <header className="border-b border-border">
          <div className="shell flex min-h-[74px] items-center justify-between gap-6 max-[520px]:flex-wrap max-[520px]:gap-3 max-[520px]:py-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[26px] font-[750] tracking-[-.04em]"><span aria-hidden="true" className="arve-mark" />Arve</Link>
            <SiteMenu cmsEnabled={!staticPublication} version={arveVersion}/>
          </div>
        </header>
        {children}
        <footer className="shell mt-[55px] flex flex-wrap justify-between gap-4 border-t border-border pt-[22px] pb-[30px] text-[13px] text-muted-foreground"><span>Arve · Design-Systeme</span><SiteAnchor className="hover:text-foreground" href="/sitemap">Sitemap</SiteAnchor>{staticPublication ? <span>Veröffentlichtes Handbuch</span> : <SiteAnchor className="hover:text-foreground" href="/admin/handbook">Handbuch pflegen</SiteAnchor>}</footer>
      </body>
    </html>
  )
}
