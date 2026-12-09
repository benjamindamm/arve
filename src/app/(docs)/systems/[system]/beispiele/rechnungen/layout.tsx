import Link from 'next/link'
import type { ReactNode } from 'react'

export default async function InvoiceLayout({ children, params }: { children: ReactNode; params: Promise<{ system: string }> }) {
  const { system } = await params
  const base = `/systems/${system}/beispiele/rechnungen`
  return (
    <main id="inhalt" className="shell invoice-example">
      <div className="invoice-banner"><strong>Kundenportal · Beispiel</strong><Link href={`/systems/${system}/patterns`}>Zur Pattern-Doku</Link></div>
      <div className="invoice-shell">
        <nav className="invoice-nav" aria-label="Kundenportal">
          <Link className="invoice-current" href={base} aria-current="true">Rechnungen</Link>
          <Link href={`/systems/${system}/suchen-filtern`}>Suchen und Filtern</Link>
          <Link href={`/systems/${system}/laden-leer-fehler`}>Laden, leer und Fehler</Link>
        </nav>
        <div className="invoice-main">{children}</div>
      </div>
    </main>
  )
}
