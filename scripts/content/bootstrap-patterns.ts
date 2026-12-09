import {md, text, type ContentPage} from './page-content'

export const bootstrapPatterns: ContentPage[] = [
  {
    slug: 'bootstrap-formulare-validierung',
    title: 'Formulare und Validierung',
    pageType: 'pattern',
    summary: 'Felder, Gruppen, Fehler und der Weg zum Abschluss.',
    synonyms: ['Formular', 'Validierung', 'Fehler', 'Absenden', 'Pflichtfeld'],
    blocks: [
      text('task', md(
        '## Aufgabe',
        '',
        'Eine Person erfasst Daten, erkennt Pflichtangaben und korrigiert Fehler ohne Verlust bereits eingegebener Werte. Das Formular nennt vor dem Absenden, was passiert.',
      )),
      text('flow', md(
        '## Ablauf',
        '',
        '1. Zweck und Umfang nennen.',
        '2. Felder in sinnvolle Gruppen ordnen, jede Gruppe mit Überschrift.',
        '3. Pflichtfelder und Formatregeln vor dem Feld erklären.',
        '4. Beim Absenden prüfen und Fehler am Feld anzeigen.',
        '5. Bei Erfolg den nächsten Schritt bestätigen.',
      )),
      text('states', md(
        '## Zustände',
        '',
        'Fehler erscheinen nach dem Absenden oder beim Verlassen des Feldes. Die Meldung nennt Feld, Problem und Korrektur. Eine Zusammenfassung am Formularkopf verlinkt die betroffenen Felder, wenn mehrere Fehler gleichzeitig bestehen.',
        '',
        'Während des Sendens ist die primäre Schaltfläche gesperrt und zeigt den laufenden Zustand. Netzwerkfehler behalten die Eingaben.',
      )),
      text('accessibility', md(
        '## Barrierefreiheit',
        '',
        'Sichtbare Labels, `aria-describedby` für Hilfe und Fehler, `aria-invalid` für fehlerhafte Felder. Die Fehlerzusammenfassung erhält den Fokus, wenn sie erscheint. Enter im letzten Feld löst nicht ungewollt eine destruktive Aktion aus.',
      )),
    ],
  },
  {
    slug: 'bootstrap-suchen-filtern',
    title: 'Suchen und Filtern',
    pageType: 'pattern',
    summary: 'Suchfeld, Filter und verständliche Ergebnisse ohne Treffer.',
    synonyms: ['Suche', 'Filter', 'Ergebnisse', 'Suchen'],
    blocks: [
      text('task', md(
        '## Aufgabe',
        '',
        'Eine Person findet einen Eintrag in einer grösseren Menge und erkennt, welche Filter aktiv sind. Suche und Filter wirken zusammen, ohne die Übersicht zu verlieren.',
      )),
      text('flow', md(
        '## Ablauf',
        '',
        '1. Suchfeld mit sichtbarem Label und klarer Reichweite (Titel, Inhalt, Nummer).',
        '2. Bei Bedarf sekundäre Filter, standardmässig eingeklappt.',
        '3. Ergebnisse zeigen Anzahl und aktive Filter.',
        '4. Kein Treffer: Suchbegriff nennen und Filter zurücksetzen anbieten.',
      )),
      text('states', md(
        '## Zustände',
        '',
        'Die Suche startet nach kurzer Eingabepause oder explizit; sie springt nicht bei jedem Zeichen. Ladezustand und Ergebnisanzahl sind sichtbar. Ein entfernter Filter aktualisiert die Ergebnisse ohne Seitenwechsel.',
      )),
      text('accessibility', md(
        '## Barrierefreiheit',
        '',
        'Das Suchfeld ist typisiert (`search`) und beschriftet. Ergebnisänderungen werden höflich angekündigt, ohne den Fokus zu verschieben. Filter sind per Tastatur erreichbar, aktive Filter haben einen entfernbaren Namen.',
      )),
    ],
  },
  {
    slug: 'bootstrap-feedback',
    title: 'Feedback und Rückmeldung',
    pageType: 'pattern',
    summary: 'Erfolg, Fehler und laufende Aktionen an der richtigen Stelle.',
    synonyms: ['Feedback', 'Rückmeldung', 'Erfolg', 'Fehler', 'Status'],
    blocks: [
      text('task', md(
        '## Aufgabe',
        '',
        'Nach einer Aktion weiss die Person, was geschehen ist, ob es geklappt hat und was als Nächstes zu tun ist. Die Rückmeldung erscheint nahe der auslösenden Stelle.',
      )),
      text('flow', md(
        '## Ablauf',
        '',
        '1. Aktion startet, Schaltfläche zeigt den laufenden Zustand.',
        '2. Ergebnis erscheint: Erfolg, Teilerfolg oder Fehler.',
        '3. Bei Erfolg kurze Bestätigung; bei Fehler konkrete Korrektur.',
        '4. Wichtige Ergebnisse bleiben sichtbar, auch wenn ein Toast verschwindet.',
      )),
      text('states', md(
        '## Zustände',
        '',
        'Erfolg: `alert-success` oder Toast plus aktualisierte Ansicht. Warnung: `alert-warning` mit Handlungsoption. Fehler: `alert-danger` oder Feldmeldung, nicht automatisch ausgeblendet. Laufend: gesperrte Aktion mit Text.',
      )),
      text('accessibility', md(
        '## Barrierefreiheit',
        '',
        'Bestätigungen mit `role="status"`, Fehler mit `role="alert"`. Farbe wird durch Symbol und Text ergänzt. Der Fokus bleibt am Ort der Aktion, ausser ein Fehler verlangt die Korrektur.',
      )),
    ],
  },
  {
    slug: 'bootstrap-navigation',
    title: 'Navigation',
    pageType: 'pattern',
    summary: 'Haupt- und Nebenwege, aktueller Ort und Rückkehr.',
    synonyms: ['Navigation', 'Menü', 'Brotkrümel', 'Aktueller Ort'],
    blocks: [
      text('task', md(
        '## Aufgabe',
        '',
        'Eine Person erkennt, wo sie sich befindet, welche Bereiche es gibt und wie sie zurückkommt. Die Navigation bleibt auf allen Seiten gleich.',
      )),
      text('flow', md(
        '## Ablauf',
        '',
        '1. Hauptnavigation mit höchstens einer Ebene gleichzeitig sichtbar.',
        '2. Aktueller Bereich markiert und mit `aria-current` ausgezeichnet.',
        '3. Breadcrumb für tiefe Hierarchien.',
        '4. Auf kleinen Bildschirmen klappbare Navigation mit erhaltenem Zustand.',
      )),
      text('states', md(
        '## Zustände',
        '',
        'Aktiver Link, Fokus, geöffnetes Menü und deaktivierter Bereich sind unterscheidbar. Ein geöffnetes Menü verdeckt keine Inhalte dauerhaft. Nach dem Wechsel ist der neue Ort sofort erkennbar.',
      )),
      text('accessibility', md(
        '## Barrierefreiheit',
        '',
        'Landmarks (`nav`) mit Namen, konsistente Reihenfolge, Tastaturbedienung. Der Toggler beschreibt seinen Zustand. Escape schliesst temporäre Menüs, wenn sie den Inhalt überlagern.',
      )),
    ],
  },
  {
    slug: 'bootstrap-container-und-grid',
    title: 'Container und Grid',
    pageType: 'layout',
    summary: 'Breiten, Breakpoints und das 12-Spalten-Raster.',
    synonyms: ['Grid', 'Raster', 'Container', 'Breakpoints', 'Spalten'],
    blocks: [
      text('purpose', md(
        '## Einsatz',
        '',
        'Das Grid ordnet Inhalte in einem 12-Spalten-Raster. Container begrenzen die Breite und geben seitlichen Abstand. Nicht jede Anordnung braucht ein Grid; Flexbox und freier Raum sind oft ausreichend.',
      )),
      text('grid', md(
        '## Raster und Container',
        '',
        '- Breakpoints: `sm` ab 576, `md` ab 768, `lg` ab 992, `xl` ab 1200, `xxl` ab 1400 px.',
        '- Containerbreiten: 540, 720, 960, 1140 und 1320 px; darunter volle Breite mit 0.75 rem Innenabstand.',
        '- Das Grid hat 12 Spalten und 1.5 rem Gutter. `row` und `col-*` sind die Grundbausteine.',
        '- `g-0` bis `g-5` ändern den Gutter; `gx-*` und `gy-*` nur eine Richtung.',
      )),
      text('responsive', md(
        '## Umbruch',
        '',
        'Spalten werden mobile-first definiert: `col-12 col-md-6 col-lg-4` ergibt eine Spalte auf kleinen, zwei auf mittleren und drei auf grossen Bildschirmen. Der Inhalt bestimmt den Umbruch, nicht nur die Spaltenzahl.',
        '',
        'Sehr breite Zeilen brauchen eine Lesbarkeitsgrenze. Ein Container mit `container` oder eine eigene maximale Breite verhindert zu lange Zeilen.',
      )),
      text('accessibility', md(
        '## Lesereihenfolge',
        '',
        'Die DOM-Reihenfolge bleibt die Lesereihenfolge. Visuelle Umsortierung über `order` darf die logische Reihenfolge nicht verändern. Abstände und Spalten müssen bei 200 % Zoom und schmaler Ansicht erhalten bleiben.',
      )),
    ],
  },
  {
    slug: 'bootstrap-seitenlayout',
    title: 'Seitenlayout',
    pageType: 'layout',
    summary: 'Kopfbereich, Hauptinhalt und sekundäre Bereiche einer Seite.',
    synonyms: ['Seitenlayout', 'Layout', 'Header', 'Inhalt', 'Seitenaufbau'],
    blocks: [
      text('purpose', md(
        '## Einsatz',
        '',
        'Das Seitenlayout legt fest, wo Navigation, Hauptinhalt und ergänzende Bereiche liegen. Es gilt für alle Seiten eines Typs und bleibt beim Wechsel stabil.',
      )),
      text('regions', md(
        '## Bereiche',
        '',
        '- Kopfbereich mit Marke und Hauptnavigation, auf jeder Seite gleich.',
        '- Hauptinhalt mit einer `h1` und der primären Aufgabe.',
        '- Optionaler sekundärer Bereich für Filter, Metadaten oder Verlauf.',
        '- Fussbereich für rechtliche Hinweise und seltene Links.',
      )),
      text('responsive', md(
        '## Umbruch',
        '',
        'Der sekundäre Bereich wandert unter den Hauptinhalt, bevor er den Hauptinhalt verdrängt. Die Navigation wird unterhalb von `lg` klappbar. Der Hauptinhalt bleibt zuerst lesbar; nichts Wichtiges steht ausschliesslich in der Seitenleiste.',
      )),
      text('accessibility', md(
        '## Struktur',
        '',
        '`header`, `main`, `nav` und `footer` strukturieren die Seite. Es gibt genau ein `main`. Skip-Links führen direkt zum Inhalt. Die Fokusreihenfolge folgt der sichtbaren Reihenfolge.',
      )),
    ],
  },
  {
    slug: 'bootstrap-dashboard',
    title: 'Dashboard',
    pageType: 'layout',
    summary: 'Verdichtete Übersicht mit Kennzahlen, Filtern und Detailweg.',
    synonyms: ['Dashboard', 'Übersicht', 'Kennzahlen', 'Analyse'],
    blocks: [
      text('purpose', md(
        '## Einsatz',
        '',
        'Ein Dashboard beantwortet eine wiederkehrende Frage mit wenigen Kennzahlen und dem Weg zu Details. Es ist keine Sammlung aller möglichen Diagramme.',
      )),
      text('regions', md(
        '## Bereiche',
        '',
        '- Zeitraum und Filter zuerst, damit alle Werte denselben Bezug haben.',
        '- Drei bis fünf Kernkennzahlen mit Einheit, Zeitraum und Veränderung.',
        '- Ein Hauptdiagramm oder eine Tabelle für den Verlauf.',
        '- Detailweg pro Kennzahl, nicht nur eine Zahl ohne Kontext.',
      )),
      text('responsive', md(
        '## Umbruch',
        '',
        'Kennzahlen stehen auf grossen Bildschirmen nebeneinander, auf kleinen untereinander. Diagramme behalten eine lesbare Mindesthöhe. Tabellen scrollen innerhalb ihres Bereichs oder wechseln in eine reduzierte Darstellung.',
      )),
      text('accessibility', md(
        '## Zugänglichkeit',
        '',
        'Kennzahlen haben Text und Einheit, nicht nur Farbe. Diagramme erhalten eine Textzusammenfassung oder Tabelle. Filter sind beschriftet, Änderungen werden angekündigt. Aktualisierungen verschieben den Fokus nicht.',
      )),
    ],
  },
  {
    slug: 'bootstrap-formular-layout',
    title: 'Formular-Layout',
    pageType: 'layout',
    summary: 'Ein- und zweispaltige Formulare mit Gruppen und klarer Aktionsleiste.',
    synonyms: ['Formularlayout', 'Formular', 'Felder', 'Aktionen'],
    blocks: [
      text('purpose', md(
        '## Einsatz',
        '',
        'Das Formular-Layout ordnet Felder, Hilfe und Aktionen so, dass die Ausfüllreihenfolge klar ist. Einspaltig ist der Regelfall; zwei Spalten nur für kurze, zusammengehörige Felder.',
      )),
      text('grid', md(
        '## Aufbau',
        '',
        'Felder stehen in Gruppen mit Überschrift. Zugehörige Felder teilen eine Zeile (`row g-3`), etwa Postleitzahl und Ort. Lange Texte und Auswahlen bleiben einspaltig. Die Aktionsleiste steht am Ende der Gruppe, nicht schwebend über dem Inhalt.',
      )),
      text('responsive', md(
        '## Umbruch',
        '',
        'Unter `md` werden alle Felder einspaltig. Die Aktionsleiste bleibt erreichbar und wird nicht von der Tastatur abgeschnitten. Hilfetexte umbrechen, statt abgeschnitten zu werden.',
      )),
      text('accessibility', md(
        '## Struktur',
        '',
        'Die Reihenfolge im DOM entspricht der visuellen Reihenfolge. Gruppen sind über `fieldset`/`legend` oder Überschriften verbunden. Die primäre Aktion ist per Tastatur erreichbar und nennt ihr Ergebnis.',
      )),
    ],
  },
]

export const bootstrapOverview: ContentPage = {
  slug: 'bootstrap-uebersicht',
  title: 'Bootstrap',
  pageType: 'overview',
  summary: 'Zweites Referenzsystem: Bootstrap 5.3.9 ohne UI Contracts, mit gebündelten Beispielen.',
  synonyms: ['Bootstrap', 'Übersicht', 'Zweites System', 'Referenz'],
  blocks: [
    text('intro', md(
      '## Bootstrap als zweites System',
      '',
      'Dieses Handbuch dokumentiert **Bootstrap 5.3.9** parallel zu shadcn. Es zeigt, dass Arve mehrere Design-Systeme mit eigenen Inhalten, Beispielen und Löschwegen führen kann.',
      '',
      'Bewusst **ohne UI Contracts**: Es gibt keine Contract-Dateien und keine Revisionsbindung. Die Seiten beschreiben Bedeutung und Verhalten direkt.',
    )),
    text('start', md(
      '## Einstieg',
      '',
      '- [Grundlagen](/systems/bootstrap/grundlagen) – Herkunft, Version und Geltungsbereich.',
      '- [Farben](/systems/bootstrap/farben), [Typografie](/systems/bootstrap/typografie) und [Abstände](/systems/bootstrap/abstaende).',
      '- [Komponenten](/systems/bootstrap/komponenten) – 14 dokumentierte Bausteine mit Beispielen.',
      '- [Formulare und Validierung](/systems/bootstrap/formulare-validierung) als durchgehendes Pattern.',
    )),
    text('examples', md(
      '## Beispiele',
      '',
      'Die Beispiele laufen aus dem Paket `dev.arve.bootstrap-examples@1.0.0` und werden offline ausgeliefert. Jede Komponentenseite bindet genau einen Eintrag; ohne erreichbare Beispielorigin bleibt die Textalternative sichtbar.',
    )),
    text('boundaries', md(
      '## Grenzen',
      '',
      'Die Dokumentation ist eine Referenz, keine Freigabe für jeden Einsatz. Eigene Themes, fremde Komponenten und projektspezifische Regeln brauchen eine eigene Prüfung. Bootstrap-Icons sind ein separates Paket.',
    )),
  ],
}

export const bootstrapHubs: ContentPage[] = [
  {
    slug: 'bootstrap-komponenten',
    title: 'Komponenten',
    pageType: 'overview',
    summary: '14 dokumentierte Bootstrap-Komponenten mit gebündelten Beispielen.',
    synonyms: ['Komponenten', 'Bausteine', 'Bootstrap-Komponenten'],
    blocks: [
      text('intro', md(
        '## Komponenten',
        '',
        'Jede Seite beschreibt Einsatz, Aufbau, Zustände und Barrierefreiheit. Das Beispiel stammt aus dem Paket `dev.arve.bootstrap-examples@1.0.0`; es ist keine allgemeine Freigabe für jeden Kontext.',
      )),
      text('list', md(
        '## Übersicht',
        '',
        '- [Button](/systems/bootstrap/components/button)',
        '- [Form Control](/systems/bootstrap/components/form-control)',
        '- [Select](/systems/bootstrap/components/select)',
        '- [Checks und Radios](/systems/bootstrap/components/checks-radios)',
        '- [Card](/systems/bootstrap/components/card)',
        '- [Alert](/systems/bootstrap/components/alert)',
        '- [Badge](/systems/bootstrap/components/badge)',
        '- [Navbar](/systems/bootstrap/components/navbar)',
        '- [Modal](/systems/bootstrap/components/modal)',
        '- [Table](/systems/bootstrap/components/table)',
        '- [Accordion](/systems/bootstrap/components/accordion)',
        '- [Toast](/systems/bootstrap/components/toast)',
        '- [Pagination](/systems/bootstrap/components/pagination)',
        '- [Breadcrumb](/systems/bootstrap/components/breadcrumb)',
      )),
    ],
  },
  {
    slug: 'bootstrap-patterns',
    title: 'UX-Patterns',
    pageType: 'overview',
    summary: 'Wiederkehrende Aufgaben mit Bootstrap-Komponenten.',
    synonyms: ['Patterns', 'Muster', 'UX', 'Aufgaben'],
    blocks: [
      text('intro', md(
        '## UX-Patterns',
        '',
        'Patterns verbinden mehrere Komponenten zu einer Aufgabe. Sie beschreiben den Ablauf, typische Zustände und die Prüfpunkte, nicht eine fertige Implementierung.',
      )),
      text('list', md(
        '## Übersicht',
        '',
        '- [Formulare und Validierung](/systems/bootstrap/formulare-validierung)',
        '- [Suchen und Filtern](/systems/bootstrap/suchen-filtern)',
        '- [Feedback und Rückmeldung](/systems/bootstrap/feedback)',
        '- [Navigation](/systems/bootstrap/navigation)',
      )),
    ],
  },
  {
    slug: 'bootstrap-layouts',
    title: 'Seitenlayouts',
    pageType: 'overview',
    summary: 'Raster, Seitenrahmen und typische Anordnungen.',
    synonyms: ['Layouts', 'Seitenlayouts', 'Raster', 'Anordnung'],
    blocks: [
      text('intro', md(
        '## Seitenlayouts',
        '',
        'Layoutseiten beschreiben Bereiche, Breiten und Umbruch. Sie sind keine fertigen Screens und keine Vorgabe für jede Anwendung.',
      )),
      text('list', md(
        '## Übersicht',
        '',
        '- [Container und Grid](/systems/bootstrap/container-und-grid)',
        '- [Seitenlayout](/systems/bootstrap/seitenlayout)',
        '- [Dashboard](/systems/bootstrap/dashboard)',
        '- [Formular-Layout](/systems/bootstrap/formular-layout)',
      )),
    ],
  },
]
