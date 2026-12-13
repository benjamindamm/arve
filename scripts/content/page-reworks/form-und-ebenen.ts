import type { Page } from '../../../src/payload-types'

type Block = NonNullable<Page['content']>[number]
const sectionKey = 'roles' as const
const exampleBase = 'http://127.0.0.1:3031/shadcn-form-und-ebenen/1.0.2/'
const node = (text: string) => ({type:'text', version:1, text, mode:'normal', detail:0, format:0, style:''})
const lexical = {version:1, direction:null, format:'' as const, indent:0}

function text(blockId: string, blockName: string, title: string, ...paragraphs: string[]): Block {
  return {blockType:'text', blockId, blockName, sectionKey, body:{root:{...lexical, type:'root', children:[
    {...lexical, type:'heading', tag:'h3', children:[node(title)]},
    ...paragraphs.map(value => ({...lexical, type:'paragraph', children:[node(value)]})),
  ]}}}
}

function example(blockId: string, entry: string, title: string, height: number, alternativeText: string): Block {
  return {blockType:'externalEmbed', blockId, sectionKey, url:exampleBase+entry+'.html', title, height, alternativeText}
}

export const release = {
  expectedUpdatedAt: "2026-12-11T19:05:43.827Z",
  summary: "Formen für Aktionen wählen, Inhalte sinnvoll abgrenzen und nach Überlagerungen sicher zur Aufgabe zurückkehren.",
  editorialNote: "Nach Fachskill und unabhängigem UX-Review überarbeitet. Geprüft wurden entscheidungsorientierte Gliederung, sichtbare Vergleiche und Fokus-Rückgabe als beschriebenes Zielverhalten.",
  authoringSkillMode: 'override',
  authoringSkill: 'arve-shape-layers-handbook',
  template: {foundation: {
    purpose: "Dieses Kapitel hilft dir bei drei Entscheidungen auf shadcn-Weboberflächen. Welche Form passt zu meiner Aktion? Wie grenze ich einen Inhalt ab? Welche Überlagerung hält den Bezug zur laufenden Aufgabe?",
    roles: "Wähle die Form nach der Komponente. Beginne bei der Flächenwahl mit Überschrift und Abstand. Überlagere Inhalt erst, wenn die Aufgabe eine eigene Ebene braucht.",
    source: "Die Radien für Button, Input, Card, Dialog und Sheet stammen aus package/library/tokens.css der lokalen shadcn-Referenz, Revision 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90. Geometrie und Verhalten beziehen sich auf die dort dokumentierten Komponenten. Flächenvergleiche und der Exportablauf sind Handbuchbeispiele. Konturen, Füllungen und Schatten der Vergleichsprobe sind illustrative Werte.",
    accessibility: "Halte Fokus, Auswahl und Fehler als unterschiedliche Zustände sichtbar. Ergänze Fehler durch eine zugeordnete Meldung. Prüfe Überlagerungen im Produkt mit Tastatur, bei langen Beschriftungen und schmalem Fenster. Prüfe Fokus beim Öffnen, Behandlung von Escape, die Bedienbarkeit des Hintergrunds und das Rückgabeziel. Die Abbildungen zeigen die räumliche Anordnung. Das Verhalten ist an der konkreten Umsetzung zu prüfen.",
  }},
  externalLinks: [
    {"type": "documentation", "label": "shadcn/ui · Card", "url": "https://ui.shadcn.com/docs/components/base/card"},
    {"type": "documentation", "label": "Base UI · Dialog und Fokus", "url": "https://base-ui.com/react/components/dialog"},
    {"type": "documentation", "label": "Base UI · Popover", "url": "https://base-ui.com/react/components/popover"},
    {"type": "documentation", "label": "Base UI · Select", "url": "https://base-ui.com/react/components/select"},
  ],
  content: [
    text("615c80cc-19e3-4d8c-baf6-d1c7d90f4744", "aktionen-und-ecken", "Aktionen und Ecken",
      "Verwende für einzelne Aktionen die Form der gewählten Button-Grösse. Der lokale Export belegt 6 px für den kleinen Button und 10 px für die Standardform. In der Probe bleibt die Höhe gleich, damit die Rundung direkt vergleichbar ist.",
      "Für zwei zusammengehörige Ansichten wie «Liste» und «Raster» kann eine verbundene Gruppe den Zusammenhang zeigen. Richte die äusseren Kanten nach der Gruppe aus und zeige die Auswahl über Füllung und Zustand. Getrennte Aktionen behalten eigene Grenzen.",
    ),
    example("a31764c8-5fcf-47fc-8baf-e80717f2b2c9", "formen", "Buttonformen und verbundene Optionen", 370, "Dieselbe Schaltfläche «Speichern» mit 6 und 10 px Rundung. In der verbundenen Gruppe ist «Liste» als aktive Ansicht gefüllt."),
    text("f396fd2b-3ac5-4ca5-b8e0-b089370691d6", "inhalte-abgrenzen", "Inhalte mit Abstand oder einer Card gruppieren",
      "Beginne mit Überschrift und Abstand, wenn Kontaktangaben bereits in einen Abschnitt eingebettet sind. Eine Card eignet sich für eine eigenständige Gruppe neben anderen Bereichen. Behalte in der Card die 10-px-Form des Inputs bei. Der Innenabstand schafft Platz zwischen Feldkante und 14-px-Card.",
    ),
    example("6644516e-0ca3-4ed6-a9c2-0f14855868d7", "flaechen", "Dieselben Kontaktangaben offen und in einer Card", 380, "Eine offene Gruppe und eine Card zeigen dieselbe Überschrift und dasselbe E-Mail-Feld. Der Abstand in der Card trennt Feld- und Kartenkante."),
    text("6183a755-e429-47e0-bd49-81ed95c29e08", "kontur-und-schatten", "Kontur und Schatten bewusst einsetzen",
      "Nutze eine Kontur, wenn die Grenze bei ähnlichen Flächen erkennbar sein muss. Ein Schatten unterstützt den Eindruck einer darüberliegenden Fläche. Kombiniere beide, wenn die Trennung auch bei schwachem Schatten klar bleiben soll. Prüfe die Grenze auf dem tatsächlichen Untergrund in Hell und Dunkel.",
    ),
    example("7b7d28fc-aecc-4b5d-93a9-9872dd86e764", "grenzen", "Kontur, Schatten und Kombination in Hell und Dunkel", 310, "Auf hellem und dunklem Untergrund steht jeweils dieselbe Fläche mit Kontur, mit Schatten und mit beiden Signalen nebeneinander."),
    text("4d3cb70b-f3d9-4614-beff-65c4be9d9da1", "ueberlagerungen-waehlen", "Die passende Überlagerung wählen",
      "Halte notwendige Informationen sichtbar auf der Seite, wenn die Aufgabe sie dort braucht. Verwende Popover für kurze Zusatzinformationen oder Bedienelemente am Auslöser, Dropdown-Menü für Aktionen und Select für einen Feldwert. Eine längere Nebenaufgabe wie Projektfilter passt in ein Sheet, eine anstehende Entscheidung wie «Projekt archivieren?» in einen Dialog.",
      "Wähle bei Sheet und Dialog bewusst, ob der Hintergrund während der Aufgabe bedienbar bleiben soll. Die Probe zeigt beide als modale Flächen. Im Produkt übernimmt bei einer modalen Überlagerung nur die aktive Ebene Eingaben.",
    ),
    example("c89915a7-6192-4b81-972f-dcb355e174ce", "ueberlagerungen", "Illustration: Popover, modales Sheet und Dialog", 565, "Ein Popover steht am Auslöser. Das modale Projektfilter-Sheet und der Archivdialog liegen jeweils vor einer abgedunkelten Seite."),
    text("a9248109-6832-457e-800d-ada326959e30", "ueberlagerungen-verlassen", "Überlagerungen in umgekehrter Reihenfolge verlassen",
      "Im Exportbeispiel ersetzt der Dialog das Menü. Lege den Startfokus auf die Formatauswahl. Ist deren Liste offen, schliesst Escape zuerst die Liste und der Fokus kehrt zur Formatauswahl zurück. Ein weiteres Escape schliesst den Dialog und fokussiert «Aktionen».",
      "Wenn der Auslöser nach der Aufgabe wegfällt, führe den Fokus zum nächsten Eintrag in der Projektliste. Ist die Liste leer, verwende ihre Überschrift als Rückkehrpunkt. Prüfe diese Schliessfolge in der Anwendung.",
    ),
    example("5a90d077-90f6-4e03-a940-d7e636b7e7e1", "reihenfolge", "Illustration: Menü, Exportdialog und Formatauswahl", 565, "Zuerst ist das Menü «Aktionen» geöffnet. Danach erscheint der Exportdialog ohne Menü. Im letzten Bild liegt die Formatauswahl als oberste Ebene im Dialog."),
  ],
} satisfies Partial<Page> & {expectedUpdatedAt:string}

// The live review uses URL embeds. Reference installs and static exports resolve the same examples from a versioned package.
export const seedExamples = release.content.map((block): Block => {
  if (block.blockType !== 'externalEmbed') return block
  const entryId = new URL(block.url).pathname.split('/').at(-1)!.replace(/\.html$/, '')
  return {blockType:'extensionExample', blockId:block.blockId, sectionKey:block.sectionKey,
    packageId:'dev.arve.shadcn-shape-layers', packageVersion:'1.0.2', entryId, propsSchemaVersion:1,
    alternativeTitle:block.title, alternativeText:block.alternativeText,
  }
})
