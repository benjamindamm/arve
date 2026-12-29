import { overviewTemplates, templateId } from '../../scripts/overview-templates.mjs'

// Portable authoring hints travel with the source, outside the rendered text.
export const navigationSource = `version: 1
# Für Redaktion und Agenten: Die Rolle legt die Übersichtsvorlage fest.
# presentation mit Schlüssel und Version erhalten. Die fünf Kapitel gehören unter home.
${Object.entries(overviewTemplates)
  .map(([role, binding]) => '# ' + role + ' → ' + templateId(binding))
  .join('\n')}
# Der Systemstart listet die eigenen Kapitel automatisch auf. Optionale ältere Abschnitte:
# Systemstart: <!-- text: home-tasks --> und <!-- text: home-references --> mit ## beginnen.
# Die folgenden Plätze beginnen mit ### und verwenden relative Markdown-Links.
# Aufgaben im Systemstart über home-page, home-flow und home-components pflegen.
# Für Linkgruppen home-foundations und home-collaboration, für ein Beispiel home-example nutzen.
# Unterkapitel gehören unter layout. Links in guide-links und Ziele der Vorschauen prüfen.
# Zum Vergleichen: guide-sketch-single, guide-sketch-main-sidebar, guide-sketch-grid, guide-sketch-sections.
# Komponenten: categories mit key, title und hint anlegen. Auf den Seiten catalogue.category,
# description, keywords und shape pflegen. Die Navigation sortiert Komponentennamen alphabetisch.
# Patterns: searchMetadata.catalogue.categories und items im Kapitel pflegen.
# Auf jeder Übersicht optional: <!-- text: next-steps --> und <!-- text: related-links -->.
# Pro Zeile nur einen kurzen Link wie - [Layout wählen](../layout/index.md) eintragen.
# Quellen gehören in catalog-sources. Keine zweite Liste im Markdown anlegen.
# Nur eigene Inhalte eintragen. Icons, Vorschauen, Katalogsuche und Rückwege im Browser prüfen.
categories: []
aliases: {}
`

export const layoutSections = [
  [
    'page-types',
    'Seitenaufgaben',
    'Was möchte die Person auf der Seite erreichen?',
    `Im Hilfebereich will jemand wissen, wie sich eine Buchung ändern lässt. Soll die Seite eine Frage beantworten oder direkt die Umbuchung ermöglichen?

<!-- text: guide-links -->

## Wo geht es weiter?

- [Eine Antwort erklären · Seitenanordnungen](../page-layouts/index.md)
- [Zwei Antworten vergleichen · Beispiel](../examples/index.md)`,
  ],
  [
    'page-layouts',
    'Seitenanordnungen',
    'Welche Bereiche müssen gleichzeitig sichtbar sein?',
    `Vergleiche vier Entwürfe für einen Hilfebereich. Prüfe bei schmaler Ansicht, was zuerst sichtbar sein muss.

<!-- text: guide-sketch-single -->

## Eine Antwort lesen

In einer Spalte folgt auf die Frage direkt die Erklärung.

<!-- text: guide-sketch-main-sidebar -->

## Die Frage wechseln

Neben der Antwort stehen weitere Fragen. Auf dem Handy könnte die Liste unter die Antwort rücken.

<!-- text: guide-sketch-grid -->

## Ein Thema wählen

Gleich grosse Flächen helfen dabei, mehrere Themen zu überblicken.

<!-- text: guide-sketch-sections -->

## Antworten vergleichen

Unter jeder Frage lässt sich die Antwort öffnen. [Vergleich ausprobieren](../examples/index.md)`,
  ],
  [
    'content-layouts',
    'Inhalte anordnen',
    'Welche Angaben gehören zusammen?',
    `Stelle für eine Buchung die Frist und die Kosten der Änderung direkt unter die Frage. Prüfe, ob die Person beide Angaben vor dem Wechsel zur Umbuchung findet.

[Zum Beispiel](../examples/index.md)`,
  ],
  [
    'examples',
    'Beispiele',
    'Welche Entscheidung zeigt das Beispiel?',
    `Im Hilfebereich möchte jemand die Fristen für Umbuchung und Stornierung vergleichen.

## Können beide Antworten offen bleiben?

Öffne im Entwurf die erste Frage und danach die zweite. Prüfe, ob du beide Fristen vergleichen kannst. Wiederhole den Versuch mit der Tastatur und auf einem schmalen Bildschirm.

## Was gilt bei euch?

Halte fest, wo der Vergleich gelingt oder scheitert. Ersetze das Beispiel mit einer Aufgabe aus eurem Produkt.

[Anordnungen vergleichen](../page-layouts/index.md)`,
  ],
]

export const chapterIntros = {
  layout: 'Welche Aufgabe hat die Seite und wie ordnest du die Inhalte dafür an?',
  pattern: 'Wie gelangt die Person ans Ziel und wie geht es nach einem Fehler weiter?',
  guide: 'Wie prüft das Team eine Entscheidung und hält sie für andere fest?',
  component: 'Welcher Baustein hilft bei der Aufgabe und wie lässt er sich bedienen?',
}

export const starterQuestions = {
  foundation: 'Woran ist erkennbar, welche Frage gerade den Tastaturfokus hat?',
  layout: 'Wo stehen die Fristen, wenn für zwei Antworten nebeneinander kein Platz ist?',
  pattern: 'Kann die Person zwei Antworten vergleichen und danach an derselben Stelle weiterlesen?',
  guide: 'Mit welchem Beispiel prüft das Team, ob die Antwort ohne fremde Hilfe zu finden ist?',
  component:
    'Woran ist erkennbar, ob eine Antwort geöffnet ist? Wie lässt sie sich mit Tastatur und Touch schliessen?',
}

export function chapterPresentation(id, role, profile) {
  const template = overviewTemplates[role]
  if (role === 'foundation') return { ...template, order: 'navigation' }
  if (role !== 'layout' || profile !== 'starter') return template
  return {
    ...template,
    sketches: {
      [id + '-layout-page-types']: 'task',
      [id + '-layout-page-layouts']: 'reflow',
      [id + '-layout-content-layouts']: 'field',
      [id + '-layout-examples']: 'appointment',
      [id + '-layout-start']: 'frame',
    },
  }
}

export function chapterBody(role, profile) {
  if (role === 'foundation')
    return '<!-- section: purpose -->\n\n## Zweck und Einstieg\n\nDie Vorschauen zeigen, worauf du beim Gestalten und Prüfen achten kannst.'
  if (role === 'component' || role === 'pattern') {
    if (profile === 'empty') return ''
    return role === 'component'
      ? '<!-- text: next-steps -->\n\n- [Ablauf prüfen](../pattern/start.md)'
      : '<!-- text: next-steps -->\n\n- [Baustein wählen](../component/index.md)'
  }
  if (profile === 'empty' || role !== 'layout') return chapterIntros[role]
  return [
    '<!-- text: guide-links -->\n',
    '- [Erste Schritte · Wie lassen sich zwei Antworten auf einem schmalen Bildschirm vergleichen?](start.md)',
    ...layoutSections.map(([key, title, question]) => `- [${title} · ${question}](${key}/index.md)`),
  ].join('\n')
}
