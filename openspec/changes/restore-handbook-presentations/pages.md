# Seitenbericht · alle 119 veröffentlichten shadcn-Seiten

Stand 13. Dezember 2026. [Methode, Grenzen und Ursachen](analysis.md) · [Historische Funktionen](inventory.md) · [Abnahme](acceptance.md)

## Ergebnis

Alle 119 öffentlichen Adressen antworteten mit HTTP 200. Darunter waren drei Seiten mit Umzugshinweis. Für jede Seite wurden Seitentyp, Datenbestand, serverseitig aufgelöste Beispiele und ausgeliefertes HTML geprüft. Die letzte Spalte nennt jeweils **die noch zu erbringende Probe**. Kein Eintrag behauptet eine vollständige manuelle UX-Abnahme.

| Priorität für die Untersuchung | Seiten | Bedeutung |
|---|---:|---|
| Betrieb und Darstellung gemeinsam | 69 | Jede Komponente hat einen ausgefallenen Paketeintrag und unterdrückte Vergleiche. Bei 68 fehlt auch die separate Illustration. |
| B | 1 | Weiteres fehlendes Paket für Ladeabläufe |
| L | 8 | Konkrete frühere Funktion fehlt oder steht nur teilweise als Erklärung zur Verfügung |
| T | 16 | Teilweise abgedeckt, Bindung, Datenquelle oder Gleichwertigkeit klären |
| P | 4 | Fachlicher Prüfkandidat. Eine frühere gleichartige Funktion ist nicht belegt |
| V | 8 | Verteiler, Wegweiser oder Umzug. Links und Ziele statt zusätzlicher Demos prüfen |
| E | 13 | Vorhandene Darstellung als Ausgangspunkt erhalten und mit der Aufgabe prüfen |

Diese Kategorien teilen die 119 Seiten nach ihrem primären Befund ein. Ein Fehler kann mehrere Ursachen haben. Die 14 globalen Leitfäden gehören nicht in diese Summe.

## 50 Seiten ausserhalb der Komponentendetails

Die URL ist relativ zum Portal angegeben. **Bestand** enthält die Zahl der Blöcke im historischen Snapshot und im veröffentlichten CMS, danach die Zahl befüllter Felder unter dem jeweiligen Seitentyp. Ein Strich bezeichnet eine damals fehlende Seite. Die Blockzahl misst weder Qualität noch Gleichheit der Texte. **Bindung** nennt die Darstellung ohne das Präfix `arve.` (jeweils Version 1.0.0) oder «frei» für keine explizite Bindung. Auch freie Seiten können eine besondere Ansicht besitzen. **UI** zählt Eingaben, Textbereiche, Auswahllisten und Buttons im HTML des Artikels, ersatzweise im Hauptbereich, vor Hydrierung. Links und Bedienelemente in Frames sind ausgenommen. Der Wert dient zum Nachprüfen des Befunds.


### Start und Grundlagen

| ID · Seite und URL | Typ · Bindung | Bestand | UI | Befund | Abnahmeaufgabe |
|---|---|---|---:|---|---|
| 120 · shadcn <br> `/systems/shadcn` | overview · frei | 0 → 0 · 0 | 0 | **E** Startseite aus Systemdaten. Keine freien Blöcke erforderlich. | Kapitelauswahl, Suche und Rückweg ohne leere oder doppelte Ziele erreichen. |
| 63 · Grundlagen <br> `/systems/shadcn/grundlagen` | overview · foundations-overview | 25 → 25 · 0 | 0 | **E** Gebundenes Kartenraster mit Vorschauen. | Zu jeder Karte Ziel, Piktogramm, Reihenfolge und Entwurfsgrenze prüfen. |
| 58 · Farbe <br> `/systems/shadcn/grundlagen/farben` | foundation · color-page | 21 → 21 · 0 | 2 | **T** Farbansicht aktiv. Rollen und Palette stammen teilweise aus festem Datenbestand. | Rollen, Abstufungen und Kontraste auf zwei Hintergründen prüfen. Palette als Eingabedaten übergeben. |
| 114 · Themes und visuelle Zustände <br> `/systems/shadcn/grundlagen/themes-und-zustaende` | foundation · frei | 15 → 15 · 0 | 0 | **L** 15 Textblöcke. Der vorhandene Nutzungsmodus für Ebenen und Fokus ist nicht erreichbar. | Gleiche Aufgabe in Hell und Dunkel vergleichen. Auswahl, Fokus und Fehlerrand zugleich sichtbar halten. |
| 119 · Typografie <br> `/systems/shadcn/grundlagen/typografie` | foundation · frei | 20 → 8 · 4 | 0 | **E** Vier aufgelöste Schriftproben in der neueren Fassung. | Originalschrift nach dem Laden, Rollenwahl, Zahlenvergleich und Umbruch erhalten. Alte Eingabeaufgabe separat entscheiden. |
| 4 · Abstände und Grössen <br> `/systems/shadcn/grundlagen/abstaende` | foundation · frei | 16 → 16 · 0 | 0 | **L** 16 Textblöcke, kein Regler und keine dargestellte Skala wie im alten Vergleich. | Skala und Beziehung von Innenraum und Abstand am selben Inhalt verändern, Dichte und lange Texte prüfen. |
| 61 · Form und Ebenen <br> `/systems/shadcn/grundlagen/form-und-ebenen` | foundation · frei | 13 → 10 · 4 | 0 | **T** Fünf erlaubte URL-Einbettungen im CMS. Seed enthält stattdessen Beispielpakete. | Jede Probe samt Version und Wirkung paarweise vergleichen. Unterschiede vor Seed-Synchronisation entscheiden. |
| 65 · Icons <br> `/systems/shadcn/grundlagen/icons` | foundation · frei | 13 → 13 · 0 | 0 | **T** Veröffentlicht ist die alte Einzelstudie. Der geschützte Entwurf enthält fünf neuere Proben. | Figma-Namen, Suche, Grössen, Konturen und Zielfläche vergleichen. Entwurf separat prüfen und erhalten. |
| 16 · Animation <br> `/systems/shadcn/grundlagen/bewegung` | foundation · frei | 20 → 20 · 0 | 0 | **T** Animation mit einer allgemeinen Studie. Der frühere steuerbare Zeitvergleich fehlt. | Gleiche Bewegung bei normaler und reduzierter Bewegung prüfen, Abspielen und Unterbrechen nachweisen. |
| 70 · Interaktion <br> `/systems/shadcn/grundlagen/interaktion` | foundation · frei | 11 → 11 · 0 | 0 | **L** 11 Textblöcke ohne früheren Zustandsvergleich, Fokusbewegung und Eingabedialog. | Mit Tab durchlaufen, Fokus und Auswahl trennen, Namen bearbeiten, abbrechen und bestätigen. |
| 66 · Icons, Bewegung und Ebenen <br> `/systems/shadcn/grundlagen/icons-bewegung` | foundation · frei | 1 → 1 · 0 | 0 | **V** Ein Verweisblock zu getrennten Grundlagen. Früher ebenfalls Wegweiser. | Verweise und Fragmente prüfen. Keine zweite Ausgabe der drei Themen schaffen. |

### Kataloge und Patterns

| ID · Seite und URL | Typ · Bindung | Bestand | UI | Befund | Abnahmeaufgabe |
|---|---|---|---:|---|---|
| 73 · Komponenten <br> `/systems/shadcn/komponenten` | overview · component-catalogue | 13 → 13 · 0 | 8 | **E** Katalog mit Suche und Kategorien vorhanden. Dies belegt keine funktionierende Detaildemo. | Nach Synonym suchen, filtern, zurücksetzen, Detail und Rückweg samt Suchstand prüfen. |
| 90 · UX-Patterns <br> `/systems/shadcn/patterns` | pattern · pattern-catalog | 32 → 32 · 0 | 2 | **T** Katalogansicht mit Suche und Ablaufdaten. Frühere Detailinteraktion separat abgleichen. | Kategorie und Suchtext kombinieren, Vorschau und Detail öffnen, fokussiert zur Trefferliste zurückkehren. |
| 109 · Suchen und Filtern <br> `/systems/shadcn/suchen-filtern` | pattern · frei | 13 → 13 · 0 | 0 | **L** Live-Beispiel angekündigt. Beispieldaten, Ablauf und Meldungsvergleich vorhanden, Suche und Filter fehlen. | Nach ID oder Name suchen, Status wechseln, Nulltreffer erklären, Detail öffnen und mit Filterstand zurückkehren. |
| 62 · Formulare und Validierung <br> `/systems/shadcn/formulare-validierung` | pattern · frei | 40 → 40 · 0 | 0 | **L** 40 Blöcke inklusive Ablaufstudie. Die Kontaktanfrage lässt sich nicht mehr durchspielen. | Pflichtfeld korrigieren, ausstehende, angenommene, abgelehnte und unklare Antwort getrennt auslösen. |
| 76 · Laden, leer und Fehler <br> `/systems/shadcn/laden-leer-fehler` | pattern · frei | 11 → 11 · 0 | 0 | **L** Elf Textblöcke ohne früheren synoptischen Zustandsvergleich. | Erstnutzung, keine Treffer, Laden, Fehler und unbekannten Ausgang an gleicher Fläche mit Folgeaktion vergleichen. |
| 122 · Laden und Fortschritt <br> `/systems/shadcn/patterns/laden-und-fortschritt` | pattern · frei | – → 2 · 5 | 0 | **B** Paket für Ladebeispiele nicht aufgelöst. Zusätzliche Seite seit dem Vergleichsstand. | Eintrag shadcn aus dem Ladepaket isoliert laden. Bestimmten und unbestimmten Fortschritt unterscheiden. |

### Layouts

| ID · Seite und URL | Typ · Bindung | Bestand | UI | Befund | Abnahmeaufgabe |
|---|---|---|---:|---|---|
| 77 · Layouts <br> `/systems/shadcn/layout` | layout · frei | 5 → 5 · 0 | 0 | **E** Layoutleitfaden mit Entscheidungsfolge und Verweisen. | Von der Aufgabe über Seitentyp und Raster zur Detailprobe gelangen. |
| 88 · Seitenaufgaben <br> `/systems/shadcn/layout/page-types` | layout · frei | 3 → 3 · 0 | 0 | **V** Leitfaden mit Linkliste. Kein eigener Variantenwechsel belegt. | Zwei unterschiedliche Aufgaben dem richtigen Seitentyp zuordnen, Alternativen erreichen. |
| 86 · Seitenanordnungen <br> `/systems/shadcn/layout/page-layouts` | layout · frei | 3 → 3 · 0 | 0 | **V** Einstieg über Verweise auf Anordnungen. | Schmalen Inhalt und Hauptbereich mit Zusatzinfos anhand der Vorschauen unterscheiden. |
| 40 · Inhalte anordnen <br> `/systems/shadcn/layout/content-layouts` | layout · frei | 3 → 3 · 0 | 0 | **V** Einstieg zu drei Inhaltsmustern. | Wertedarstellung, Eingabegruppe und Abschnittsaktion getrennt auffindbar halten. |
| 12 · Beispiele <br> `/systems/shadcn/layout/beispiele` | layout · frei | 3 → 3 · 0 | 0 | **V** Übersicht verlinkt eigenständige Layoutbeispiele. | Zu jedem Beispiel einschliesslich Pilot gelangen und zur passenden Regel zurückfinden. |
| 13 · Breite Aktivitätsliste <br> `/systems/shadcn/layout/beispiele/arbeitsflaeche` | layout · frei | 6 → 6 · 0 | 0 | **E** Eigenes Beispiel einer breiten Aktivitätsliste. | Bei enger Breite letzte Spalte und letzte Zeile erreichen. Nur der erforderliche Bereich scrollt. |
| 14 · Hauptinhalt mit Zusatzinfos <br> `/systems/shadcn/layout/beispiele/detail` | layout · frei | 6 → 6 · 0 | 0 | **E** Beispiel mit Hauptinhalt und Zusatzinformationen. | Umbruch, Lesereihenfolge und Erreichbarkeit des Zusatzbereichs prüfen. |
| 15 · Einstieg über vier Karten <br> `/systems/shadcn/layout/beispiele/uebersicht` | layout · frei | 6 → 6 · 0 | 0 | **E** Beispiel eines Einstiegs über vier Karten. | Vier Ziele auch in einer Spalte in sinnvoller Reihenfolge auffinden. |
| 93 · Projektpilot <br> `/systems/shadcn/layout/beispiele/projektpilot` | layout · frei | 38 → 38 · 0 | 0 | **L** 38 Textblöcke, Kennzeichen pilot-scope noch erkannt, frühere Variantenwahl entfernt. | Detail, Bearbeiten, Erstellen und Formularansicht mit denselben Beispieldaten vergleichen. |
| 78 · Hauptinhalt mit Zusatzbereich <br> `/systems/shadcn/layout/page-layouts/main-sidebar` | layout · frei | 12 → 12 · 0 | 0 | **L** Zwölf Textblöcke, frühere Breiten- und Inhaltssteuerung fehlt. | Breite, lange Haupt- und Seiteninhalte sowie fehlende Nebenfläche testen. Keine überlagerte letzte Aktion. |
| 100 · Seitenrahmen und Navigation <br> `/systems/shadcn/layout/seitenrahmen` | layout · frei | 6 → 6 · 0 | 0 | **T** Rahmenschema vorhanden. Der ältere Moduswechsel ist damit nicht nachgewiesen. | Position von Navigation, Seitenkopf und Handlung beim Wechsel auf schmal erklären. |
| 105 · Ein Inhaltsbereich <br> `/systems/shadcn/layout/page-layouts/single-content` | layout · frei | 6 → 6 · 0 | 0 | **T** Ein Schema führt frühere schmale und breite Einzelansichten zusammen. | Lesebreite und breite Datenfläche bei identischem Inhalt vergleichen. |
| 99 · Abschnitte untereinander <br> `/systems/shadcn/layout/page-layouts/sections` | layout · frei | 6 → 6 · 0 | 2 | **T** Abschnittsschema vorhanden. Frühere ausführliche Vorschau prüfen. | Auf schmalem Bildschirm Zuordnung von Titel, Gruppe und Folgeaktion nachvollziehen. |
| 23 · Kartenraster <br> `/systems/shadcn/layout/page-layouts/card-grid` | layout · frei | 6 → 6 · 0 | 2 | **T** Rasterschema fasst mehrere frühere Raster zusammen. | Drei und vier Spalten, lange Überschriften und unvollständige letzte Reihe vergleichen. |
| 24 · Weiterleitung: Kartenraster <br> `/systems/shadcn/card-grid-3-columns` | layout · frei | 1 → 1 · 0 | 0 | **V** Ausgelieferte Umzugsseite zum Kartenraster. | Weiterleitung zu card-grid mit und ohne JavaScript und erhaltenem Fragment prüfen. |
| 121 · Weiterleitung: Ein Inhaltsbereich <br> `/systems/shadcn/wide-single-card` | layout · frei | 1 → 1 · 0 | 0 | **V** Ausgelieferte Umzugsseite zum Einzelbereich. | Ziel single-content und Verweis auf die breite Variante prüfen. |
| 87 · Weiterleitung: Erstellen und Bearbeiten <br> `/systems/shadcn/page-type-create` | layout · frei | 1 → 1 · 0 | 0 | **V** Ausgelieferte Umzugsseite zur zusammengeführten Erfassung. | Ziel create-edit und Auffindbarkeit des leeren Anfangszustands prüfen. |
| 42 · Erstellen und Bearbeiten <br> `/systems/shadcn/layout/page-types/create-edit` | layout · frei | 7 → 7 · 0 | 0 | **T** Formularschema bündelt Erstellen und Bearbeiten. | Leerer Start, Vorbelegung, ungesicherte Änderung und Rückkehr jeweils nachvollziehen. |
| 53 · Detailansicht <br> `/systems/shadcn/layout/page-types/detail` | layout · frei | 6 → 6 · 0 | 0 | **T** Detailregionen als Schema vorhanden. | Entscheidende Information, Folgeaktion, Verweise und lange Inhalte in schmaler Ansicht prüfen. |
| 85 · Übersicht und Suche <br> `/systems/shadcn/layout/page-types/overview-search` | layout · frei | 7 → 7 · 0 | 0 | **T** Zwei Layoutdarstellungen für Liste und Arbeitsvorrat, keine aktive Filterprobe belegt. | Aus einer konkreten Such- oder Bearbeitungsaufgabe die passende Anordnung wählen. |
| 96 · Prüfen und Entscheiden <br> `/systems/shadcn/layout/page-types/review-decision` | layout · frei | 8 → 8 · 0 | 2 | **E** Schema zum Prüfen und Entscheiden. | Zu prüfenden Wert, Entscheidung und Korrekturpfad bei Umbruch gemeinsam erreichen. |
| 26 · Katalog und Serviceeinstieg <br> `/systems/shadcn/layout/page-types/catalog-service` | layout · frei | 6 → 6 · 0 | 0 | **E** Auswahlschema für Katalog und Serviceeinstieg. | Unterschied zwischen direktem Einstieg und Auswahl über mehrere Ziele nachvollziehen. |
| 43 · Dashboard und Auswertung <br> `/systems/shadcn/layout/page-types/dashboard-analytics` | layout · frei | 6 → 6 · 0 | 0 | **E** Schema für Kennzahlen und Auswertung. | Wichtigste Kennzahl, Vergleich und Vertiefung in schmaler Ansicht priorisieren. |
| 75 · Eigenschaften und Werte <br> `/systems/shadcn/layout/content-layouts/label-value` | layout · content-layout-label-value | 7 → 7 · 0 | 2 | **T** Gebundene Wertedarstellung mit festem Beispielinhalt im Renderer. | Werte und fehlende Angaben aus dem jeweiligen System übernehmen. Lange Werte korrekt zuordnen. |
| 98 · Abschnittskopf und Aktionen <br> `/systems/shadcn/layout/content-layouts/section-header` | layout · content-layout-card-header | 5 → 5 · 0 | 2 | **T** Gebundene Darstellung des Abschnittskopfs mit festen Musterdaten. | Mehrzeiligen Titel mit eigener Aktion testen. Statisches Muster klar kennzeichnen. |
| 60 · Formularfelder und Gruppen <br> `/systems/shadcn/layout/content-layouts/form-layout` | layout · content-layout-form-layout | 6 → 6 · 0 | 2 | **T** Gebundenes Feldschema und zusätzlicher Layoutleitfaden im Inhalt. Vorrang der Bindung prüfen. | Keine Rohmarker oder doppelte Darstellung. Hilfe und Fehler bei langen Labels zuordnen. |

### Datenvisualisierung

| ID · Seite und URL | Typ · Bindung | Bestand | UI | Befund | Abnahmeaufgabe |
|---|---|---|---:|---|---|
| 46 · Datenvisualisierung <br> `/systems/shadcn/datenvisualisierung` | overview · frei | 5 → 5 · 0 | 0 | **E** Übersicht mit Diagrammvergleich. | Zur Aufgabe passende Darstellungsart und vertiefenden Leitfaden erreichen. |
| 50 · Charts einordnen <br> `/systems/shadcn/datenvisualisierung/charts-einordnen` | guide · frei | 13 → 13 · 0 | 0 | **E** Beispiel zu Flüssen und grafischer Dichte. | Flüsse, Kategorien und zeitlichen Verlauf begründet trennen. Systemfremde Daten vermeiden. |
| 48 · Chart-Paletten <br> `/systems/shadcn/datenvisualisierung/chart-paletten` | guide · frei | 11 → 11 · 0 | 0 | **T** Grafische Paletten sind sichtbar, Datenquelle und Übertragbarkeit prüfen. | Je Palette Aussage und Farben mit eigenem Datensatz prüfen, auch ohne Farberkennung. |
| 49 · Chart-Typen <br> `/systems/shadcn/datenvisualisierung/chart-typen` | guide · frei | 6 → 6 · 0 | 0 | **P** Leitfadentexte ohne eigenen Typenvergleich im Blockbestand. | Nutzen eines Vergleichs von Linie, Balken und Anteilen mit identischem Datensatz prüfen. |
| 47 · Beschriftung, Achsen und Legenden <br> `/systems/shadcn/datenvisualisierung/beschriftung-achsen-legenden` | guide · frei | 4 → 4 · 0 | 0 | **P** Text zu Achsen und Legenden ohne eigene Vergleichsprobe. | Ablesbarkeit und Einheiten bei langen Labels an kleiner Probe beurteilen. |
| 51 · Interaktion und kleine Ansichten <br> `/systems/shadcn/datenvisualisierung/interaktion-und-kleine-ansichten` | guide · frei | 4 → 4 · 0 | 0 | **P** Text ohne eigene bedienbare Diagrammprobe. | Auf schmaler Fläche denselben Wert per Fokus und Berührung erreichen. |
| 52 · Zugänglichkeit <br> `/systems/shadcn/datenvisualisierung/zugaenglichkeit` | guide · frei | 4 → 4 · 0 | 0 | **P** Prüfhinweise ohne eigene Datentabelle im Blockbestand. | Aussage und Einzelwert auch mit Textalternative und Tabelle auffindbar machen. |

## 69 Komponentendetails

Für jede Zeile gilt zusätzlich der [Vergleich der fachlichen Aufgabe mit der Implementierung des Paketeintrags](examples.md). Die technische Probe in der letzten Spalte prüft die Grundfunktion. Bei fachlichen Abweichungen ist die dokumentierte Aufgabe der Massstab für den Ersatz.

**Befund je Zeile.** Alle 69 Seiten besitzen neun befüllte kanonische Fachfelder, zehn Inhaltsblöcke, keine zusätzliche Seitenbindung und einen passenden Eintrag in `dev.arve.shadcn-examples@1.0.0`. Der Schlüssel ist der letzte Teil von `/systems/shadcn/components/<Schlüssel>`, zugleich die ID des Paketeintrags. Das lokale CMS meldet für jeden dieser Einträge `unavailable`. Im jeweils zweiten HTML-Abruf waren pro Artikel eine Designvorschau und genau ein Bild vorhanden, aber keine Illustration aus `/component-examples/` und kein Vergleichscontainer. Die separate Designvorschau belegt keinen der fehlenden Vergleiche.

**Lesebeispiel.** Bei Accordion behandelt das Handbuch Kursfragen. Die frühere Illustration steht als Datei zur Verfügung. Die vorhandenen Vergleichsdaten und die ausführbare Paketprobe sind eigenständige Hilfen. Das Paket kann andere Beispieltexte verwenden. Vor Übernahme prüfen, ob beide dieselbe Gestaltungsaussage unterstützen. Bei Abweichungen die Rolle des jeweiligen Beispiels erklären oder passende Daten zuordnen.

Die Spalte **Illustration** nennt den Bestand im früheren und jetzigen Datenpfad und den heutigen HTML-Befund. «SVG fehlt im Artikel» bedeutet, dass der Verweis im veröffentlichten Block und die Datei im Container vorhanden sind. **V** und **Z** nennen alle aus dem vorhandenen Contract mit der aktuellen Vergleichsfunktion gewonnenen Gruppen. Beide fehlen als Vergleichsansicht im Artikel. Ein Strich bezeichnet eine Gruppe ohne hinterlegte Daten, keine Pflicht zur Ergänzung. **Probe** beschreibt den zu prüfenden Zweck des gebundenen Beispiels. Die Aufgabe ist ein Sollkriterium und kann über die aktuelle Paketfunktion hinausgehen.


### accordion bis chart

| ID · Seite · Schlüssel | Aufgabe im CMS · Illustration | Fehlende Vergleiche | Probe und Abnahmeaufgabe |
|---|---|---|---|
| 5 · Accordion <br> `accordion` | Fragen vor dem Kursbesuch <br> SVG fehlt im Artikel | V · Einzeln oder parallel lesen <br> Z · Inhalte ein- und ausblenden | **Aufklappen und erneutes Schliessen** <br> Mit Eingabe öffnen, Inhalt lesen, erneut schliessen und Fokus am Titel prüfen. |
| 6 · Alert <br> `alert` | Speicherfehler verständlich auffangen <br> SVG fehlt im Artikel | V · Hinweise gewichten <br> Z · – | **Hinweis mit Symbol, Titel und Erklärung** <br> Bei schmaler Breite prüfen, ob die Aussage ohne Symbol verständlich bleibt. |
| 7 · Alert Dialog <br> `alert-dialog` | Ein Projekt endgültig löschen <br> SVG fehlt im Artikel | V · Standard oder kompakt <br> Z · Geschlossen und geöffnet | **Bestätigung einer riskanten Aktion** <br> Abbrechen mit Tastatur, Anfangsfokus und Fokusrückkehr prüfen. Keine echte Löschung. |
| 8 · Aspect Ratio <br> `aspect-ratio` | Eine Vorschau für einen Ausflug <br> SVG fehlt im Artikel | V · Drei Bildformate <br> Z · – | **Proportionale Medienfläche** <br> Breite ändern und konstantes Verhältnis ohne Verzerrung prüfen. |
| 9 · Attachment <br> `attachment` | Zwei Belege zu einem Spesenantrag <br> SVG fehlt im Artikel | V · Drei Dateizeilen / Zeile oder Bildkachel <br> Z · Dateistatus benennen | **Datei samt Metadaten und Aktion** <br> Langen Namen umbrechen lassen, Dateityp und Aktionsname bleiben zugeordnet. |
| 10 · Avatar <br> `avatar` | Eine Ansprechperson für den Projektbericht <br> SVG fehlt im Artikel | V · Drei Bildgrössen / Personengruppe <br> Z · Bild und Ersatzdarstellung | **Profilbild und Ersatzdarstellung** <br> Bild und fehlende Bildquelle vergleichen, Initialen und Name bleiben lesbar. |
| 11 · Badge <br> `badge` | Dokumente nach Bearbeitungsstand überblicken <br> SVG fehlt im Artikel | V · Sechs Oberflächen <br> Z · – | **Kompakte Kennzeichnungen** <br> Varianten neben Text vergleichen und Status auch ohne Farbunterschied erkennen. |
| 17 · Breadcrumb <br> `breadcrumb` | Vom Schulhaus zur Projektübersicht <br> SVG fehlt im Artikel | V · Orientierung im Seitenpfad <br> Z · Rückmeldung an Links | **Pfad zur aktuellen Seite** <br> Übergeordnetes Ziel von der aktuellen Position unterscheiden und Rückweg prüfen. |
| 18 · Bubble <br> `bubble` | Eine Rückfrage zum Bericht <br> SVG fehlt im Artikel | V · Oberflächen direkt vergleichen / Nachricht ausrichten / Reaktion positionieren <br> Z · – | **Zwei Sprecherrollen** <br> Bei Umbruch beide Beiträge der richtigen Seite zuordnen, auch ohne Farbe. |
| 19 · Button <br> `button` | Button ausprobieren <br> Frühere Aktionsgruppe aus Code prüfen | V · Wie deutlich soll die Aktion hervortreten? / Die passende Grösse wählen <br> Z · Rückmeldung bei derselben Aktion | **Gewichtung einer Aktion** <br> Primäre und sekundäre Aktion, Fokus, Varianten und frühere Benennungsprobe gemeinsam prüfen. |
| 20 · Button Group <br> `button-group` | Zwei Aktionen am Monatsbericht <br> SVG fehlt im Artikel | V · Verwandte Aktionen gruppieren <br> Z · Fokus und gesperrte Aktionen | **Zusammengehörige Zeitaktionen** <br> Einzelziele und gemeinsamen Rand prüfen. Eine dauerhafte Auswahl nur zeigen, wenn sie tatsächlich wechselt. |
| 21 · Calendar <br> `calendar` | Liefertermin mit sichtbarer Bestätigung <br> SVG fehlt im Artikel | V · Einzeltermin, mehrere Termine oder Zeitraum / Dichte und Anzeigeoptionen <br> Z · Gesperrt, fokussiert oder ausgeblendet | **Einzeldatum wählen** <br> Per Tastatur Tag und Monat wechseln und das ausgewählte Datum wiederfinden. |
| 22 · Card <br> `card` | Projektstand mit klarem nächsten Schritt <br> SVG fehlt im Artikel | V · Zwei Dichten <br> Z · – | **Gegliederte Inhaltsfläche** <br> Titel und Inhalt bei langen Texten prüfen, Bedienziele von der Fläche abgrenzen. |
| 25 · Carousel <br> `carousel` | Drei Berichte zum Monatsabschluss <br> SVG fehlt im Artikel | V · Zwei Richtungen <br> Z · Anfang und Ende | **Folge von Inhalten** <br> Vor und zurück navigieren, Grenzpositionen und Erreichbarkeit ohne Wischgeste prüfen. |
| 27 · Chart <br> `chart` | Monatswerte mit jederzeit lesbaren Zahlen <br> SVG fehlt im Artikel | V · Diagramm mit Datenzugang / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Diagrammrahmen mit Balken** <br> Werte und zugehörige Bezeichnung bei schmaler Breite lesen. Abgrenzung zu Chart Bar begründen. |

### chart-area bis date-picker

| ID · Seite · Schlüssel | Aufgabe im CMS · Illustration | Fehlende Vergleiche | Probe und Abnahmeaufgabe |
|---|---|---|---|
| 28 · Chart Area <br> `chart-area` | Sechs Monate, ein deutlicher Einbruch <br> SVG fehlt im Artikel | V · Fläche unter dem Verlauf / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Zeitverlauf als Fläche** <br> Wert zu einem Zeitpunkt ablesen, Fläche von der Achse und anderen Reihen trennen. |
| 29 · Chart Bar <br> `chart-bar` | Desktop-Besuche im ersten Halbjahr <br> SVG fehlt im Artikel | V · Monate als Balken / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Kategorien als Balken** <br> Zwei Kategorien an gemeinsamer Basis vergleichen und Einheiten prüfen. |
| 30 · Chart Line <br> `chart-line` | Besucherzahlen mit erkennbarem Rückgang <br> SVG fehlt im Artikel | V · Verbundene Monatswerte / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Verlauf als Linie** <br> Änderung zwischen Zeitpunkten erkennen und Datenreihen verfolgen. |
| 31 · Chart Pie <br> `chart-pie` | 200 Anmeldungen, drei Eingangskanäle <br> SVG fehlt im Artikel | V · Anteile im Kreis / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Anteile eines Ganzen** <br> Segment einem Wert und einer Kategorie zuordnen, Alternative ohne Farbe prüfen. |
| 32 · Chart Radar <br> `chart-radar` | Sechs Monate, eine Besuchsreihe <br> SVG fehlt im Artikel | V · Werte auf radialen Achsen / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Vergleich entlang mehrerer Achsen** <br> Zwei Achsen und deren Skala ohne abgeschnittene Beschriftung identifizieren. |
| 33 · Chart Radial <br> `chart-radial` | Anfragen nach Eingangskanal <br> SVG fehlt im Artikel | V · Konzentrische Bögen / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Radiale Wertdarstellung** <br> Bezugswert und Fortschritt verständlich ablesen, numerischen Wert unabhängig vom Bogen prüfen. |
| 34 · Chart Tooltip <br> `chart-tooltip` | Ein Datum, zwei Aktivitätswerte <br> SVG fehlt im Artikel | V · Diagramm als Kontext / Markierung im Datenhinweis <br> Z · Datenrückmeldungen | **Detailwerte eines Datenpunkts** <br> Datenpunkt wechseln, Zuordnung und Alternative zur Maus prüfen. |
| 35 · Checkbox <br> `checkbox` | Inhalte für einen Export wählen <br> SVG fehlt im Artikel | V · – <br> Z · Auswahl und Rückmeldung | **Unabhängige Auswahl** <br> Leertaste ändert den Haken. Nach Tab bleibt die Auswahl sichtbar. |
| 36 · Code Block <br> `code-block` | Eine Konfiguration übernehmen <br> SVG fehlt im Artikel | V · Zeilennummern / Schriftgrösse / Fehlerrand / Lange Zeilen <br> Z · Rückmeldung beim Kopieren | **Quelltext und Sprache** <br> Einrückung erhalten, lange Zeile innerhalb der Probe erreichbar halten. |
| 37 · Collapsible <br> `collapsible` | Ein Projekt mit ergänzenden Angaben <br> SVG fehlt im Artikel | V · Zusatzinformationen bei Bedarf <br> Z · Details ein- und ausblenden | **Zusätzlicher Inhalt** <br> Zweimal auslösen und Ansage des geöffneten und geschlossenen Zustands prüfen. |
| 38 · Combobox <br> `combobox` | Einen Abholort eingrenzen <br> SVG fehlt im Artikel | V · Ein Ort oder mehrere <br> Z · Suchen und Auswählen | **Suche mit anschliessender Auswahl** <br> Filtern, per Tastatur wählen, erneut öffnen und ohne Änderung abbrechen. |
| 39 · Command <br> `command` | Aktionen für einen Bericht <br> SVG fehlt im Artikel | V · Suche auf der Seite oder im Dialog <br> Z · Suchergebnisse vergleichen | **Befehlssuche** <br> Mit Teilbegriff filtern, aktiven Treffer und leere Liste prüfen. |
| 41 · Context Menu <br> `context-menu` | Ein Bericht mit sichtbarem Aktionszugang <br> SVG fehlt im Artikel | V · Aktionen oder Einstellungen <br> Z · Menü öffnen und auswählen | **Aktionen auf einem Ziel** <br> Kontextmenü am selben Ziel per Zeiger und Tastatur öffnen, mit Escape verlassen. |
| 44 · Data Table <br> `data-table` | Zahlungen nach E-Mail filtern <br> SVG fehlt im Artikel | V · Zahlungen im Überblick <br> Z · Sortierung und Auswahl | **Sortierbare Datensätze** <br> Sortierrichtung umkehren und Zugehörigkeit aller Zellen nach dem Wechsel prüfen. |
| 45 · Date Picker <br> `date-picker` | Ein Lieferdatum mit einer Sperre <br> SVG fehlt im Artikel | V · Datum im Feld wählen <br> Z · Datum und geöffnete Auswahl | **Datum im eingeblendeten Kalender** <br> Datum übernehmen, erneut öffnen und per Escape ohne Wertverlust schliessen. |

### dialog bis message

| ID · Seite · Schlüssel | Aufgabe im CMS · Illustration | Fehlende Vergleiche | Probe und Abnahmeaufgabe |
|---|---|---|---|
| 54 · Dialog <br> `dialog` | Beispiel: ein Projekt umbenennen <br> SVG fehlt im Artikel | V · Eine Aufgabe im Mittelpunkt <br> Z · Geschlossen und geöffnet | **Aufgabe in modaler Ebene** <br> Anfangsfokus, Tabfolge, Schliessen und Rückkehr zum Auslöser prüfen. |
| 55 · Drawer <br> `drawer` | Filter öffnen, auswählen und übernehmen <br> SVG fehlt im Artikel | V · Von unten oder von der Seite <br> Z · Geschlossen und geöffnet | **Eingeblendete Fläche vom Rand** <br> Bei geringer Höhe bis zur letzten Aktion gelangen und ohne Wischen schliessen. |
| 56 · Dropdown Menu <br> `dropdown-menu` | Ein Bericht mit Aktionen und Ansicht <br> SVG fehlt im Artikel | V · Aktionen oder Einstellungen <br> Z · Menü öffnen und auswählen | **Menü am Auslöser** <br> Mit Tastatur öffnen, Eintrag wechseln und zum Auslöser zurückkehren. |
| 57 · Empty <br> `empty` | Der erste Dokument-Upload <br> SVG fehlt im Artikel | V · Einen leeren Bereich erklären <br> Z · – | **Leerer Ausgangszustand** <br> Erklärung und nächsten Schritt von Fehler und gefilterter Nullmenge unterscheiden. |
| 59 · Field <br> `field` | Eine Kontaktadresse korrigieren <br> SVG fehlt im Artikel | V · Label und Eingabe anordnen <br> Z · Fehler und Sperre trennen | **Eingabegruppe** <br> Beschriftung, Hilfe und Eingabe visuell und über den zugänglichen Namen zuordnen. |
| 64 · Hover Card <br> `hover-card` | Ein Profil vor dem Öffnen ansehen <br> SVG fehlt im Artikel | V · Linkziel kurz vorstellen <br> Z · Kontakt mit Vorschau | **Zusatzinformation zum Verweis** <br> Überfahren und Tastaturfokus vergleichen. Kerninformation bleibt ohne Hover erreichbar. |
| 67 · Input <br> `input` | Ein Projekt verständlich benennen <br> SVG fehlt im Artikel | V · – <br> Z · Eingabe und Rückmeldung | **Einzeilige Eingabe** <br> Text eingeben, korrigieren, mit Tab verlassen und Wert sowie Label prüfen. |
| 68 · Input Group <br> `input-group` | Bericht suchen und Betrag erfassen <br> SVG fehlt im Artikel | V · Zusätze am Eingabefeld <br> Z · Fokus, Fehler und Sperre | **Ergänzter Eingabewert** <br> Präfix und editierbaren Anteil beim Tippen und Kopieren auseinanderhalten. |
| 69 · Input OTP <br> `input-otp` | Sechs Ziffern aus einer Nachricht <br> SVG fehlt im Artikel | V · Code in sechs Stellen <br> Z · Eingabe und Gültigkeit | **Sechsstellige Eingabe** <br> Gesamten Wert einfügen, einzelne Ziffer korrigieren und Reihenfolge prüfen. |
| 71 · Item <br> `item` | Ein Bericht mit eigener Aktion <br> SVG fehlt im Artikel | V · Drei Oberflächen / Drei Abstände <br> Z · – | **Eintrag mit Medienzeichen** <br> Titel, Ergänzung und Zeichen bei langen Namen in derselben Zeile oder Gruppe halten. |
| 72 · Kbd <br> `kbd` | Ein Hinweis neben «Speichern» <br> SVG fehlt im Artikel | V · Tastenkürzel lesbar zeigen <br> Z · – | **Tastenkombination als Hinweis** <br> Tastenfolge samt Wirkung lesen, reine Darstellung von wirksamem Shortcut unterscheiden. |
| 74 · Label <br> `label` | Kontaktangaben mit klaren Erwartungen <br> SVG fehlt im Artikel | V · Ein Feld eindeutig benennen <br> Z · – | **Benennung eines Felds** <br> Beschriftung anklicken und Fokus im zugehörigen Feld prüfen. |
| 79 · Marker <br> `marker` | Neue Beiträge im Verlauf abgrenzen <br> SVG fehlt im Artikel | V · Hinweis und Trennlinien <br> Z · – | **Grenze im Nachrichtenverlauf** <br> Erste neue Nachricht bei langem Verlauf erkennen und Markierung von einer Aktion unterscheiden. |
| 80 · Menubar <br> `menubar` | Ein Bericht mit Datei-Menü <br> SVG fehlt im Artikel | V · Aktionen oder Einstellungen <br> Z · Menü öffnen und auswählen | **Mehrere Menüs in einer Leiste** <br> Zwischen Menüs und Unterpunkten wechseln, Ende der Tastaturfolge prüfen. |
| 81 · Message <br> `message` | Eine Antwort mit Dokument <br> SVG fehlt im Artikel | V · Eingehende und eigene Beiträge <br> Z · – | **Beitrag mit Rolle und Metadaten** <br> Inhalt, Absender und Zusatzangaben bei Zeilenumbruch eindeutig verbinden. |

### message-scroller bis slider

| ID · Seite · Schlüssel | Aufgabe im CMS · Illustration | Fehlende Vergleiche | Probe und Abnahmeaufgabe |
|---|---|---|---|
| 82 · Message Scroller <br> `message-scroller` | Eine frühere Abmachung nachlesen <br> SVG fehlt im Artikel | V · Gesprächsverlauf <br> Z · Leseposition behalten | **Nachrichten mit separater Eingabe** <br> Im Verlauf bis zum Ende scrollen, Eingabefeld und Seitenende bleiben erreichbar. |
| 83 · Native Select <br> `native-select` | Eine Region für das Formular wählen <br> SVG fehlt im Artikel | V · Native Auswahl <br> Z · Fokus, Fehler und Sperre | **Systemeigene Auswahlliste** <br> Rolle wechseln und bestätigen, Wert nach erneutem Fokus prüfen. |
| 84 · Navigation Menu <br> `navigation-menu` | Berichte öffnen, Übersicht behalten <br> SVG fehlt im Artikel | V · Ziele mit kurzer Vorschau <br> Z · Navigation öffnen | **Zielauswahl in einer Navigation** <br> Ziel öffnen und über Tastatur weitergehen, keine unerwartete Fokusfalle. |
| 89 · Pagination <br> `pagination` | Belege mit sichtbarer Position <br> SVG fehlt im Artikel | V · Aktuelle Seite erkennen <br> Z · Anfang und Ende der Seitenfolge | **Seitennavigation** <br> Aktuelle Seite, Nachbarseiten und Grenzen unterscheiden. Echtes Ziel oder Simulation kennzeichnen. |
| 91 · Popover <br> `popover` | Einen Projektnamen ändern <br> SVG fehlt im Artikel | V · Einstellungen am Auslöser <br> Z · Einstellungen öffnen | **Kontextbezogene Zusatzfläche** <br> Öffnen, Inhalt erreichen, Escape und Rückkehr an den Auslöser prüfen. |
| 92 · Progress <br> `progress` | Ein Upload mit erkennbarem Umfang <br> SVG fehlt im Artikel | V · Bekannten Fortschritt anzeigen <br> Z · Beginn, Abschluss und offene Dauer | **Bestimmter Fortschritt** <br> Textwert und Füllstand abgleichen, laufenden Vorgang vom Abschluss trennen. |
| 94 · Questionnaire <br> `questionnaire` | Einen Projektbericht einrichten <br> SVG fehlt im Artikel | V · Die passende Antwortform <br> Z · Antwort und Korrektur | **Frage mit Antwortmöglichkeiten** <br> Antwort wählen und gewählten Zustand von einer endgültigen Übermittlung unterscheiden. |
| 95 · Radio Group <br> `radio-group` | Eine Zustellart auswählen <br> SVG fehlt im Artikel | V · Eine Versandart wählen <br> Z · Auswahl und Rückmeldung | **Genau eine Option** <br> Mit Pfeiltasten wechseln und prüfen, dass genau eine Option gewählt bleibt. |
| 97 · Scroll-area <br> `scroll-area` | Projektaktivitäten neben den Stammdaten <br> SVG fehlt im Artikel | V · Begrenzten Platz nutzen <br> Z · Inhalt passt oder wird gescrollt | **Begrenzter Listenbereich** <br> Letztes Element per Tastatur erreichen und anschliessend die Seite weiterscrollen. |
| 101 · Select <br> `select` | Versandart ändern <br> SVG fehlt im Artikel | V · Platzbedarf und Anzahl <br> Z · Auswahl und Bedienbarkeit | **Gestaltete Einfachauswahl** <br> Öffnen, Auswahl übernehmen, zweiten Versuch abbrechen und erhaltenen Wert prüfen. |
| 102 · Separator <br> `separator` | Kontaktdaten und Versand auseinanderhalten <br> SVG fehlt im Artikel | V · Horizontal oder vertikal <br> Z · – | **Trennung von Gruppen** <br> Bei Umbruch Gruppengrenze nachvollziehen, dekorative Linie erhält keinen Fokus. |
| 103 · Sheet <br> `sheet` | Einen Projektnamen ändern <br> SVG fehlt im Artikel | V · Aufgabe am Seitenrand <br> Z · Geschlossen und geöffnet | **Seitlicher Kontextbereich** <br> Bedienfolge und Schliessen bei schmalem Fenster ohne abgeschnittene Ziele prüfen. |
| 104 · Sidebar <br> `sidebar` | Berichte neben der Übersicht <br> SVG fehlt im Artikel | V · Navigation und Seitenrahmen / Platz für den Inhalt schaffen / Dichte der Navigationsziele <br> Z · Navigation auf kleinem Bildschirm | **Nebenbereich mit mehreren Zielen** <br> Aktuelles Ziel, Navigation und Erreichbarkeit des letzten Eintrags prüfen. |
| 106 · Skeleton <br> `skeleton` | Eine Kontaktliste kündigt ihren Inhalt an <br> SVG fehlt im Artikel | V · Platz für kommende Inhalte halten <br> Z · – | **Platzhalter beim Laden** <br> Umrisse dem erwarteten Inhalt zuordnen, mit leerem Ergebnis vergleichen. |
| 107 · Slider <br> `slider` | Lautstärke mit verständlicher Skala <br> SVG fehlt im Artikel | V · Wert oder Bereich <br> Z · Fokus, Fehler und Sperre | **Wert in einem Bereich** <br> Mit Pfeilen ändern, Unter- und Obergrenze und zugänglichen Wert prüfen. |

### spinner bis trace

| ID · Seite · Schlüssel | Aufgabe im CMS · Illustration | Fehlende Vergleiche | Probe und Abnahmeaufgabe |
|---|---|---|---|
| 108 · Spinner <br> `spinner` | Kontakte werden geladen <br> SVG fehlt im Artikel | V · Grösse zum Kontext wählen <br> Z · – | **Unbestimmte Wartezeit** <br> Bedeutung über Text erkennen, bei reduzierter Bewegung verständlich halten. |
| 110 · Switch <br> `switch` | Benachrichtigungen für einen Arbeitsbereich <br> SVG fehlt im Artikel | V · Zwei Grössen <br> Z · Eine Einstellung ein- oder ausschalten | **Sofort wirksame Einstellung** <br> Umschalten und zurück, stabilen Namen und geänderte Zustandsansage prüfen. |
| 111 · Table <br> `table` | Raumnutzung auf einen Blick <br> SVG fehlt im Artikel | V · Zeilen, Spalten und Summe <br> Z · Zeile hervorheben | **Spalten- und Zeilenbezüge** <br> Eine Zeile über die zugehörigen Überschriften lesen, schmale Darstellung prüfen. |
| 112 · Tabs <br> `tabs` | Ein Bericht, zwei Blickwinkel <br> SVG fehlt im Artikel | V · Fläche oder Unterstreichung <br> Z · Bereich auswählen | **Wechsel der Inhaltsfläche** <br> Fokus und aktive Registerkarte verfolgen, jeweils richtigen Inhalt anzeigen. |
| 113 · Textarea <br> `textarea` | Eine Rückmeldung verständlich erfassen <br> SVG fehlt im Artikel | V · Mehrzeilige Projektnotizen <br> Z · Inhalt und Rückmeldung | **Mehrzeilige Eingabe** <br> Zeilenumbruch, lange Eingabe und erreichbares Feldende prüfen. |
| 115 · Toast <br> `toast` | Eine archivierte Notiz wiederfinden <br> SVG fehlt im Artikel | V · Mit oder ohne Symbol <br> Z · Mitteilungen zusammenfassen | **Kurzzeitige Rückmeldung** <br> Auslösen, Ergebnis lesen und Bedienfokus am Ausgangspunkt behalten. |
| 116 · Toggle & Toggle Group <br> `toggle-group` | Formatierungen beim Schreiben <br> SVG fehlt im Artikel | V · Formatierungsleiste gestalten <br> Z · Werkzeuge aktivieren | **Umschaltbare Ansichten** <br> Von Liste zur Alternative wechseln und gedrückten Zustand vom Fokus trennen. |
| 117 · Tooltip <br> `tooltip` | Speichern bleibt auch ohne Hinweis verständlich <br> SVG fehlt im Artikel | V · Kurze Hilfe am Ziel <br> Z · Mit und ohne Zusatzhilfe | **Kurzer Zusatzhinweis** <br> Mit Fokus und Maus auslösen, Escape prüfen, Bedienelement behält seinen Namen. |
| 118 · Trace <br> `trace` | Ein Bericht wartet auf die Verbindung <br> SVG fehlt im Artikel | V · Details einblenden <br> Z · Prüfstatus benennen | **Abfolge von Verarbeitungsschritten** <br> Reihenfolge und Zustand der Schritte auch bei längerem Inhalt nachvollziehen. |

**Kontrollsumme.** 69 Komponenten mit 87 Varianten- und 55 Zustandsgruppen. Diese 142 Gruppen sind auslesbare Kandidaten. Sie belegen weder 142 eigenständige Renderer noch die frühere Sichtbarkeit jeder einzelnen Gruppe. Für jede Gruppe sind Quelle, Nutzwert und Ersatzentscheidung vor einem Abschluss zu dokumentieren.
