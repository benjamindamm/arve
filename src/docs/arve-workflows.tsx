'use client'

import Link from 'next/link'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'

const workflows = [
  { id: 'designs', label: 'Aus bestehenden Designs', description: 'Der Agent analysiert vorhandene Entwürfe und erkennt wiederkehrende Komponenten, Layouts und Muster. Daraus schlägt er eine Gliederung und erste Handbuchseiten vor. Das Team entscheidet, welche Muster als gemeinsame Regeln gelten.' },
  { id: 'gespraech', label: 'Im Gespräch mit dem Agenten', description: 'Das Team fragt: «Unsere Markenfarbe ist rot. Wie unterscheiden wir primäre Aktionen von Fehlern?» Der Agent zeigt zwei Farbzuordnungen und fragt nach der gewünschten Bedeutung. Das Team vergleicht, entscheidet oder lässt die Frage offen. Daraus entsteht eine Richtlinie für das Handbuch.' },
  { id: 'ziele', label: 'Von Zielen zum Aufbau', description: 'Das Team nennt ein Ziel: «Unsere Formulare sollen auf dem Smartphone leichter zu bedienen sein.» Der Agent schlägt passende Layouts, Komponenten und Bedienmuster vor und zeigt, welche Regeln das Handbuch dafür braucht. Das Team wählt aus, was es weiter ausarbeiten will.' },
]

export function ArveWorkflows() {
  return (
    <section id="workflows" className="shell platform-workflows" aria-labelledby="workflows-title">
      <h2 id="workflows-title">Wie das Handbuch entsteht</h2>
      <p className="platform-workflows-intro">
        Ein bestehendes Design, eine mündlich formulierte Regel oder ein Ziel reichen als Ausgangspunkt.
        Der Agent macht daraus einen Vorschlag, den das Team prüft und ins Handbuch übernimmt.
      </p>
      <Tabs defaultValue="designs" className="block">
        <TabsList className="platform-workflow-tabs w-full items-stretch justify-start rounded-none bg-transparent p-0" aria-label="Arbeitsweg wählen">
          {workflows.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="h-auto justify-start whitespace-normal rounded-none transition-none focus-visible:outline-offset-[4px] data-[active]:shadow-none"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {workflows.map(({ id, label, description }, index) => (
          <TabsContent key={id} value={id} keepMounted className="platform-workflow-panel">
            <h3>{label}</h3>
            <p>{description}</p>
            <div className="platform-workflow-actions">
              {[
                [['Mit Autoren-Skills starten', '/handbuch/autoren-skills'], ['Zusammenarbeit', '/handbuch/arbeitsweise']],
                [['Farbklärung ausprobieren', '/handbuch/interaktion-mit-agenten'], ['Redaktion und Seitenstatus', '/handbuch/redaktion']],
                [['Ein eigenes System aufbauen', '/handbuch/eigenes-system'], ['Zum Arve-Handbuch', '/handbuch']],
              ][index].map(([text, href], action) => (
                <Link key={href} href={href} className={action === 0 ? 'platform-primary-link' : 'platform-workflow-secondary'}>
                  {text}<span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
