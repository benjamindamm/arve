# Originalkomponenten im shadcn-Beispielcontainer

Der [lokale Referenzstart](../../../docs/deployment/docker.md#shadcn-lokal-mit-allen-beispielen-starten) baut alle benötigten Fassungen über das [Reference.Dockerfile](../Reference.Dockerfile). Von den 68 Einträgen verwenden Button, Input, Checkbox und Select die [Version 2.1.0](../../../extension-packages/dev.arve.shadcn-examples/2.1.0/manifest.json) mit direkten Vergleichen. Die übrigen 64 verwenden Version 2.0.0.

Für den separaten Entwicklungsbetrieb mit `compose.shadcn-registry.yaml` baust du das Ladebeispiel in `examples/loading-patterns` mit `npm ci && ARVE_EXAMPLE_BASE=/loading/1.0.0/ npm run build` und kopierst den Inhalt von `dist/` nach `examples/shadcn-examples/dist/loading/1.0.0/`.

Die Grundfassung verwendet [dev.arve.shadcn-examples 2.0.0](../../../extension-packages/dev.arve.shadcn-examples/2.0.0/manifest.json). Seine 68 Einträge ergänzen den [Accordion-Piloten](../../shadcn-accordion/README.md), der weiterhin eine eigene Paketbindung hat. Alle Szenarien laufen mit lokalen Beispieldaten. Eine abgeschlossene Anmeldung, eine Speicherung auf dem Server oder ein Datei-Upload werden nicht ausgelöst.

## Herkunft der Live-Proben

[prepare.mjs](prepare.mjs) liest die Revision `30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90` aus dem versionierten shadcn-Export. Der Schritt bereitet den Build-Kontext unter `.bound/` vor. Die Einträge importieren die Registry-Module aus `apps/v4/registry/bases/base/ui`. Klassen, Inter und Tokens stammen aus derselben Revision. Der Container stellt die Hilfsfunktion `cn`, Lucide-Symbole und die installierten Laufzeitbibliotheken bereit. Die Beispiele definieren die Inhalte, die fachlichen Zustände und die Anordnung.

| Seiten | Umsetzung |
| --- | --- |
| Calendar, Date Picker | Calendar mit React DayPicker, beim Date Picker in einem Popover. Die exportierte Funktion CalendarDayButton erzeugt eine Referenz und ruft focus auf. Der Build verbindet sie mit dem Button. Der Export bleibt unverändert. |
| Chart und sieben Diagrammseiten | ChartContainer und ChartTooltip mit Recharts. Die Diagramme verwenden die Daten des jeweiligen Handbuchbeispiels. Die begleitenden Werte stehen in einer Table. |
| Data Table | Das Rezept der gebundenen Dokumentation kombiniert Table mit TanStack Table 9.3.1. Das npm-Alias tanstack-v9 hält die ältere Abhängigkeit der ersten Containerfassung getrennt. |
| Message Scroller und Questionnaire | Registry-Komponenten mit den offiziellen Primitiven aus @shadcn/react. |
| Toggle Group | ToggleGroup für die kombinierbaren Formate, Toggle für die unabhängige Aktion. |

Die übrigen Live-Proben verwenden das jeweils gleichnamige Registry-Modul. Die [Zuordnung](review.md) führt die 68 Beispiele einzeln auf. Die zusätzlichen, als statisch beschrifteten Vergleichsgruppen stammen aus den archivierten Referenzansichten. Der Build übernimmt nur den Bereich ab der ersten Vergleichsgruppe. Er lädt weder das frühere Anwendungsskript noch dessen Live-Probe.

## Lokal bauen

Aus dem Arve-Arbeitsverzeichnis mit Node und Docker Compose ausführen.

```sh
npm --prefix examples/shadcn-examples ci
npm --prefix examples/shadcn-examples run build:comparisons
docker compose -f compose.examples.yaml -f compose.shadcn-registry.yaml up -d --build shadcn-examples
```

Die Manifest-URLs verwenden `http://127.0.0.1:3022/2.0.0/index.html?entry=button` und die entsprechenden weiteren Einträge. Der Beispielhost muss aus dem Browser erreichbar sein. Für BrowserNeo ist ein Relay zum selben Port im Browsernetz eingerichtet. Der eingebettete Host erlaubt die lokale Arve-Origin über ARVE_EXAMPLE_FRAME_ANCESTOR. Das Manifest im gemounteten Paketverzeichnis und die Entwurfsbindungen im CMS sind getrennte Schritte. Der Build allein schreibt keine CMS-Daten.

Der Standardbuild ohne die zweite Compose-Datei erzeugt weiterhin Version 1.0.0. Die Compose-Erweiterung liefert 2.0.0 aus dem Image und bindet das gebaute Verzeichnis dist/2.1.0 schreibgeschützt ein.

## Bedienbare Vergleiche in 2.1.0

Für Button, Checkbox, Input und Select rendert der Einstieg registry/pilot die bisherige Live-Probe und die Vergleiche mit denselben Registry-Modulen. Der erste Vergleich ist geöffnet. Hover und Tastaturfokus entstehen durch Bedienung. Die übrigen 64 Einträge bleiben auf 2.0.0. Die vier neuen Bindungen gelten nur für Entwürfe. Veröffentlichte Fassungen und Seed bleiben unverändert.

## Prüfung

```sh
node examples/shadcn-examples/registry/check.cjs
node examples/shadcn-examples/registry/check-frames.cjs
node examples/shadcn-examples/registry/pilot/check.cjs
ARVE_COMPARISONS=1 node examples/shadcn-examples/registry/check-frames.cjs
node --import tsx --test src/modules/extension-validation.test.ts src/modules/example-resolution.test.ts
```

Die Browsertests benötigen ein auflösbares Playwright-Modul und Chromium. Optional geben CHROMIUM_PATH und EXAMPLE_URL das Browserprogramm und die Origin an. Die Prüfung liest die vom Bundler erzeugte Datei registry.json, prüft die erwarteten Module, untersucht die Live-Probe separat von den Vergleichsgruppen und prüft pro Eintrag die Darstellung bei 540 und 290 CSS-Pixeln sowie einen fachlichen Fall. Einzelne Einträge können als Argumente angegeben werden.

Für die redaktionelle Prüfung in Arve unter «Änderungen» das System shadcn und das Kapitel Komponenten auswählen. Unter «Nebeneinander» die eingebettete Probe im Entwurf öffnen. Eine funktionierende Einbettung bestätigt den technischen Austausch zwischen Rahmen und Probe. Eine vollständige Prüfung der Barrierefreiheit und die redaktionelle Freigabe stehen separat an.

Der Rahmentest öffnet einen isolierten Browserkontext auf der lokalen Arve-Origin und lädt die Manifest-URLs in einen 362 Pixel breiten Rahmen mit denselben Sandbox-Rechten wie Arve. Er kontrolliert den Höhenaustausch beim Laden, Aufklappen und Schliessen. Dazu muss die CMS-Origin erreichbar sein. Die Prüfung verwendet keine Redaktionssitzung.

## Interaktion im Handbuch

Die fünf Proben in `registry/interaction` verwenden die Originalkomponenten der Registry. Der Build `npm run build:interaction` im Beispielordner erzeugt `dist/interaction/1.1.4`. Der Ordner `site-interaction-1.1.4` enthält dieselben Dateien für den statischen Betrieb. Das [Manifest](../../../extension-packages/dev.arve.shadcn-interaction/1.1.4/manifest.json) ordnet jedem Einstieg eine Probe zu. Bereits eingebundene Fassungen bleiben unter ihrer bisherigen Adresse erhalten.

Im hellen Beispiel haben Textfelder, die leeren Kreise und Kästchen sowie die umrandeten Tasten eine lokale Kontur in `#737373`. Sie hebt sich mit 4,74 zu 1 vom weissen Grund ab. Die Auswahl bleibt am Punkt oder Häkchen erkennbar. Für den Tastaturfokus kommt ein getrennter Ring hinzu. Bei erzwungenen Farben verwendet das Beispiel die Systemfarben.

Mit `EXAMPLE_ORIGIN=http://127.0.0.1:3022 node registry/interaction/check.cjs` lassen sich alle fünf Proben bei 290, 532 und 780 Pixeln Breite prüfen. Beim Bearbeiten des Namens muss der Fokus auch bei einer Eingabe aus Leerzeichen sichtbar bleiben. Die Eingabe verweist dann auf den Fehlertext. Nach der Korrektur entfällt dieser Verweis. Beim Tabben führt der Weg vom Eingabefeld über «Abbrechen» und «Übernehmen» wieder ins Feld.
