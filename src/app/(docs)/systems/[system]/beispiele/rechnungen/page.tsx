import { Suspense } from 'react'
import { InvoiceQuery } from '../../../../../../docs/invoices/query'

export default async function InvoicePage({ params }: { params: Promise<{ system: string }> }) {
  const { system } = await params
  const base = `/systems/${system}/beispiele/rechnungen`
  return (
    <section aria-labelledby="rechnungen-title">
      <h1 id="rechnungen-title">Rechnungen</h1>
      <p>Finde eine Rechnung und lade sie als PDF herunter.</p>
      <Suspense fallback={<p role="status">Rechnungsliste wird geladen …</p>}><InvoiceQuery base={base}/></Suspense>
    </section>
  )
}
