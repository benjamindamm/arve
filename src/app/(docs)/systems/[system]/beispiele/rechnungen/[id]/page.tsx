import { SiteAnchor } from '../../../../../../../docs/site-anchor'
import Link from 'next/link'
import { Suspense } from 'react'
import { InvoiceBackLink } from '../../../../../../../docs/invoices/query'
import { staticPublication } from '../../../../../../../docs/site-path'
import { notFound } from 'next/navigation'
import { findInvoice, formatAmount, formatDate, statuses } from '../../../../../../../docs/invoices/data'

export default async function InvoiceDetail({ params }: {
  params: Promise<{ system: string; id: string }>
}) {
  const { system, id } = await params
  const base = `/systems/${system}/beispiele/rechnungen`
  const invoice = findInvoice(id)
  if (!invoice) notFound()
  return (
    <article className="invoice-detail">
      <Suspense fallback={<Link href={base}>← Zur Rechnungsliste</Link>}><InvoiceBackLink base={base}/></Suspense>
      <h1>Rechnung {invoice.id}</h1>
      <p>{invoice.title}</p>
      <dl className="invoice-facts">
        <div><dt>Rechnungsdatum</dt><dd>{formatDate(invoice.date)}</dd></div>
        <div><dt>Status</dt><dd><span className={'invoice-badge ' + invoice.status}>{statuses[invoice.status]}</span></dd></div>
        <div><dt>Betrag</dt><dd>{formatAmount(invoice.amount)}</dd></div>
      </dl>
      <SiteAnchor className="system-button" href={staticPublication ? '/examples/invoices/' + invoice.id + '.pdf' : base + '/' + invoice.id + '/pdf'} download>Rechnung herunterladen <span aria-hidden="true">↓</span></SiteAnchor>
    </article>
  )
}
