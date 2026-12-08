'use client'
import Link from 'next/link'
import {useConfig} from '@payloadcms/ui'
export function AuthorDashboard(){
 const {config}=useConfig()
 return <section className="arve-author-start"><h2>Am Handbuch arbeiten</h2><p>Design-System wählen, Seiten finden und Inhalte bearbeiten.</p><Link href={`${config.routes.admin}/handbook`}>Seitenbaum öffnen →</Link><a href="/handbuch/eigenes-system">Anleitung für Autoren →</a></section>
}
