# Inventar nach Seiten

[Entwurf](proposal.md) · [Schablonen und Felder](design.md) · [69 Komponenten im Detail](components.md) · [Belege und Grenzen](history.md)

Jeder Seitentitel führt zum früheren Einzelbericht mit Pfad und Artefakten. Die früheren HTTP- und Entwurfsstände dort sind Momentaufnahmen. Die Zuordnung hier ist ein Vorschlag. Die letzte Spalte beschreibt die künftige Abnahme und gegebenenfalls den Anteil im Beispielcontainer. Kein Eintrag ist eine Freigabe.

**Leseschlüssel** · K Navigation und Katalog · F Farbvergleich · T Schriftprobe · S Masse und Abstände · L Fläche und Ebene · I Zeichen · Z Zustandsvergleich · M Bewegungsvergleich · A Ablauf · R Anordnung · D Diagramm · V Komponentenvergleich · – kein eigener visueller Block.

**Belege** · Pfade relativ zu `ead4c33:src/docs/` mit Endung `.tsx`. November verweist auf die damalige Seitenkennung in `61e708a`. Marker benennen die Daten im alten Snapshot, keine künftigen Auswahlregeln. Bindungen nach `301ef27` in Version 1.0.0. Eine belegte Quelle kann damals nur Links oder Text geliefert haben. Details zur Reichweite in der [Historie](history.md).


## Start

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [120 · shadcn](../restore-handbook-presentations/sitemap.html#uebersicht) | `system-home` | keine Inhaltsblöcke | K | Start nach Aufgaben und Kapiteln, kurze Wege zur Suche | Einstieg und Rückweg mit dem Systemmenü prüfen. Keine zusätzliche Demo. |

## Grundlagen

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [63 · Grundlagen](../restore-handbook-presentations/sitemap.html#grundlagen) | `foundations-overview`<br>gebunden an `arve.foundations-overview` | 8 × presentationCard, 8 × study, 9 × text · arve.foundations-overview | K | Vorschaukarten mit Kapitelziel und Motiv | Reihenfolge und verfügbare Ziele aus der Bindung, einschliesslich neuer Unterseiten. |
| [58 · Farbe](../restore-handbook-presentations/sitemap.html#farben) | `color-page`<br>gebunden an `arve.color-page` | 21 × text · arve.color-page | F | Farbstufen, Ausgangston, Vordergrund und zwei Hintergründe, Kontrastwerte | Paar wechseln und Messwert nachvollziehen. Feste Referenzpalette ablösen. |
| [114 · Themes und visuelle Zustände](../restore-handbook-presentations/sitemap.html#themes-und-zustaende) | `page-reworks/themes-und-zustaende` | 15 × text | F Z | Nutzungsansicht mit Rollen, Ebenen, Status, Feldgrenze und Fokus in Hell und Dunkel | Modus synchron umschalten. Echte Fokusinteraktion am Feld im Paket. |
| [119 · Typografie](../restore-handbook-presentations/sitemap.html#typografie) | `page-reworks/typografie` | 4 × text, 4 × extensionExample | T | Schnitte, Rollenhierarchie, Überschriftenskala, Laufweite, Umbruch und lange Inhalte | Aktuelle Zahlenprobe und Schriftwahl erhalten. Frühere Eingabe nur bei eigenem Prüfziel separat im Paket. Keine Komponentenbezüge in der Rollenprobe. |
| [4 · Abstände und Grössen](../restore-handbook-presentations/sitemap.html#abstaende) | `page-reworks/abstaende` | 16 × text | S | Stufenskala, Nähe gegen Gleichverteilung, Kanten, Innenraum 8/24/48 px, Dichte und lange Hilfe | Hilfslinien einblenden. Tatsächliche Zielaktionen im Paket, Masse im Schema. |
| [61 · Form und Ebenen](../restore-handbook-presentations/sitemap.html#form-und-ebenen) | `page-reworks/form-und-ebenen` | 5 × text, 5 × externalEmbed | L Z | Offen, begrenzt und schwebend, Radien, Kontur, Schatten, Ebenen und Textwachstum | Reihenfolge sichtbar markieren. Fokusbindung und Schliessen einer realen Überlagerung im Paket. |
| [65 · Icons](../restore-handbook-presentations/sitemap.html#icons) | `page-reworks/icons` | 12 × text, 1 × study | I S | Motivsuche, Kontur und Grössen, Zeichenbox gegen Ziel, kurze und lange Beschriftung | Nur freigegebene Originalassets. Namen und Aufgabe suchen, echte Symbolaktion im Paket. |
| [16 · Animation](../restore-handbook-presentations/sitemap.html#bewegung) | `page-reworks/bewegung` | 19 × text, 1 × study | Z M | Sechs Rollen, Ausgang und Ergebnis, parallele Zeitspuren, Verlauf, reduzierte Alternative | Kontaktdetails bleiben im Paket. Einzelstudie samt Standbildern separat entscheiden. Siehe Pilot. |
| [70 · Interaktion](../restore-handbook-presentations/sitemap.html#interaktion) | `page-reworks/interaktion` | 11 × text | Z S | Erkennbarkeit vor Hover, vier Zustände, Fokusweg, Abstände und Dichte | Echte Tabfolge, Filter und Namensdialog im Paket prüfen, Rückkehr zum Auslöser testen. |
| [66 · Icons, Bewegung und Ebenen](../restore-handbook-presentations/sitemap.html#icons-bewegung) | `page-reworks/icons-bewegung` | 1 × text | K | Wegweiser zu getrennten Themen | Nur Ziel und Anker erhalten. Keine doppelte Themenprobe. |

## Kataloge und Patterns

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [73 · Komponenten](../restore-handbook-presentations/sitemap.html#komponenten) | `page-reworks/komponenten`<br>gebunden an `arve.component-catalogue` | 13 × text · arve.component-catalogue | K | Suche, Kategorien, Miniaturen, Einstieg über Aufgaben und kuratierte Kombinationen | Katalogbindung erhalten. Bedienbare Originale auf den Detailseiten. |
| [90 · UX-Patterns](../restore-handbook-presentations/sitemap.html#patterns) | `page-reworks/patterns`<br>gebunden an `arve.pattern-catalog` | 4 × text, 28 × workflowStudy · arve.pattern-catalog | K A | Suche, Filter, Ablaufvorschau und Detailansicht | Katalog erhält Suchzustand nach Schliessen. Reale Arbeitsabläufe beim jeweiligen Pattern. |
| [109 · Suchen und Filtern](../restore-handbook-presentations/sitemap.html#suchen-filtern) | `page-reworks/suchen-filtern` | 11 × text, 1 × workflowStudy, 1 × messageComparison | A Z | Sofort oder nach Bestätigung filtern, Treffer, keine Treffer, leerer Bestand | Im Paket Projekte suchen, Status wählen, Detail öffnen, zurückkehren und zurücksetzen. |
| [62 · Formulare und Validierung](../restore-handbook-presentations/sitemap.html#formulare-validierung) | `page-reworks/formulare-validierung` | 39 × text, 1 × workflowStudy | A Z | Aufbau, Prüfung, Korrektur und unterscheidbare Ausgänge | Kontaktformular im Paket. Eingaben nach Ablehnung erhalten, Bestätigung und unbekannten Ausgang trennen. |
| [76 · Laden, leer und Fehler](../restore-handbook-presentations/sitemap.html#laden-leer-fehler) | `page-reworks/laden-leer-fehler` | 11 × text | Z A | Gleicher Kontext bei Laden, leerem Bestand, Nullwert, Fehler und ungewissem Ergebnis | Folgehandlung je Zustand lesbar. Wiederholung und verspätete Antwort im Paket. |
| [122 · Laden und Fortschritt](../restore-handbook-presentations/sitemap.html#laden-und-fortschritt) | Erst ab `54ac285` | 1 × extensionExample, 1 × text | Z M | Vorschlag ab späterem Bestand. Bestimmter und unbestimmter Fortschritt, Wartezeit und Rückmeldung | Laufende Ladebeispiele im Paket behalten. Keine historische Wiederherstellung für den 8. Dezember behaupten. |

## Layouts

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [77 · Layouts](../restore-handbook-presentations/sitemap.html#layout) | `layout-guide`<br>`guide-visual-flow` | 5 × text | A K | Entscheidungsfolge von Aufgabe über Anordnung zu Inhalt | Drei Entscheidungen in der richtigen Reihenfolge zum Ziel verfolgen. |
| [88 · Seitenaufgaben](../restore-handbook-presentations/sitemap.html#page-types) | `layout-guide`<br>November `page-types` | 3 × text | K R | Novembervergleich von Seitenaufgaben vor Linkleitfaden | Aufgabe und wichtigste Handlung je Miniatur erkennen. Bestehende Links behalten. |
| [86 · Seitenanordnungen](../restore-handbook-presentations/sitemap.html#page-layouts) | `layout-guide`<br>November `page-layouts` | 3 × text | K R | Novemberübersicht der Seitenanordnungen | Bei gleichem Inhalt Einspalter, Zusatzbereich und Raster unterscheiden. |
| [40 · Inhalte anordnen](../restore-handbook-presentations/sitemap.html#content-layouts) | `layout-guide`<br>November `content-layouts` | 3 × text | K R | Novemberübersicht der Inhaltsanordnungen | Eigenschaften, Abschnittsaktion und Feldgruppe in vergleichbarer Breite zeigen. |
| [12 · Beispiele](../restore-handbook-presentations/sitemap.html#beispiele) | `layout-guide` | 3 × text | K | Einstieg in drei eigenständige Anordnungsbeispiele | Keine eigene Sandbox. Direkte Links zu Liste, Detail und Karten. |
| [13 · Breite Aktivitätsliste](../restore-handbook-presentations/sitemap.html#beispiele-arbeitsflaeche) | `layout-guide`<br>`guide-visual-demo-arbeitsflaeche` | 6 × text | R | Breite Arbeitsfläche mit Aktivitätsliste | Breite, Zeilenumbruch und Reihenfolge im Schema. Nur echte Listenbedienung ins Paket. |
| [14 · Hauptinhalt mit Zusatzinfos](../restore-handbook-presentations/sitemap.html#beispiele-detail) | `layout-guide`<br>`guide-visual-demo-detail` | 6 × text | R | Projektübersicht mit ergänzenden Informationen | Auf schmaler Fläche Hauptinhalt vor Zusatzinformationen prüfen. |
| [15 · Einstieg über vier Karten](../restore-handbook-presentations/sitemap.html#beispiele-uebersicht) | `layout-guide`<br>`guide-visual-demo-uebersicht` | 6 × text | R | Vier gleichrangige Einstiegskarten | Ziel und Lesereihenfolge nach Umbruch prüfen. Navigieren über echte Links. |
| [93 · Projektpilot](../restore-handbook-presentations/sitemap.html#projektpilot) | `layout-pilot` | 38 × text | R A | Detail, Bearbeiten, Erstellen und Formular, Rückwege, breite und schmale Anordnung | Pilot als Paket mit vier Ansichten und Zustandswechseln. Schema erklärt nur die Anordnung und Wege. |
| [78 · Hauptinhalt mit Zusatzbereich](../restore-handbook-presentations/sitemap.html#main-sidebar) | `page-reworks/main-sidebar` | 12 × text | R | Haupt- und Nebenbereich mit steuerbarer Breite, Länge und optionaler Nebenfläche | Gleiche Daten nebeneinander und gestapelt, letzte Aktion bleibt erreichbar. |
| [100 · Seitenrahmen und Navigation](../restore-handbook-presentations/sitemap.html#seitenrahmen) | `layout-guide`<br>`guide-visual-frame`<br>November `seitenstruktur-und-navigation` | 6 × text | R | Rahmen, Navigation und Inhalt, Novemberwechsel zwischen Tabs, Sidebar und Karten | Navigation umordnen. Reale Menütastatur ins Paket. |
| [105 · Ein Inhaltsbereich](../restore-handbook-presentations/sitemap.html#single-content) | `layout-guide`<br>`guide-visual-single`<br>November `narrow-single-card`, `wide-single-card` | 6 × text | R | Schmale Lesespalte und breite Datenfläche aus zwei früheren Einzelkarten | Gleicher Inhalt bei zwei Maximalbreiten. Breitenwahl behalten. |
| [99 · Abschnitte untereinander](../restore-handbook-presentations/sitemap.html#sections) | `layout-guide`<br>`guide-visual-sections`<br>November `stacked-section-cards` | 6 × text | R L | Vertikale Abschnitte mit und ohne Kartenrahmen | Titel, Sprungziele, offene Gruppe und Folgeaktion prüfen. Echte Klappen im Paket. |
| [23 · Kartenraster](../restore-handbook-presentations/sitemap.html#card-grid) | `layout-guide`<br>`guide-visual-grid`<br>November `card-grid-3-columns`, `card-grid-4x4` | 6 × text | R | Drei Spalten und 4×4, gleichrangige und gewichtete Karten | Lange Titel, Restreihe, Spaltenwechsel und Lesereihenfolge kontrollieren. |
| [24 · Weiterleitung: Kartenraster](../restore-handbook-presentations/sitemap.html#card-grid-3-columns) | `legacy-documentation-redirect` | 1 × text | – | Umzug auf Kartenraster 23 | Alte Adresse samt Fragment testen. Kein zweites Raster. |
| [121 · Weiterleitung: Ein Inhaltsbereich](../restore-handbook-presentations/sitemap.html#wide-single-card) | `legacy-documentation-redirect` | 1 × text | – | Umzug auf Einzelbereich 105 | Breite Variante am Ziel auffindbar halten. Keine eigene Probe. |
| [87 · Weiterleitung: Erstellen und Bearbeiten](../restore-handbook-presentations/sitemap.html#page-type-create) | `legacy-documentation-redirect` | 1 × text | – | Umzug auf Erstellen und Bearbeiten 42 | Leeren Start am Ziel auffindbar halten. Keine eigene Probe. |
| [42 · Erstellen und Bearbeiten](../restore-handbook-presentations/sitemap.html#create-edit) | `layout-guide`<br>`guide-visual-form`<br>November `page-type-create`, `page-type-edit` | 7 × text | R Z | Leeres Erstellen gegen vorbelegtes Bearbeiten | Ungesicherte Änderungen, Abbruch und Rückkehr am echten Formular im Paket. |
| [53 · Detailansicht](../restore-handbook-presentations/sitemap.html#detail) | `layout-guide`<br>`guide-visual-detail`<br>November `detailseite` | 6 × text | R | Identität, Hauptinformation, Handlung und Ergänzungen | Lange Inhalte umbrechen, wichtigste Information und nächste Aktion erhalten. |
| [85 · Übersicht und Suche](../restore-handbook-presentations/sitemap.html#overview-search) | `layout-guide`<br>`guide-visual-list`<br>`guide-visual-worklist`<br>November `page-type-overview` | 7 × text | R | Übersicht mit Suche gegen Arbeitsvorrat | Umfang, Treffer und nächste Aufgabe zeigen. Echte Suche und Auswahl ins Paket. |
| [96 · Prüfen und Entscheiden](../restore-handbook-presentations/sitemap.html#review-decision) | `layout-guide`<br>`guide-visual-review` | 8 × text | R A | Prüfgegenstand, Entscheidung, Korrekturpfad | Wert und Entscheidung auch schmal zusammenhalten. Bestätigung im Paket. |
| [26 · Katalog und Serviceeinstieg](../restore-handbook-presentations/sitemap.html#catalog-service) | `layout-guide`<br>`guide-visual-catalog` | 6 × text | R K | Direkteinstieg gegen Auswahl mehrerer Ziele | Eindeutiges Ziel und nächste Ebene in der Kartenanordnung erkennen. |
| [43 · Dashboard und Auswertung](../restore-handbook-presentations/sitemap.html#dashboard-analytics) | `layout-guide`<br>`guide-visual-dashboard` | 6 × text | R D | Kennzahl, Vergleich und Untersuchung | Beim Umbruch Priorität erhalten. Drilldown im Paket. |
| [75 · Eigenschaften und Werte](../restore-handbook-presentations/sitemap.html#label-value) | `page-reworks/content-layout-label-value`<br>November `content-layout-label-value`<br>gebunden an `arve.content-layout-label-value` | 7 × text · arve.content-layout-label-value | R | Beschriftung und Wert als Paare | Lange und fehlende Werte mit eindeutiger Zuordnung. Eigene Beispieldaten für bestehende Bindung. |
| [98 · Abschnittskopf und Aktionen](../restore-handbook-presentations/sitemap.html#section-header) | `page-reworks/content-layout-card-header`<br>November `content-layout-card-header`<br>gebunden an `arve.content-layout-card-header` | 5 × text · arve.content-layout-card-header | R | Abschnittstitel, Begleittext und zugehörige Aktion | Mehrzeiliger Titel und Umbruch. Beschriftete Aktionsposition im Schema, ausführbare Aktion im Paket. |
| [60 · Formularfelder und Gruppen](../restore-handbook-presentations/sitemap.html#form-layout) | `layout-guide`<br>`guide-visual-form-groups`<br>November `content-layout-form-layout`<br>gebunden an `arve.content-layout-form-layout` | 6 × text · arve.content-layout-form-layout | R Z | Feldgruppen, Hilfen, Fehler und gemeinsame Aktion | Bindung und Leitfaden entdoppeln. Echte Validierung ins Paket. |

## Datenvisualisierung

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [46 · Datenvisualisierung](../restore-handbook-presentations/sitemap.html#datenvisualisierung) | `data-visualization-guide`<br>`dv-visual-overview` | 5 × text | D K | Eine Reihe gegen mehrere Kategorien | Aussage ablesen und zur passenden Vertiefung wechseln. |
| [50 · Charts einordnen](../restore-handbook-presentations/sitemap.html#datenvisualisierung-charts-einordnen) | `data-visualization-guide`<br>`dv-visual-flows`<br>`dv-visual-density` | 13 × text | D | Ein- und Auszahlungen, wenige gegen viele Punkte | Richtung, Zeit und Kategorie trennen. Dichte bei gleicher Farbe variieren. |
| [48 · Chart-Paletten](../restore-handbook-presentations/sitemap.html#datenvisualisierung-chart-paletten) | `data-visualization-guide`<br>`dv-palette-*` | 11 × text | D F | Einzelreihe, kategoriale, sequenzielle, divergierende, semantische Palette und Referenzlinie | Zuordnung jeweils am Diagramm und ohne Farbe prüfen. |
| [49 · Chart-Typen](../restore-handbook-presentations/sitemap.html#datenvisualisierung-chart-typen) | `data-visualization-guide`<br>kein eigener Visualmarker | 6 × text | D | Vorschlag. Linie, Punkte, Balken und Anteile mit passender gemeinsamer Datengrundlage | Form nach Frage wählen. Kein belegter eigener Typenvergleich in dieser Seite. |
| [47 · Beschriftung, Achsen und Legenden](../restore-handbook-presentations/sitemap.html#datenvisualisierung-beschriftung-achsen-legenden) | `data-visualization-guide`<br>kein eigener Visualmarker | 4 × text | D | Vorschlag. Direktbeschriftung gegen Legende, Achseneinheit und lange Kategorien | Auf kleiner Breite Wert der richtigen Einheit zuordnen. |
| [51 · Interaktion und kleine Ansichten](../restore-handbook-presentations/sitemap.html#datenvisualisierung-interaktion-und-kleine-ansichten) | `data-visualization-guide`<br>kein eigener Visualmarker | 4 × text | D | Vorschlag. Gleiche Daten breit und schmal mit sichtbarer Wertzuordnung | Wert mit Tastatur und Touch statt nur per Hover am echten Chart im Paket abrufen. |
| [52 · Zugänglichkeit](../restore-handbook-presentations/sitemap.html#datenvisualisierung-zugaenglichkeit) | `data-visualization-guide`<br>kein eigener Visualmarker | 4 × text | D | Vorschlag. Kernaussage und Wertetabelle zum selben Plot | Wert im Text und der Tabelle finden. Echte Chart-Navigation separat im Paket testen. |

## Arve · verschoben

| Seite | Historische Quelle und Zuordnung | Öffentlich am 13.12.2026 | Bedarf | Geplante Darstellung | Abnahme und Abgrenzung |
|---|---|---|---|---|---|
| [arve.auswahl-und-suche · Auswahl und Suche](../restore-handbook-presentations/sitemap.html#auswahl-und-suche) | `page-reworks/auswahl-und-suche` | global | A Z | Suche, Auswahl und Übernahme unterscheiden | Tatsächliche Auswahl und Ergebnisliste im isolierten Beispiel. |
| [arve.barrierefreiheit · Barrierefreiheit und inklusive Gestaltung](../restore-handbook-presentations/sitemap.html#barrierefreiheit) | `page-reworks/barrierefreiheit` | global | A | Vier Prüfaufgaben mit Grenze des Nachweises | Konkrete Tastatur- und Vorleseprüfung am Ziel dokumentieren. |
| [arve.content-design · Content Design](../restore-handbook-presentations/sitemap.html#content-design) | `page-reworks/content-design` | global | Z | Ausgangstext, Verbesserung, Begründung | Unterschied der nächsten Handlung direkt lesbar. |
| [arve.destruktive-aktionen · Destruktive Aktionen bestätigen](../restore-handbook-presentations/sitemap.html#destruktive-aktionen) | `page-reworks/destruktive-aktionen` | global | A | Abbruch, Bestätigung, Ergebnis | Lokale Dialogsimulation im Paket. Anfangsfokus und Rückkehr prüfen. |
| [arve.felder-und-fehlermeldungen · Felder und Fehlermeldungen](../restore-handbook-presentations/sitemap.html#felder-und-fehlermeldungen) | `content` | global | – | Kein eigener Spezialrenderer belegt | Verweise prüfen. Keine automatische Ergänzung. |
| [arve.frameworks · Frameworks und Plattformen](../restore-handbook-presentations/sitemap.html#frameworks) | `page-reworks/frameworks` | global | K | Strukturierte Referenzen und Kriterien | Vorhandene Links und Referenzfelder reichen. |
| [arve.komponenten-auswahl · Komponenten auswählen](../restore-handbook-presentations/sitemap.html#komponenten-auswahl) | `page-reworks/komponenten-auswahl` | global | Z | Eingabe, Auswahl, Umschalten und sofortige Aktion | Alternativen benennen, reale Komponenten im jeweiligen Paket belassen. |
| [arve.gestaltungs-pilot · Mit dem Handbuch gestalten](../restore-handbook-presentations/sitemap.html#gestaltungs-pilot) | `page-reworks/gestaltungs-pilot` | global | A R | Bebilderte Schrittfolge mit Varianten | Von der Aufgabe zur Entscheidung und zurück. Frühere Abbildungen einzeln zuordnen. |
| [arve.mitwirken · Mitwirken](../restore-handbook-presentations/sitemap.html#mitwirken) | `page-reworks/mitwirken` | global | A | Nummerierte Schritte und Übergabe | Ergebnis und Zuständigkeit pro Schritt sichtbar. |
| [arve.release-stand · Releases und Migrationen](../restore-handbook-presentations/sitemap.html#release-stand) | `page-reworks/release-stand` | global | Z | Produkt-, Bibliotheks- und Dokumentationsstand | Quelle und Geltungsbereich pro Version lesbar. |
| [arve.systemzustaende · Systemzustände gestalten](../restore-handbook-presentations/sitemap.html#systemzustaende) | `page-reworks/systemzustaende` | global | Z | Aktuelle Regeln und historisches Material | Historie ausdrücklich kennzeichnen und getrennt aufklappen. |
| [arve.tabellen-und-listen · Tabellen und Listen](../restore-handbook-presentations/sitemap.html#tabellen-und-listen) | `page-reworks/tabellen-und-listen` | global | R | Listenfläche, Auswahl und Detailbereich | Sortieren und gewählten Datensatz beibehalten im Paket. |
| [arve.technische-anbindung · Technische Anbindung und MCP](../restore-handbook-presentations/sitemap.html#technische-anbindung) | `page-reworks/technische-anbindung` | global | A | Drei Schritte, Dateien und Codeprobe | Technische Details im vorhandenen Codeblock erhalten. |
| [arve.referenz-pflegen · Von der Quelle zum Release](../restore-handbook-presentations/sitemap.html#referenz-pflegen) | `page-reworks/referenz-pflegen` | global | A | Prozess, Ergebnis und technische Details | Nächsten Schritt und Prüfnachweis je Übergabe finden. |


## Komponenten

Alle 69 Seiten nutzen **V** für Überschrift, Vergleichsachse, Reihenfolge, Beschriftung und Nachweis. Die [Liste je Komponente](components.md) grenzt jedes echte Bedienelement vom Arve-Rahmen ab. Für Chart-Komponenten dient D auf Grundlagen- und Datenseiten zur Erklärung. Eine echte Chart-Komponente bleibt im Paket.

## Umgekehrter Index

Seiten-IDs und globale Schlüssel je Bedarf. Mehrere Zuordnungen pro Seite sind möglich. Globale Schlüssel sind ohne Präfix `arve.` angegeben.

- **A** · 90, 109, 62, 76, 77, 93, 96, auswahl-und-suche, barrierefreiheit, destruktive-aktionen, gestaltungs-pilot, mitwirken, technische-anbindung, referenz-pflegen
- **D** · 43, 46, 50, 48, 49, 47, 51, 52
- **F** · 58, 114, 48
- **I** · 65
- **K** · 120, 63, 66, 73, 90, 77, 88, 86, 40, 12, 26, 46, frameworks
- **L** · 61, 99
- **M** · 16, 122
- **R** · 88, 86, 40, 13, 14, 15, 93, 78, 100, 105, 99, 23, 42, 53, 85, 96, 26, 43, 75, 98, 60, gestaltungs-pilot, tabellen-und-listen
- **S** · 4, 65, 70
- **T** · 119
- **Z** · 114, 61, 16, 70, 109, 62, 76, 122, 42, 60, auswahl-und-suche, content-design, komponenten-auswahl, release-stand, systemzustaende
- **–** · 24, 121, 87, felder-und-fehlermeldungen
- **V** · alle 69 Einträge im [Komponentenverzeichnis](components.md)
