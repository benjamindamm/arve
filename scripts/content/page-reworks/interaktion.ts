import type { Page } from '../../../src/payload-types'

type Block = NonNullable<Page['content']>[number]
export function interactionLinks(name: string, heading: string, links: [string, string][]): Block {
  const block = interactionText(name, heading)
  if (block.blockType !== 'text') throw new Error('Textblock erwartet')
  block.body.root.children.push(...links.map(([text, url]) => ({ type: 'paragraph', version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children: [{
    type: 'link', version: 1, fields: { linkType: 'custom', url, newTab: false }, children: [{ type: 'text', version: 1, text }],
  }] })))
  return block
}
export const interactionOverview = interactionLinks('interaction-overview', 'Interaktion', [['Interaktion öffnen', '/systems/shadcn/interaktion']])
if (interactionOverview.blockType === 'text') interactionOverview.body.root.children.splice(1, 0, ...((interactionText('copy', '', 'Bedienbarkeit sichtbar machen: durch Form, Unterstreichung, Zustände und einen klaren Fokusring.') as Extract<Block, {blockType:'text'}>).body.root.children.slice(1)))
export function interactionText(name: string, heading: string, ...paragraphs: string[]): Block {
  const node = (text: string) => ({ type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' })
  return { blockType: 'text', blockName: name, body: { root: {
    type: 'root', version: 1, direction: 'ltr', format: '', indent: 0,
    children: [
      { type: 'heading', tag: 'h2', version: 1, direction: 'ltr', format: '', indent: 0, children: [node(heading)] },
      ...paragraphs.map(text => ({ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, children: [node(text)] })),
    ],
  } } }
}
export const release = {
  title: 'Interaktion',
  summary: 'Woran man erkennt, was bedienbar ist und wo man gerade bedient.',
  content: [
    interactionText('interaction-recognition', 'Bedienbarkeit beginnt vor dem Hover',
      'Ein Link im Lesetext ist unterstrichen. Eine Aktion hat eine erkennbare Schaltfläche und eine klare Beschriftung. Ein Eingabefeld zeigt seine Grenze und sein Label.',
      'Hover verstärkt ein vorhandenes Signal; er macht ein verborgenes Element nicht erst auffindbar. Auf Touch-Geräten muss die Bedienbarkeit ohne Hover erkennbar bleiben. Ein Handzeiger allein reicht nicht.'),
    interactionText('interaction-states', 'Ein Element, vier sichtbare Zustände',
      'Ruhezustand zeigt Bedienbarkeit. Hover bestätigt das berührte Ziel. Der Fokusring zeigt die Tastaturposition. Gedrückt gibt während der Betätigung Rückmeldung.',
      'Lokaler Gestaltungsvergleich: Beim Textlink wird die Unterstreichung bei Hover kräftiger, beim Button die Fläche. Fokus ergänzt einen abgesetzten Ring. Gedrückt erhält eine andere Fläche beziehungsweise Textdekoration. Diese Muster zeigen Zustände; sie sind keine zusätzlichen klickbaren Bedienelemente.',
      'Hover und Tastaturfokus können gleichzeitig auftreten. Der Fokusring bleibt dann erhalten. Gedrückt ist kein dauerhaft ausgewählter Zustand; Auswahl braucht ein eigenes, beständiges Zeichen.'),
    interactionText('interaction-ring', 'Der Fokusring zeigt: Hier bin ich',
      'Ein abgesetzter Ring umschliesst das ganze Bedienelement. Er muss auf der Fläche dahinter und neben dem Element erkennbar bleiben; Abstand verhindert, dass er mit der Kontur verschmilzt.',
      'Lokales Rezept: 2 px Kontur mit 4 px Abstand. Der Vergleich zeigt zusätzlich eine zweifarbige Variante auf dunkler Fläche. Das ist eine Gestaltungsentscheidung, keine pauschale Kontrastfreigabe. Fokus darf weder abgeschnitten noch durch andere Inhalte verdeckt werden.'),
    interactionText('interaction-flying', 'Fokus verfolgen: direkt oder bewegt',
      'Tabbe durch die drei Aktionen. Der feste Ring markiert das aktuelle Ziel sofort. Optional begleitet ein bewegter Rahmen den Wechsel: Flying Focus.',
      'Flying Focus ist eine lokale, optionale Erweiterung und kein shadcn-Standard. Er ergänzt die sofort sichtbare Fokusmarkierung. Bei reduzierter Bewegung wechselt der Rahmen ohne Animation; die Einstellung lässt sich auch hier vergleichen. Auswahl und Fokus bleiben unabhängig.'),
    interactionText('interaction-choice', 'Link oder Button?',
      'Das Ergebnis entscheidet, nicht die Form: Ein Link öffnet ein Ziel. Ein Button führt eine Aktion aus.',
      'Im Beispiel führen Textlink und gefüllter Link zum selben Abschnitt „Deine Übersicht“. Beide behalten ihre Adresse und lassen sich in einem neuen Tab öffnen. „Filter zurücksetzen“ ändert dagegen die aktuelle Auswahl.',
      'Primär und sekundär beschreiben die Gewichtung. Auch ein dezenter Textbutton bleibt eine Aktion. Die shadcn-Variante „link“ allein macht aus einem Button keinen Link. Ein Formularabschluss bleibt eine Aktion, auch wenn danach eine andere Seite erscheint.'),
    interactionText('interaction-focus', 'Fokus ist nicht Auswahl',
      'Der Fokusrahmen zeigt, wo die Tastatur bedient. Der ausgefüllte Auswahlpunkt zeigt, welcher Wert gilt. Er bleibt bestehen, wenn der Fokus weiterwandert.',
      'Im Beispiel wählst du einen Zeitraum. Tab führt zur Auswahlgruppe und danach weiter; Pfeiltasten wechseln innerhalb der nativen Radiogruppe Fokus und Auswahl. Hover hebt nur das berührte Element hervor und ersetzt keinen Fokus.'),
    interactionText('interaction-close', 'Schliessen und weiterarbeiten',
      'Öffne den Dialog, ändere den Namen und schliesse mit Escape oder „Abbrechen“: Der bisherige Name bleibt erhalten. Erst „Übernehmen“ speichert den Entwurf für dieses Beispiel.',
      'Der Fokus beginnt im Namensfeld, bleibt beim Tabben im modalen Dialog und kehrt nach dem Schliessen zu „Name bearbeiten“ zurück. Diese Vereinbarung gilt für dieses Beispiel; Escape verwirft nicht pauschal Eingaben auf der ganzen Seite.',
      'Die Einfügemarke zeigt, wo Text entsteht. Textmarkierung zeigt den ersetzten Bereich; der Fokusrahmen das aktive Feld. Der native Textcursor folgt der Umgebung. Eigenes Blinken ist hier weder Ladeanzeige noch zusätzliche Vorgabe.'),
    interactionText('interaction-availability', 'Wenn eine Aktion nicht verfügbar ist',
      'Die abgeschwächte Darstellung zeigt eine Sperre; der Hinweis daneben erklärt den Grund. Die freigegebene Variante bleibt klar als Aktion erkennbar. Native deaktivierte Buttons werden beim Tabben übersprungen.',
      'Bei einer laufenden Aktion: Ergebnis rückmelden und versehentliche Mehrfachausführung verhindern. Eine Statusmeldung allein soll den Fokus nicht aus der aktuellen Aufgabe ziehen.'),
    interactionText('interaction-scope', 'Geltungsbereich',
      'Die Beispiele sind lokale Web-Referenzen für das shadcn-Handbuch. Sie verwenden native HTML-Bedienung und die Gestaltung des Portals; sie sind keine zusätzlichen ui-contracts und kein Nachweis für iOS oder Android.',
      'Gemeinsam gilt die Absicht: Ziel, Aktion und Auswahl unterscheiden, Orientierung erhalten und Schliessfolgen erklären. Konkrete Tasten und Navigationskonventionen richten sich nach Plattform und Komponente. Eine vollständige Prüfung mit Hilfstechnologien steht aus.'),
    interactionLinks('interaction-sources', 'Quellen', [
      ['W3C: Sichtbarer Tastaturfokus', 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html'],
      ['W3C: Bedeutung nicht nur durch Farbe', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html'],
      ['W3C: Bewegung durch Interaktion', 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html'],
      ['WAI-ARIA APG: Links', 'https://www.w3.org/WAI/ARIA/apg/patterns/link/'],
      ['WAI-ARIA APG: Buttons', 'https://www.w3.org/WAI/ARIA/apg/patterns/button/'],
      ['Tastatur, Fokus und Auswahl', 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/'],
      ['Modale Dialoge', 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/'],
      ['MDN: Einfügemarke', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color'],
    ]),
    interactionLinks('interaction-related', 'Vertiefen', [['Button','/systems/shadcn/components/button'],['Input','/systems/shadcn/components/input'],['Visuelle Zustände','/systems/shadcn/themes-und-zustaende'],['Barrierefreiheit','/systems/shadcn/barrierefreiheit']]),
  ],
} satisfies Pick<Page, 'title' | 'summary' | 'content'>
