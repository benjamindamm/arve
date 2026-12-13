# Vergleichsbedarf der 69 Komponenten

[Inventar](inventory.md) · [Entscheidung V](design.md) · [Git-Nachweis](history.md)

**Arve** verwaltet pro Seite die Zuordnung zu Beispiel, Varianten und Zuständen, Titel, Reihenfolge, Vergleichsfrage und lesbare Alternative. **Das Paket** liefert das echte Hauptbeispiel und alle dargestellten Originalkomponenten der Vergleichsgruppen. Eine gemeinsame Bühne pro Gruppe ist zulässig. Eine Zelle ist kein eigener Container. Ob eine Variante heute unterstützt wird, muss vor der Übernahme am jeweiligen Original belegt werden. Keine CSS-Nachbildung zur Erfüllung der historischen Zahl.

Die Seitenlinks öffnen die alten Einzelbelege samt SVG, soweit vorhanden. Quellen relativ zu `ead4c33:src/docs/`, SVG unter `ead4c33:public/component-examples/`. Die frühere Demo-ID identifiziert eine historische Integration. Sie ist keine Vorgabe für das Zielpaket. Die Prüfaufgaben stammen aus der redaktionellen Sitemap.


## [5 · Accordion](../restore-handbook-presentations/sitemap.html#accordion)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `accordion.svg` · Mit Eingabe öffnen, Inhalt lesen, erneut schliessen und Fokus am Titel prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `accordion-multiple`<br>Einzeln oder parallel lesen | 1. Ein Panel offen<br>2. Mehrere Panels offen | `comparisons/navigation-layers-data.ts:821` |
| Zustände · `accordion-states`<br>Inhalte ein- und ausblenden | 1. Alle Sektionen geschlossen<br>2. Erste Sektion geöffnet<br>3. Tastaturfokus<br>4. Deaktiviert | `comparisons/navigation-layers-data.ts:842` |

## [6 · Alert](../restore-handbook-presentations/sitemap.html#alert)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `alert.svg` · Bei schmaler Breite prüfen, ob die Aussage ohne Symbol verständlich bleibt.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `alert-variants`<br>Hinweise gewichten | 1. Standard<br>2. Fehlerbetont<br>3. Ohne Symbol und Aktion | `comparisons/forms-feedback-data.ts:2001` |

## [7 · Alert Dialog](../restore-handbook-presentations/sitemap.html#alert-dialog)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `alert-dialog.svg` · Abbrechen mit Tastatur, Anfangsfokus und Fokusrückkehr prüfen. Keine echte Löschung.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `alert-dialog-sizes`<br>Standard oder kompakt | 1. Standard<br>2. Kompakt | `comparisons/navigation-layers-data.ts:1027` |
| Zustände · `alert-dialog-lifecycle`<br>Geschlossen und geöffnet | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1048` |

## [8 · Aspect Ratio](../restore-handbook-presentations/sitemap.html#aspect-ratio)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `aspect-ratio.svg` · Breite ändern und konstantes Verhältnis ohne Verzerrung prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `aspect-ratio-ratios`<br>Drei Bildformate | 1. 16:9<br>2. 1:1<br>3. 9:16 | `comparisons/data-content-data.ts:1675` |

## [9 · Attachment](../restore-handbook-presentations/sitemap.html#attachment)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `attachment.svg` · Langen Namen umbrechen lassen, Dateityp und Aktionsname bleiben zugeordnet.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `attachment-size`<br>Drei Dateizeilen | 1. Standard<br>2. Sehr kompakt<br>3. Kompakt | `comparisons/data-content-data.ts:2103` |
| Varianten · `attachment-orientation`<br>Zeile oder Bildkachel | 1. Horizontal<br>2. Vertikal | `comparisons/data-content-data.ts:2135` |
| Zustände · `attachment-states`<br>Dateistatus benennen | 1. Wird hochgeladen<br>2. Fehlgeschlagen<br>3. Bereit<br>4. Wird verarbeitet<br>5. Abgeschlossen | `comparisons/data-content-data.ts:2158` |

## [10 · Avatar](../restore-handbook-presentations/sitemap.html#avatar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `avatar.svg` · Bild und fehlende Bildquelle vergleichen, Initialen und Name bleiben lesbar.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `avatar-sizes`<br>Drei Bildgrössen | 1. 24 Pixel<br>2. 32 Pixel<br>3. 40 Pixel | `comparisons/data-content-data.ts:1545` |
| Varianten · `avatar-group`<br>Personengruppe | 1. Gruppe mit Anzahl | `comparisons/data-content-data.ts:1572` |
| Zustände · `avatar-loading`<br>Bild und Ersatzdarstellung | 1. Bild geladen<br>2. Bild fehlgeschlagen<br>3. Bild lädt | `comparisons/data-content-data.ts:1589` |

## [11 · Badge](../restore-handbook-presentations/sitemap.html#badge)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `badge.svg` · Varianten neben Text vergleichen und Status auch ohne Farbunterschied erkennen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `badge-variants`<br>Sechs Oberflächen | 1. Standard<br>2. Sekundär<br>3. Destruktiv<br>4. Mit Umrandung<br>5. Ohne Fläche<br>6. Textbetont | `comparisons/data-content-data.ts:1625` |

## [17 · Breadcrumb](../restore-handbook-presentations/sitemap.html#breadcrumb)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `breadcrumb.svg` · Übergeordnetes Ziel von der aktuellen Position unterscheiden und Rückweg prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `breadcrumb-composition`<br>Orientierung im Seitenpfad | 1. Vollständiger Pfad<br>2. Mit Auslassung | `comparisons/navigation-layers-data.ts:182` |
| Zustände · `breadcrumb-feedback`<br>Rückmeldung an Links | 1. Grundansicht<br>2. Tastaturfokus am Link<br>3. Zeiger über Link | `comparisons/navigation-layers-data.ts:203` |

## [18 · Bubble](../restore-handbook-presentations/sitemap.html#bubble)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `bubble.svg` · Bei Umbruch beide Beiträge der richtigen Seite zuordnen, auch ohne Farbe.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `bubble-variants`<br>Oberflächen direkt vergleichen | 1. Standard<br>2. Sekundär<br>3. Hellblau getönt<br>4. Mit Umrandung<br>5. Gedämpft<br>6. Ohne Fläche<br>7. Destruktiv | `comparisons/data-content-data.ts:1922` |
| Varianten · `bubble-alignment`<br>Nachricht ausrichten | 1. Am Anfang<br>2. Am Ende | `comparisons/data-content-data.ts:1980` |
| Varianten · `bubble-reactions`<br>Reaktion positionieren | 1. Oben · am Anfang<br>2. Unten · am Ende<br>3. Oben · am Ende<br>4. Unten · am Anfang | `comparisons/data-content-data.ts:2001` |

## [19 · Button](../restore-handbook-presentations/sitemap.html#button)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · kein SVG, eigener Button-Renderer · frühere Demo `spartan-button` · Primäre und sekundäre Aktion, Fokus, Varianten und frühere Benennungsprobe gemeinsam prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `button-variants`<br>Wie deutlich soll die Aktion hervortreten? | 1. Primär<br>2. Mit Umrandung<br>3. Sekundär<br>4. Zurückhaltend<br>5. Für Löschaktionen<br>6. Textaktion | `component-comparison-data.ts:50` |
| Varianten · `button-sizes`<br>Die passende Grösse wählen | 1. Sehr klein<br>2. Klein<br>3. Standard<br>4. Gross<br>5. Symbol · sehr klein<br>6. Symbol · klein<br>7. Symbol · Standard<br>8. Symbol · gross | `component-comparison-data.ts:51` |
| Zustände · `button-states`<br>Rückmeldung bei derselben Aktion | 1. Grundzustand<br>2. Hover<br>3. Tastaturfokus<br>4. Deaktiviert | `component-comparison-data.ts:53` |

## [20 · Button Group](../restore-handbook-presentations/sitemap.html#button-group)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `button-group.svg` · Einzelziele und gemeinsamen Rand prüfen. Eine dauerhafte Auswahl nur zeigen, wenn sie tatsächlich wechselt.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `button-group-variants`<br>Verwandte Aktionen gruppieren | 1. Horizontal · Standard<br>2. Vertikal<br>3. Horizontal · Textzusatz | `comparisons/forms-feedback-data.ts:1817` |
| Zustände · `button-group-states`<br>Fokus und gesperrte Aktionen | 1. Tastaturfokus<br>2. Aktionen deaktiviert | `comparisons/forms-feedback-data.ts:1878` |

## [21 · Calendar](../restore-handbook-presentations/sitemap.html#calendar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `calendar.svg` · Per Tastatur Tag und Monat wechseln und das ausgewählte Datum wiederfinden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `calendar-variants`<br>Einzeltermin, mehrere Termine oder Zeitraum | 1. Einzeltermin<br>2. Mehrere unabhängige Termine<br>3. Zusammenhängender Zeitraum | `comparisons/forms-feedback-data.ts:781` |
| Varianten · `calendar-options`<br>Dichte und Anzeigeoptionen | 1. Standard<br>2. Kompakt<br>3. Gross<br>4. Monat direkt wählen<br>5. Mit Kalenderwochen<br>6. Nur anzeigen | `comparisons/forms-feedback-data.ts:841` |
| Zustände · `calendar-states`<br>Gesperrt, fokussiert oder ausgeblendet | 1. Tag gesperrt<br>2. Tastaturfokus<br>3. Tag ausgeblendet | `comparisons/forms-feedback-data.ts:914` |

## [22 · Card](../restore-handbook-presentations/sitemap.html#card)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `card.svg` · Titel und Inhalt bei langen Texten prüfen, Bedienziele von der Fläche abgrenzen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `card-size`<br>Zwei Dichten | 1. Standard<br>2. Kompakt | `comparisons/data-content-data.ts:1450` |

## [25 · Carousel](../restore-handbook-presentations/sitemap.html#carousel)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `carousel.svg` · Vor und zurück navigieren, Grenzpositionen und Erreichbarkeit ohne Wischgeste prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `carousel-orientation`<br>Zwei Richtungen | 1. Horizontal<br>2. Vertikal | `comparisons/data-content-data.ts:1707` |
| Zustände · `carousel-boundaries`<br>Anfang und Ende | 1. Erste Folie<br>2. Letzte Folie<br>3. Mittlere Folie | `comparisons/data-content-data.ts:1730` |

## [27 · Chart](../restore-handbook-presentations/sitemap.html#chart)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart.svg` · Werte und zugehörige Bezeichnung bei schmaler Breite lesen. Abgrenzung zu Chart Bar begründen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-composition`<br>Diagramm mit Datenzugang | 1. Beispieldiagramm | `comparisons/data-content-data.ts:808` |
| Varianten · `chart-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:823` |
| Zustände · `chart-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:852` |

## [28 · Chart Area](../restore-handbook-presentations/sitemap.html#chart-area)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-area.svg` · Wert zu einem Zeitpunkt ablesen, Fläche von der Achse und anderen Reihen trennen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-area-composition`<br>Fläche unter dem Verlauf | 1. Beispieldiagramm | `comparisons/data-content-data.ts:888` |
| Varianten · `chart-area-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:903` |
| Zustände · `chart-area-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:932` |

## [29 · Chart Bar](../restore-handbook-presentations/sitemap.html#chart-bar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-bar.svg` · Zwei Kategorien an gemeinsamer Basis vergleichen und Einheiten prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-bar-composition`<br>Monate als Balken | 1. Beispieldiagramm | `comparisons/data-content-data.ts:968` |
| Varianten · `chart-bar-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:983` |
| Zustände · `chart-bar-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1012` |

## [30 · Chart Line](../restore-handbook-presentations/sitemap.html#chart-line)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-line.svg` · Änderung zwischen Zeitpunkten erkennen und Datenreihen verfolgen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-line-composition`<br>Verbundene Monatswerte | 1. Beispieldiagramm | `comparisons/data-content-data.ts:1048` |
| Varianten · `chart-line-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:1063` |
| Zustände · `chart-line-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1092` |

## [31 · Chart Pie](../restore-handbook-presentations/sitemap.html#chart-pie)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-pie.svg` · Segment einem Wert und einer Kategorie zuordnen, Alternative ohne Farbe prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-pie-composition`<br>Anteile im Kreis | 1. Beispieldiagramm | `comparisons/data-content-data.ts:1128` |
| Varianten · `chart-pie-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:1143` |
| Zustände · `chart-pie-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1172` |

## [32 · Chart Radar](../restore-handbook-presentations/sitemap.html#chart-radar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-radar.svg` · Zwei Achsen und deren Skala ohne abgeschnittene Beschriftung identifizieren.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-radar-composition`<br>Werte auf radialen Achsen | 1. Beispieldiagramm | `comparisons/data-content-data.ts:1208` |
| Varianten · `chart-radar-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:1223` |
| Zustände · `chart-radar-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1252` |

## [33 · Chart Radial](../restore-handbook-presentations/sitemap.html#chart-radial)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-radial.svg` · Bezugswert und Fortschritt verständlich ablesen, numerischen Wert unabhängig vom Bogen prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-radial-composition`<br>Konzentrische Bögen | 1. Beispieldiagramm | `comparisons/data-content-data.ts:1288` |
| Varianten · `chart-radial-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:1303` |
| Zustände · `chart-radial-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1332` |

## [34 · Chart Tooltip](../restore-handbook-presentations/sitemap.html#chart-tooltip)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `chart-tooltip.svg` · Datenpunkt wechseln, Zuordnung und Alternative zur Maus prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `chart-tooltip-composition`<br>Diagramm als Kontext | 1. Beispieldiagramm | `comparisons/data-content-data.ts:1368` |
| Varianten · `chart-tooltip-indicators`<br>Markierung im Datenhinweis | 1. Punkt<br>2. Linie<br>3. Gestrichelt | `comparisons/data-content-data.ts:1385` |
| Zustände · `chart-tooltip-data-states`<br>Datenrückmeldungen | 1. Keine Daten<br>2. Datenfehler<br>3. Daten vorhanden | `comparisons/data-content-data.ts:1414` |

## [35 · Checkbox](../restore-handbook-presentations/sitemap.html#checkbox)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `checkbox.svg` · frühere Demo `spartan-checkbox` · Leertaste ändert den Haken. Nach Tab bleibt die Auswahl sichtbar.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Zustände · `checkbox-states`<br>Auswahl und Rückmeldung | 1. Nicht gewählt<br>2. Gewählt<br>3. Gemischt<br>4. Fokus · gewählt<br>5. Fehler · nicht gewählt<br>6. Deaktiviert · gewählt | `component-comparison-data.ts:62` |

## [36 · Code Block](../restore-handbook-presentations/sitemap.html#code-block)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `code-block.svg` · Einrückung erhalten, lange Zeile innerhalb der Probe erreichbar halten.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `code-block-lines`<br>Zeilennummern | 1. Mit Zeilennummern<br>2. Ohne Nummern | `comparisons/data-content-data.ts:1792` |
| Varianten · `code-block-density`<br>Schriftgrösse | 1. Mit Zeilennummern<br>2. Kompakte Schrift | `comparisons/data-content-data.ts:1813` |
| Varianten · `code-block-surface`<br>Fehlerrand | 1. Mit Fehlerrand<br>2. Mit Zeilennummern | `comparisons/data-content-data.ts:1834` |
| Varianten · `code-block-wrap`<br>Lange Zeilen | 1. Mit Zeilenumbruch<br>2. Mit Zeilennummern | `comparisons/data-content-data.ts:1859` |
| Zustände · `code-block-copy`<br>Rückmeldung beim Kopieren | 1. Kopieren<br>2. Kopiert<br>3. Kopieren deaktiviert | `comparisons/data-content-data.ts:1886` |

## [37 · Collapsible](../restore-handbook-presentations/sitemap.html#collapsible)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `collapsible.svg` · Zweimal auslösen und Ansage des geöffneten und geschlossenen Zustands prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `collapsible-canonical`<br>Zusatzinformationen bei Bedarf | 1. Standardansicht | `comparisons/navigation-layers-data.ts:880` |
| Zustände · `collapsible-states`<br>Details ein- und ausblenden | 1. Geschlossen<br>2. Geöffnet<br>3. Tastaturfokus<br>4. Deaktiviert | `comparisons/navigation-layers-data.ts:896` |

## [38 · Combobox](../restore-handbook-presentations/sitemap.html#combobox)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `combobox.svg` · Filtern, per Tastatur wählen, erneut öffnen und ohne Änderung abbrechen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `combobox-variants`<br>Ein Ort oder mehrere | 1. Ein Abholort<br>2. Mehrere Abholorte | `comparisons/forms-feedback-data.ts:8` |
| Zustände · `combobox-states`<br>Suchen und Auswählen | 1. Nur hervorgehoben<br>2. Bestätigte Auswahl<br>3. Noch kein Ort gewählt<br>4. Bestätigt<br>5. Kein Treffer<br>6. Fehler<br>7. Schreibgeschützt<br>8. Deaktiviert | `comparisons/forms-feedback-data.ts:64` |

## [39 · Command](../restore-handbook-presentations/sitemap.html#command)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `command.svg` · Mit Teilbegriff filtern, aktiven Treffer und leere Liste prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `command-composition`<br>Suche auf der Seite oder im Dialog | 1. Auf der Seite<br>2. Dialogpalette | `comparisons/navigation-layers-data.ts:512` |
| Zustände · `command-query`<br>Suchergebnisse vergleichen | 1. Gefiltert · Export<br>2. Keine Treffer<br>3. Ohne Suchtext<br>4. Eingabefokus | `comparisons/navigation-layers-data.ts:533` |

## [41 · Context Menu](../restore-handbook-presentations/sitemap.html#context-menu)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `context-menu.svg` · Kontextmenü am selben Ziel per Zeiger und Tastatur öffnen, mit Escape verlassen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `context-menu-item-variants`<br>Aktionen oder Einstellungen | 1. Neutraler Befehl<br>2. Löschen hervorheben<br>3. Mehrfach- und Einzelauswahl | `comparisons/navigation-layers-data.ts:438` |
| Zustände · `context-menu-states`<br>Menü öffnen und auswählen | 1. Geschlossen<br>2. Geöffnet<br>3. Befehl hervorgehoben<br>4. Untermenü offen<br>5. Eintrag deaktiviert | `comparisons/navigation-layers-data.ts:469` |

## [44 · Data Table](../restore-handbook-presentations/sitemap.html#data-table)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `data-table.svg` · Sortierrichtung umkehren und Zugehörigkeit aller Zellen nach dem Wechsel prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `data-table-recipe`<br>Zahlungen im Überblick | 1. Rezept mit Datensätzen | `comparisons/data-content-data.ts:701` |
| Zustände · `data-table-models`<br>Sortierung und Auswahl | 1. Aufsteigend sortiert<br>2. Stabile Zeile gewählt<br>3. Gefiltertes Ergebnis leer<br>4. Statusspalte ausgeblendet<br>5. Datenfehler | `comparisons/data-content-data.ts:718` |

## [45 · Date Picker](../restore-handbook-presentations/sitemap.html#date-picker)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `date-picker.svg` · Datum übernehmen, erneut öffnen und per Escape ohne Wertverlust schliessen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `date-picker-variants`<br>Datum im Feld wählen | 1. Ohne Datum | `comparisons/forms-feedback-data.ts:977` |
| Zustände · `date-picker-states`<br>Datum und geöffnete Auswahl | 1. Datum gewählt<br>2. Kalender geöffnet<br>3. Deaktiviert | `comparisons/forms-feedback-data.ts:1027` |

## [54 · Dialog](../restore-handbook-presentations/sitemap.html#dialog)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `dialog.svg` · Anfangsfokus, Tabfolge, Schliessen und Rückkehr zum Auslöser prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `dialog-canonical`<br>Eine Aufgabe im Mittelpunkt | 1. Mit Schliessenaktion | `comparisons/navigation-layers-data.ts:988` |
| Zustände · `dialog-lifecycle`<br>Geschlossen und geöffnet | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1004` |

## [55 · Drawer](../restore-handbook-presentations/sitemap.html#drawer)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `drawer.svg` · Bei geringer Höhe bis zur letzten Aktion gelangen und ohne Wischen schliessen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `drawer-directions`<br>Von unten oder von der Seite | 1. Unten<br>2. Rechts<br>3. Oben<br>4. Links | `comparisons/navigation-layers-data.ts:1071` |
| Zustände · `drawer-lifecycle`<br>Geschlossen und geöffnet | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1107` |

## [56 · Dropdown Menu](../restore-handbook-presentations/sitemap.html#dropdown-menu)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `dropdown-menu.svg` · Mit Tastatur öffnen, Eintrag wechseln und zum Auslöser zurückkehren.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `dropdown-menu-item-variants`<br>Aktionen oder Einstellungen | 1. Neutraler Befehl<br>2. Löschen hervorheben<br>3. Mehrfach- und Einzelauswahl | `comparisons/navigation-layers-data.ts:364` |
| Zustände · `dropdown-menu-states`<br>Menü öffnen und auswählen | 1. Geschlossen<br>2. Geöffnet<br>3. Befehl hervorgehoben<br>4. Untermenü offen<br>5. Eintrag deaktiviert | `comparisons/navigation-layers-data.ts:395` |

## [57 · Empty](../restore-handbook-presentations/sitemap.html#empty)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `empty.svg` · Erklärung und nächsten Schritt von Fehler und gefilterter Nullmenge unterscheiden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `empty-variants`<br>Einen leeren Bereich erklären | 1. Mit Symbol<br>2. Ohne Symbol<br>3. Mit freier Bildfläche | `comparisons/forms-feedback-data.ts:2192` |

## [59 · Field](../restore-handbook-presentations/sitemap.html#field)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `field.svg` · Beschriftung, Hilfe und Eingabe visuell und über den zugänglichen Namen zuordnen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `field-variants`<br>Label und Eingabe anordnen | 1. Vertikal<br>2. Horizontal<br>3. Passt sich dem Platz an<br>4. Mit Gruppenüberschrift | `comparisons/forms-feedback-data.ts:1475` |
| Zustände · `field-states`<br>Fehler und Sperre trennen | 1. Ohne Fehlerrückmeldung<br>2. Fehler<br>3. Deaktiviert<br>4. Mehrere Korrekturhinweise | `comparisons/forms-feedback-data.ts:1549` |

## [64 · Hover Card](../restore-handbook-presentations/sitemap.html#hover-card)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `hover-card.svg` · Überfahren und Tastaturfokus vergleichen. Kerninformation bleibt ohne Hover erreichbar.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `hover-card-sides`<br>Linkziel kurz vorstellen | 1. Unten<br>2. Rechts<br>3. Oben<br>4. Links | `comparisons/navigation-layers-data.ts:1248` |
| Zustände · `hover-card-lifecycle`<br>Kontakt mit Vorschau | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1284` |

## [67 · Input](../restore-handbook-presentations/sitemap.html#input)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `input.svg` · frühere Demo `spartan-input` · Text eingeben, korrigieren, mit Tab verlassen und Wert sowie Label prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Zustände · `input-states`<br>Eingabe und Rückmeldung | 1. Leer<br>2. Ausgefüllt<br>3. Fokus · ausgefüllt<br>4. Fehler<br>5. Deaktiviert | `component-comparison-data.ts:55` |

## [68 · Input Group](../restore-handbook-presentations/sitemap.html#input-group)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `input-group.svg` · Präfix und editierbaren Anteil beim Tippen und Kopieren auseinanderhalten.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `input-group-variants`<br>Zusätze am Eingabefeld | 1. Zusatz vorn<br>2. Zusatz hinten<br>3. Zusatz oben<br>4. Zusatz unten<br>5. Textaktion<br>6. Kleine Symbolaktion<br>7. Symbolaktion | `comparisons/forms-feedback-data.ts:1331` |
| Zustände · `input-group-states`<br>Fokus, Fehler und Sperre | 1. Tastaturfokus<br>2. Ungültige Eingabe<br>3. Deaktiviert | `comparisons/forms-feedback-data.ts:1412` |

## [69 · Input OTP](../restore-handbook-presentations/sitemap.html#input-otp)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `input-otp.svg` · Gesamten Wert einfügen, einzelne Ziffer korrigieren und Reihenfolge prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `input-otp-variants`<br>Code in sechs Stellen | 1. Leer | `comparisons/forms-feedback-data.ts:1213` |
| Zustände · `input-otp-states`<br>Eingabe und Gültigkeit | 1. Teilweise ausgefüllt<br>2. Vollständig<br>3. Abgelaufen · Fehler<br>4. Deaktiviert | `comparisons/forms-feedback-data.ts:1263` |

## [71 · Item](../restore-handbook-presentations/sitemap.html#item)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `item.svg` · Titel, Ergänzung und Zeichen bei langen Namen in derselben Zeile oder Gruppe halten.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `item-variant`<br>Drei Oberflächen | 1. Standard<br>2. Mit Umrandung<br>3. Gedämpft | `comparisons/data-content-data.ts:1476` |
| Varianten · `item-size`<br>Drei Abstände | 1. Standard<br>2. Sehr kompakt<br>3. Kompakt | `comparisons/data-content-data.ts:1508` |

## [72 · Kbd](../restore-handbook-presentations/sitemap.html#kbd)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `kbd.svg` · Tastenfolge samt Wirkung lesen, reine Darstellung von wirksamem Shortcut unterscheiden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `kbd-variants`<br>Tastenkürzel lesbar zeigen | 1. Tastenkombination<br>2. Einzelne Taste<br>3. Langer Name | `comparisons/forms-feedback-data.ts:1936` |

## [74 · Label](../restore-handbook-presentations/sitemap.html#label)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `label.svg` · Beschriftung anklicken und Fokus im zugehörigen Feld prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `label-variants`<br>Ein Feld eindeutig benennen | 1. Verfügbar<br>2. Deaktiviert | `comparisons/forms-feedback-data.ts:1626` |

## [79 · Marker](../restore-handbook-presentations/sitemap.html#marker)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `marker.svg` · Erste neue Nachricht bei langem Verlauf erkennen und Markierung von einer Aktion unterscheiden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `marker-variants`<br>Hinweis und Trennlinien | 1. Ohne Linie<br>2. Zwischen Linien<br>3. Mit unterem Rand | `comparisons/data-content-data.ts:2206` |

## [80 · Menubar](../restore-handbook-presentations/sitemap.html#menubar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `menubar.svg` · Zwischen Menüs und Unterpunkten wechseln, Ende der Tastaturfolge prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `menubar-item-variants`<br>Aktionen oder Einstellungen | 1. Neutraler Befehl<br>2. Löschen hervorheben<br>3. Mehrfach- und Einzelauswahl | `comparisons/navigation-layers-data.ts:290` |
| Zustände · `menubar-states`<br>Menü öffnen und auswählen | 1. Geschlossen<br>2. Geöffnet<br>3. Befehl hervorgehoben<br>4. Untermenü offen<br>5. Eintrag deaktiviert | `comparisons/navigation-layers-data.ts:321` |

## [81 · Message](../restore-handbook-presentations/sitemap.html#message)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `message.svg` · Inhalt, Absender und Zusatzangaben bei Zeilenumbruch eindeutig verbinden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `message-align`<br>Eingehende und eigene Beiträge | 1. Eingehend<br>2. Eigener Beitrag | `component-comparison-data.ts:79` |

## [82 · Message Scroller](../restore-handbook-presentations/sitemap.html#message-scroller)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `message-scroller.svg` · Im Verlauf bis zum Ende scrollen, Eingabefeld und Seitenende bleiben erreichbar.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `message-scroller-composition`<br>Gesprächsverlauf | 1. Verlauf mit stabiler Reihenfolge | `comparisons/data-content-data.ts:2044` |
| Zustände · `message-scroller-positions`<br>Leseposition behalten | 1. Neueste Nachricht sichtbar<br>2. Ältere Nachrichten lesen<br>3. Position wird vorbereitet<br>4. Noch keine Nachrichten | `comparisons/data-content-data.ts:2061` |

## [83 · Native Select](../restore-handbook-presentations/sitemap.html#native-select)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `native-select.svg` · Rolle wechseln und bestätigen, Wert nach erneutem Fokus prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `native-select-variants`<br>Native Auswahl | 1. Native Einfachauswahl<br>2. Kompakt · sm<br>3. Mehrfachauswahl | `comparisons/forms-feedback-data.ts:281` |
| Zustände · `native-select-states`<br>Fokus, Fehler und Sperre | 1. Tastaturfokus<br>2. Ungültige Eingabe<br>3. Deaktiviert | `comparisons/forms-feedback-data.ts:342` |

## [84 · Navigation Menu](../restore-handbook-presentations/sitemap.html#navigation-menu)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `navigation-menu.svg` · Ziel öffnen und über Tastatur weitergehen, keine unerwartete Fokusfalle.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `navigation-composition`<br>Ziele mit kurzer Vorschau | 1. Standardansicht | `comparisons/navigation-layers-data.ts:236` |
| Zustände · `navigation-views`<br>Navigation öffnen | 1. Geschlossen<br>2. Offenes Element<br>3. Tastaturfokus<br>4. Auslöser deaktiviert | `comparisons/navigation-layers-data.ts:252` |

## [89 · Pagination](../restore-handbook-presentations/sitemap.html#pagination)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `pagination.svg` · Aktuelle Seite, Nachbarseiten und Grenzen unterscheiden. Echtes Ziel oder Simulation kennzeichnen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `pagination-canonical`<br>Aktuelle Seite erkennen | 1. Standardansicht | `comparisons/navigation-layers-data.ts:772` |
| Zustände · `pagination-boundary`<br>Anfang und Ende der Seitenfolge | 1. Erste Seite<br>2. Letzte Seite<br>3. Mittlere Seite | `comparisons/navigation-layers-data.ts:788` |

## [91 · Popover](../restore-handbook-presentations/sitemap.html#popover)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `popover.svg` · Öffnen, Inhalt erreichen, Escape und Rückkehr an den Auslöser prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `popover-sides`<br>Einstellungen am Auslöser | 1. Unten<br>2. Rechts<br>3. Oben<br>4. Links | `comparisons/navigation-layers-data.ts:1189` |
| Zustände · `popover-lifecycle`<br>Einstellungen öffnen | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1225` |

## [92 · Progress](../restore-handbook-presentations/sitemap.html#progress)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `progress.svg` · Textwert und Füllstand abgleichen, laufenden Vorgang vom Abschluss trennen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `progress-variants`<br>Bekannten Fortschritt anzeigen | 1. 40 % | `comparisons/forms-feedback-data.ts:2264` |
| Zustände · `progress-states`<br>Beginn, Abschluss und offene Dauer | 1. 0 %<br>2. 100 %<br>3. Fortschritt unbekannt | `comparisons/forms-feedback-data.ts:2314` |

## [94 · Questionnaire](../restore-handbook-presentations/sitemap.html#questionnaire)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `questionnaire.svg` · Antwort wählen und gewählten Zustand von einer endgültigen Übermittlung unterscheiden.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `questionnaire-variants`<br>Die passende Antwortform | 1. Eine Antwort<br>2. Mehrere Antworten<br>3. Texteingabe | `comparisons/forms-feedback-data.ts:1693` |
| Zustände · `questionnaire-states`<br>Antwort und Korrektur | 1. Beantwortet<br>2. Antwort fehlt<br>3. E-Mail fehlt oder ist ungültig | `comparisons/forms-feedback-data.ts:1754` |

## [95 · Radio Group](../restore-handbook-presentations/sitemap.html#radio-group)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `radio-group.svg` · Mit Pfeiltasten wechseln und prüfen, dass genau eine Option gewählt bleibt.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `radio-group-variants`<br>Eine Versandart wählen | 1. Standard gewählt | `comparisons/forms-feedback-data.ts:405` |
| Zustände · `radio-group-states`<br>Auswahl und Rückmeldung | 1. Express gewählt<br>2. Fehlerhinweis<br>3. Tastaturfokus<br>4. Schreibgeschützt<br>5. Deaktiviert | `comparisons/forms-feedback-data.ts:455` |

## [97 · Scroll-area](../restore-handbook-presentations/sitemap.html#scroll-area)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `scroll-area.svg` · Letztes Element per Tastatur erreichen und anschliessend die Seite weiterscrollen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `scroll-area-composition`<br>Begrenzten Platz nutzen | 1. Vertikal scrollen<br>2. Beide Achsen | `comparisons/navigation-layers-data.ts:934` |
| Zustände · `scroll-area-values`<br>Inhalt passt oder wird gescrollt | 1. Lange Liste<br>2. Inhalt passt<br>3. Fokus im Inhaltsbereich | `comparisons/navigation-layers-data.ts:955` |

## [101 · Select](../restore-handbook-presentations/sitemap.html#select)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `select.svg` · Öffnen, Auswahl übernehmen, zweiten Versuch abbrechen und erhaltenen Wert prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `select-variants`<br>Platzbedarf und Anzahl | 1. Standard<br>2. Kompakt · sm<br>3. Mehrere Versandarten | `comparisons/forms-feedback-data.ts:152` |
| Zustände · `select-states`<br>Auswahl und Bedienbarkeit | 1. Geschlossen<br>2. Option hervorgehoben<br>3. Schreibgeschützt<br>4. Deaktiviert | `comparisons/forms-feedback-data.ts:213` |

## [102 · Separator](../restore-handbook-presentations/sitemap.html#separator)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `separator.svg` · Bei Umbruch Gruppengrenze nachvollziehen, dekorative Linie erhält keinen Fokus.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `separator-orientation`<br>Horizontal oder vertikal | 1. Horizontal<br>2. Vertikal | `comparisons/data-content-data.ts:1766` |

## [103 · Sheet](../restore-handbook-presentations/sitemap.html#sheet)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `sheet.svg` · Bedienfolge und Schliessen bei schmalem Fenster ohne abgeschnittene Ziele prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `sheet-sides`<br>Aufgabe am Seitenrand | 1. Rechts<br>2. Unten<br>3. Oben<br>4. Links | `comparisons/navigation-layers-data.ts:1130` |
| Zustände · `sheet-lifecycle`<br>Geschlossen und geöffnet | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1166` |

## [104 · Sidebar](../restore-handbook-presentations/sitemap.html#sidebar)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `sidebar.svg` · Aktuelles Ziel, Navigation und Erreichbarkeit des letzten Eintrags prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `sidebar-variants`<br>Navigation und Seitenrahmen | 1. Angrenzend<br>2. Abgesetzt<br>3. Inhalt eingerückt | `comparisons/navigation-layers-data.ts:571` |
| Varianten · `sidebar-collapse`<br>Platz für den Inhalt schaffen | 1. Vollständig ausgeblendet<br>2. Nur Symbole<br>3. Dauerhaft geöffnet | `comparisons/navigation-layers-data.ts:600` |
| Varianten · `sidebar-menu-parts`<br>Dichte der Navigationsziele | 1. Standard · 32 px<br>2. Mit Kontur · 32 px<br>3. Kompakt · 28 px<br>4. Grosszügig · 48 px<br>5. Unterziel · klein<br>6. Unterziel · mittel | `comparisons/navigation-layers-data.ts:629` |
| Zustände · `sidebar-responsive`<br>Navigation auf kleinem Bildschirm | 1. Mobil · geschlossen<br>2. Mobil · Navigation geöffnet<br>3. Desktop · offen<br>4. Desktop · Iconansicht | `comparisons/navigation-layers-data.ts:675` |

## [106 · Skeleton](../restore-handbook-presentations/sitemap.html#skeleton)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `skeleton.svg` · Umrisse dem erwarteten Inhalt zuordnen, mit leerem Ergebnis vergleichen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `skeleton-variants`<br>Platz für kommende Inhalte halten | 1. Textzeile<br>2. Profilbild<br>3. Karte | `comparisons/forms-feedback-data.ts:2449` |

## [107 · Slider](../restore-handbook-presentations/sitemap.html#slider)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `slider.svg` · Mit Pfeilen ändern, Unter- und Obergrenze und zugänglichen Wert prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `slider-variants`<br>Wert oder Bereich | 1. Einzelwert · 40 %<br>2. Bereich · 20–80 %<br>3. Vertikal | `comparisons/forms-feedback-data.ts:657` |
| Zustände · `slider-states`<br>Fokus, Fehler und Sperre | 1. Tastaturfokus<br>2. Deaktiviert<br>3. Fehlerhinweis | `comparisons/forms-feedback-data.ts:718` |

## [108 · Spinner](../restore-handbook-presentations/sitemap.html#spinner)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `spinner.svg` · Bedeutung über Text erkennen, bei reduzierter Bewegung verständlich halten.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `spinner-variants`<br>Grösse zum Kontext wählen | 1. Klein<br>2. Standard<br>3. Gross<br>4. Sehr gross | `comparisons/forms-feedback-data.ts:2378` |

## [110 · Switch](../restore-handbook-presentations/sitemap.html#switch)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `switch.svg` · frühere Demo `spartan-switch` · Umschalten und zurück, stabilen Namen und geänderte Zustandsansage prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `switch-sizes`<br>Zwei Grössen | 1. Standard<br>2. Kompakt | `component-comparison-data.ts:70` |
| Zustände · `switch-states`<br>Eine Einstellung ein- oder ausschalten | 1. Aus<br>2. Ein<br>3. Fokus · ein<br>4. Deaktiviert · ein | `component-comparison-data.ts:73` |

## [111 · Table](../restore-handbook-presentations/sitemap.html#table)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `table.svg` · Eine Zeile über die zugehörigen Überschriften lesen, schmale Darstellung prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `table-anatomy`<br>Zeilen, Spalten und Summe | 1. Kanonische Zusammensetzung | `comparisons/data-content-data.ts:766` |
| Zustände · `table-caller-state`<br>Zeile hervorheben | 1. Ohne Hervorhebung<br>2. Erste Zeile hervorgehoben | `comparisons/data-content-data.ts:783` |

## [112 · Tabs](../restore-handbook-presentations/sitemap.html#tabs)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `tabs.svg` · Fokus und aktive Registerkarte verfolgen, jeweils richtigen Inhalt anzeigen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `tabs-variants`<br>Fläche oder Unterstreichung | 1. Standard<br>2. Unterstrichen | `comparisons/navigation-layers-data.ts:713` |
| Zustände · `tabs-values`<br>Bereich auswählen | 1. Übersicht ausgewählt<br>2. Details ausgewählt<br>3. Fokus auf Details<br>4. Deaktivierter Tab | `comparisons/navigation-layers-data.ts:734` |

## [113 · Textarea](../restore-handbook-presentations/sitemap.html#textarea)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `textarea.svg` · Zeilenumbruch, lange Eingabe und erreichbares Feldende prüfen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `textarea-variants`<br>Mehrzeilige Projektnotizen | 1. Ausgefüllt | `comparisons/forms-feedback-data.ts:1090` |
| Zustände · `textarea-states`<br>Inhalt und Rückmeldung | 1. Leer<br>2. Fehlerhinweis<br>3. Tastaturfokus<br>4. Schreibgeschützt<br>5. Deaktiviert | `comparisons/forms-feedback-data.ts:1140` |

## [115 · Toast](../restore-handbook-presentations/sitemap.html#toast)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `toast.svg` · Auslösen, Ergebnis lesen und Bedienfokus am Ausgangspunkt behalten.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `toast-variants`<br>Mit oder ohne Symbol | 1. Ohne Symbol<br>2. Erfolgssymbol | `comparisons/forms-feedback-data.ts:2073` |
| Zustände · `toast-states`<br>Mitteilungen zusammenfassen | 1. Stapel kompakt<br>2. Stapel aufgeklappt<br>3. Aktion deaktiviert | `comparisons/forms-feedback-data.ts:2129` |

## [116 · Toggle & Toggle Group](../restore-handbook-presentations/sitemap.html#toggle-group)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `toggle-group.svg` · Von Liste zur Alternative wechseln und gedrückten Zustand vom Fokus trennen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `toggle-group-variants`<br>Formatierungsleiste gestalten | 1. Einfachauswahl<br>2. Umrandet und verbunden<br>3. Kompakt · sm<br>4. Gross · lg | `comparisons/forms-feedback-data.ts:528` |
| Zustände · `toggle-group-states`<br>Werkzeuge aktivieren | 1. Ein Format aktiv<br>2. Zwei Formate aktiv<br>3. Tastaturfokus | `comparisons/forms-feedback-data.ts:594` |

## [117 · Tooltip](../restore-handbook-presentations/sitemap.html#tooltip)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `tooltip.svg` · Mit Fokus und Maus auslösen, Escape prüfen, Bedienelement behält seinen Namen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `tooltip-sides`<br>Kurze Hilfe am Ziel | 1. Oben<br>2. Unten<br>3. Rechts<br>4. Links | `comparisons/navigation-layers-data.ts:1307` |
| Zustände · `tooltip-lifecycle`<br>Mit und ohne Zusatzhilfe | 1. Geschlossen<br>2. Geöffnet | `comparisons/navigation-layers-data.ts:1343` |

## [118 · Trace](../restore-handbook-presentations/sitemap.html#trace)

V · Öffentliche Blöcke am 13.12.2026 · 9 × text, 1 × extensionExample · `trace.svg` · Reihenfolge und Zustand der Schritte auch bei längerem Inhalt nachvollziehen.

| Achse und Gruppe | Historische Einzelproben im Paket nachweisen | Git-Datei und Zeile |
|---|---|---|
| Varianten · `trace-composition`<br>Details einblenden | 1. Details geschlossen<br>2. Details offen | `comparisons/data-content-data.ts:2243` |
| Zustände · `trace-status`<br>Prüfstatus benennen | 1. Prüfung läuft<br>2. Prüfung fehlgeschlagen<br>3. Bericht prüfen<br>4. Prüfung ausstehend | `comparisons/data-content-data.ts:2266` |
