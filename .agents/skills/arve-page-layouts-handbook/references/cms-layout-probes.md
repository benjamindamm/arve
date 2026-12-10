# Layoutproben in Arve

`layoutSpecimen` stellt die räumliche Anordnung aus CMS-Daten dar. Der Block
gehört zum Zielsystem; Beispieltexte und Masse werden nicht aus shadcn übernommen.

## Rezept wählen und Bereiche befüllen

`arrangement` wählt eine Familie:

- `main-sidebar`: genau ein `main`, optional ein `aside`.
- `grid`: gleichrangige `card`-Bereiche; Spaltenzahl und Anzahl Einträge sind
  unabhängig. Vier Spalten bedeuten keine feste Zeilenzahl.
- `single`: ein `main` mit begrenzter Breite innerhalb des Containers.
- `sections`: `section`-Bereiche untereinander.

Optional ergänzen `header`, obere `navigation` und `footer` den Seitenrahmen.
`regions` steht in Lesereihenfolge: Kopf, Navigation, Hauptinhalt beziehungsweise
Karten/Abschnitte, Zusatzinfos, Abschluss. Jede Region hat `role`, `label` und
`content` für konkrete Inhalte; Kopf, Navigation und Abschluss dürfen nur einen
Titel tragen. `actionLabel` benennt eine vorgesehene Aktion als statischen Text.
Keine echte Navigation, Formularbedienung oder zusätzliche Geschäftsregel
vortäuschen. Eine Sidebar muss einen eigenen ergänzenden Inhalt haben.

`title`, `description`, `source` führen Thema, Einordnung und Herkunft.
`behavior` beschreibt bekannte Regeln zu Scrollen, Wachstum oder Fixierung.
Der Block führt Sticky, eigene Scrollbereiche oder Navigation nicht aus.

## Bekannte Geometrie eintragen

| Feld | Bedeutung |
| --- | --- |
| `containerMaxRem` | Maximale verfügbare Inhaltsbreite, nach Abzug externer Navigation |
| `gapRem` | Bereichsabstand der breiten Anordnung |
| `mainMinRem`, `sidebarRem` | Mindestplatz des Hauptinhalts und breite Sidebar bei `main-sidebar` |
| `singleMaxRem` | Begrenzung des Inhaltsbereichs bei `single` |
| `columns`, `narrowColumns` | Breite/schmale Spaltenzahl bei `grid`, jeweils ganze Zahlen |
| `breakpointRem` | Bekannte Umbruchgrenze der verfügbaren Inhaltsbreite |
| `narrowGapRem` | Bereichsabstand der schmalen Anordnung |
| `showNarrow` | Gegenüberstellung anzeigen; bei ungeklärtem Umbruch ausschalten |

Der Block kennt nur eine Grenze der verfügbaren Inhaltsbreite. Viewport-Breakpoints oder mehrere Zwischenstufen lassen sich damit nicht unverändert behaupten. Entweder eine passende Inhaltsregel dokumentieren und als lokale Entscheidung kennzeichnen oder eine andere Probe verwenden.

Die Masse sind relative Web-Werte. Native pt/dp benötigen ihren eigenen Bezug.
Eine Main+Sidebar-Grenze darf den benötigten Platz aus Hauptinhalt, Sidebar und
Trennung nicht unterschreiten. Spaltenzahl, Breiten und Umbruch nicht zur
Formularfüllung erfinden. Bei fehlenden Festlegungen eine begrenzte Probe ohne
schmalen Vergleich zeigen und die offene Entscheidung im Kapitel benennen.

Die breite Skizze bildet die relative Flächenverteilung ab. Die schmale ordnet
dieselben Regionen gemäss Rezept untereinander beziehungsweise in weniger
Spalten an. Es sind beschriftete Schemata, keine 1:1-CSS-Vorschauen. Auf kleinen
Bildschirmen zeigt das breite Schema bei einer Gegenüberstellung nur die
Bereichsnamen; die vollständigen Inhalte bleiben in der schmalen Ansicht.
Ein breites Mehrspaltenschema ohne definierten schmalen Vergleich kann lokal
scrollen. Dies ist keine Behauptung einer produktiven mobilen Umsetzung.

## Gegenprobe

Prüfe die räumliche Entscheidung am selben Inhalt: Hauptaktion und Ergänzung
klar zugeordnet? Reihenfolge schlüssig? Fehlende optionale Sidebar entfernt?
Wachsen lange Inhalte ohne Überlagerung? Breite und schmale Beschriftungen samt
Beispielinhalt lesbar? Keine zusätzliche Technikliste vor die sichtbare Probe
setzen. Werte stehen beim Schema, Herleitung und besondere Grenzen bei Bedarf
darunter. Die allgemeinen Vorlagenfelder müssen diese Angaben nicht wiederholen.

MCP liefert alle Bereiche, Inhalte, Aktionen und Masse unabhängig von der
grafischen Skalierung. Werte sind aufgelöst, nicht automatisch an Tokens oder
andere Proben gebunden. Änderungen an den Grundlagen mit betroffenen Layouts
bewusst abgleichen. Schematische Prüfung und echte Produktprüfung getrennt halten.
