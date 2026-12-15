# Arve Studio · Technischer Pilot vom 15. Dezember 2026

**Entscheid** Der lokale Pilot ist für die Erprobung mit Beispielinhalten bereit. Für den Kundenbetrieb fehlen die gemeinsame Betriebsentscheidung und die Abnahme mit Designerinnen und Designern. Es gab keine Umschaltung, Veröffentlichung, Datenbankmigration oder Übernahme bestehender Freigaben.

[Lokale Demo und Einrichtung](../../../storybook/studio/README.md) · [Redaktionsanleitung](../../../docs/arve-handbuch/studio.md) · [Format für externe Beiträge](../../../storybook/studio/format.md) · [Betrieb](../../../storybook/studio/betrieb.md) · [Aufgaben](tasks.md)

## Geprüfter Ablauf

Die Redaktion öffnet den Entwurf „Button“ am gewählten Abschnitt, vergleicht Text und Beispiel, behält das bisherige Bild und prüft das Ergebnis. Die erste Seitenfreigabe lässt die zweite Seite offen. Erst **Übernehmen** verändert das verwaltete Ziel. Ohne bestätigte Auslieferung endet der Vorgang bei **Übernommen**. Der [Browserdurchlauf](../../../storybook/studio/tests/browser.mjs) prüft das mit einer isolierten Kopie der shadcn-Referenz. Der [Teamtest](../../../storybook/studio/tests/team.mjs) wiederholt die Übergabe mit drei getrennten Konten in beiden Speicherarten.

Die folgenden Nachweise beziehen sich auf die [Abnahmefälle](acceptance.md). Die benannten Tests liegen unter [storybook/studio/tests](../../../storybook/studio/tests/).

| Fall | Ausgeführte Prüfung und Ergebnis |
| --- | --- |
| A · Bekannte Redaktion | `legacy.mjs` lädt die bisherigen React-Komponenten mit nachgebildeten Antworten. In Studio prüfen `browser.mjs` und `portal.mjs` den Hin- und Rückweg, private Notizen, Gespräch, 4-px-Rahmen, Farben, Text und Navigationspunkte in allen fünf Zuständen. Bei „Geprüft“ bleibt das Label. |
| B · Dateitreue | `merge.test.mjs` prüft 116 Seiten byteweise, Einfügen und Entfernen des Freigabekopfs, Kommentare, Leerzeilen und CRLF. `structure.test.mjs` prüft Fehlerfälle, Umbenennen, Weiterleitungen, Verschieben, Kopien und Löschungen. `admin.test.mjs` migriert in eine neue Kopie. |
| C · Privater Entwurf | `service.test.mjs` und `rehearsal.test.mjs` prüfen unvollständige Quellen, denselben Bildnamen mit geändertem Inhalt, eine geteilte Verwendung, neue Stände während des Vergleichs und Neustart. Der letzte vollständige Stand bleibt erhalten. |
| D · Mehrere Systeme | `team.mjs` prüft zwei Referenzen mit derselben lokalen Story-ID. `stories.test.mjs` trennt Ausprobieren von dauerhaftem Verknüpfen. `systems.mjs` legt neben shadcn ein leeres System und eines aus Profil an und öffnet beide Builds in nativem Storybook. |
| E · Zusammenarbeit | `merge.test.mjs`, `structure.test.mjs` und `rehearsal.test.mjs` prüfen unabhängige Beiträge, überlappende Beschriftungen, eine extern gelieferte dritte Variante, veraltete Entscheidungen, Löschung gegen Bearbeitung und gesperrte Quellen. |
| F · Sichtbarkeit | `http.test.mjs` prüft Rollen, Systeme, Entwurfszugriff, Medien, Sitzungsentzug und Cache-Regeln. `privacy.mjs` durchsucht 140 Dateien des Testexports, von Storybook und Portal. Der freigegebene Text ist enthalten. Die Marker für abgelehnten Text, Bild, Gespräch und persönliche Notiz fehlen. Kein Studio-MCP angeschlossen. |
| G · Freigabe | `service.test.mjs`, `stories.test.mjs` und `integrations.test.mjs` prüfen Erstfreigabe ohne Textänderung, kopierte Nachweise und geänderte Bilder, Beispiele, Darstellung und Renderer. `privacy.mjs` weist die Exportsperre bei veralteter Freigabe nach. |
| H · Übernahme | `service.test.mjs` prüft konkurrierende Zielstände, Abbruch beim Wechsel, verlorene Bestätigung und Wiederholung. Das verwaltete Dateiziel wechselt über `current`. Unkoordinierte Zielordner erlauben nur den Vergleich. |
| I · Dateien allein | `core.mjs` baut die Kernoberfläche und führt neun Dienst- und HTTP-Tests mit `PATH=/dev/null` aus. Ein Lauf erfolgte mit physisch entferntem optionalem Paket. `service.test.mjs` prüft fehlende Basis, zweite Person und Wiederaufnahme. |
| J · Bedienung | Tastatur, Fokus, Escape, zugängliche Namen im Chromium-Baum, Touch-Emulation und Ansichten zwischen 320 und 1440 CSS-Pixeln geprüft. Zwölf Ansichten ohne gemeldete Verstösse der gewählten axe-Regeln. Die Praxisprüfung bleibt offen. |
| K · Synchronisation | `git.test.mjs` verwendet echte lokale Git-Repositories. Geprüft sind konkurrierende Bearbeitung, erwartete Revisionen, wiederholtes Speichern, verlorene Rückmeldung, unterbrochener Dienst, fehlende Verbindung und isolierte Git-Aufrufe. Ein isolierter Git-Merge meldete einen Inhaltskonflikt. Nach Abbruch des Git-Merges konnte Studio die drei Fassungen vergleichen und die gewählte Variante übernehmen. Weitere Tests prüfen das Löschen unmittelbar vor dem Push und einen während der direkten Übernahme fortgeschriebenen Entwurf. |
| L · Externe Arbeit | `git.test.mjs` prüft eine separate Teilauswahl aus demselben Commit, Schutz von Quellbranch und Arbeitskopie sowie Wiederherstellung eines einzelnen Abschnitts. `integrations.test.mjs` prüft die externe Schliessung. |
| M · Adapterwechsel | `maintenance.test.mjs` wechselt von Dateien zu Git und zurück mit offenen Fragen, Entscheidungen und Personen. Veränderte Empfänger, unzulässige Zuordnung und ein zweiter Schreiber werden abgewiesen. |
| N · Externe Prüfung | `integrations.test.mjs` und `git.test.mjs` prüfen den Anbieteradapter mit lokalem HTTP-Testdienst, gemischten Beiträgen, Berechtigungen, wiederholtem Statusabruf und verändertem Ziel. Ein abweichender Gesamtbaum zählt nicht als bestätigt. Echte Anbieterabnahme offen. |
| O · Auslieferung | `integrations.test.mjs` prüft den getrennten Auslieferungsadapter gegen einen Testdienst. Fehler, alte aktive Ausgabe, Wiederholung ohne zweite Integration, fehlende Bestätigung und abweichender Commit sind abgedeckt. Der Produktionsdienst des Kunden ist offen. |
| P · Betrieb | `maintenance.test.mjs` prüft Sicherung, Rücksicherung, Ablauf, private Eingaben, aktuelle Rechte und Schreibsperren. `http.test.mjs` prüft die Dienstgrenzen. Messungen und Suche stehen unten. |
| Q · Optionaler Editor | `editor.test.mjs`, `browser.mjs` und `team.mjs` prüfen Text, Link, Rückgängig und Wiederholen, Bildauswahl, Upload, ungültige Dateien, Ersetzen, Lösen und Schutz weiterer Verwendungen. Nach Abschalten des Editors bleibt die Prüfung möglich. Beide Builds haben dieselbe Vorschauversion. |

## Suche und lokale Laufzeiten

`search.test.mjs` findet für zehn von zehn hinterlegten Alltagsfragen das erwartete Ziel unter den ersten drei Treffern. Der Test gilt für Arves Abschnittssuche. Die eingebaute Suche des Storybook-Managers bleibt unverändert.

Gemessen in Chromium über die lokale HTTP-Verbindung auf Linux mit Node 26.15.0 und Git 2.56.1. Das Testsystem enthält elf Seiten, daneben steht die shadcn-Bibliothek. Arbeitsdateien und Git-Remote liegen im lokalen temporären Dateisystem. Werte aus einem vollständigen Lauf von `test:studio:team`, jeweils 95. Perzentil in Millisekunden.

| Speicher | Eingabe | Seitenwechsel | Quellen aktualisieren | Bestätigte Notiz |
| --- | ---: | ---: | ---: | ---: |
| Dateien | 11 | 218 | 19 | 14 |
| Git | 10 | 175 | 77 | 14 |

Die Eingabe misst einzelne Texteingaben über Playwright. Pro Modus wurden 20 Wechsel zwischen zwei Kapiteln bis zum gerenderten Artikel und der wieder bedienbaren Oberfläche sowie je 20 Aktualisierungen und Notizspeicherungen gemessen. Beim Speichern zählt die erfolgreiche HTTP-Antwort des Dienstes. Das ist kein Messwert für einen Git-Push, einen kompletten Beispielaufbau oder ein Kundennetz. Abgewiesene Schreibvorgänge, Verbindungsabbrüche und Wiederholungen sind separate Funktionstests.

## Reproduzieren

Im Projektstamm prüft `npm run check:editorial` die bestehende Redaktion mit 55 erfolgreichen Tests. Für den neuen Piloten gilt die [Installation](../../../storybook/studio/README.md) mit optionalem Editor und lokalem Playwright-Chromium. Die folgenden Befehle laufen in `storybook/`.

```sh
npm test
npm run build
npm run test:build
npm run build:integration
npm run test:arve
npm run test:studio:all
npm run test:pages
npm run test:scenarios
npm run test:interactions
```

- Der vollständige Durchlauf von `npm run test:studio:all` war erfolgreich. Die 56 Studio-Tests enthalten auch die neun Tests des gesonderten Kerndurchlaufs. Hinzu kommen neun Storybook-Tests. Die Browser- und Exportprüfungen laufen zusätzlich. Die Editor- und Kernoberfläche wurden separat gebaut.
- Storybook 11.0.6 mit 116 Docs, 144 Stories, 136 Pfaden, 90 externen URLs, 208 Paketverwendungen, drei HTML-Proben und 914 Dateiprüfsummen. Alle 211 eingebetteten Beispiele auf den 116 Seiten geladen. Bei 144 Vergleichen der Startansicht gab es keine Abweichung. Der Interaktionstest hat 96 Stories erfolgreich durchlaufen. Das Portal hat 33 globale Markdown-Seiten und sieben Übungen bei 320 Pixeln durchlaufen.
- Den nativen Browserdurchlauf aus `tests/browser.mjs` wegen der bereits laufenden Vorschau mit temporären Hosts und Portersetzungen von 6106–6108 auf 6906–6908 durchgeführt. Direkte Ansichten, Host, Composition mit gleicher ID, Referenzausfall, Anker, Dialoge und Rückkehr geprüft. In der laufenden Portalvorschau auf Port 6206 führte „Änderungen prüfen“ vom Abschnitt „Aufbau“ der Button-Seite ins Studio auf Port 6406 und zum selben Abschnitt des Originals zurück. Auch der direkte Einstieg, der optionale Editor und die Anleitung waren erreichbar. In der sauberen Kopie lief derselbe Browserdurchlauf zusätzlich mit den regulären Ports 6106–6108.
- Die Builds melden Grössenwarnungen für einzelne JavaScript-Bundles und Hinweise zu Modul-Direktiven. Diese Warnungen verhindern den Build nicht. Die lokalen Messungen sind keine Lastprüfung.

## Erneute Prüfung für 0.8.0

Der geprüfte Dateibaum wurde mit `git checkout-index` in ein leeres Verzeichnis exportiert. Dort liefen die Storybook-Installation, die Builds, die Kernprüfung ohne installiertes Editorpaket sowie die Prüfungen mit Editor ohne Abhängigkeiten der Payload-Anwendung. Der Portaltest baut seinen eigenen Host, damit er ohne einen früheren Testlauf funktioniert. Der [Workflow](../../../.github/workflows/storybook.yml) prüft den neuen Arbeitsablauf für Beiträge und für den Hauptbranch.

Im Projektstamm bestanden TypeScript, Versionsprüfung, Systemunabhängigkeit, Produktgrenzen, Redaktions- und MCP-Unit-Tests. Die ältere Payload-Kompatibilitätsprüfung auf GitHub braucht zusätzlich eine [abgenommene Referenz](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/deployment/editorial-updates.md). Beim Review war die Repository-Variable `ARVE_EDITORIAL_REFERENCE` nicht eingerichtet. Die lokale Pilotprüfung ersetzt diesen Nachweis nicht.

## Ausstehende Abnahme

- **4.1, 4.8 und 5.6** bleiben wegen Fall J offen. Die Bedienung mit einem echten Screenreader, Browserzoom und physischem Touchgerät sowie ein Aufgabenlauf mit fünf Designerinnen und Designern stehen aus. Ziel sind mindestens vier erfolgreiche Durchläufe ohne Hilfestellung. Die Emulation mit höherer Pixeldichte und die automatisierte Strukturprüfung decken diese Fragen nur teilweise ab.
- **6.1** bleibt offen. Mit dem Pilotkunden Anmeldedienst, Rollen, zulässiges Dateisystem, Sicherung, Löschfristen sowie bei Bedarf Anbieterrechte und Auslieferungsnachweis festlegen. Vor der ersten echten Übernahme Zugriffsentzug, Wiederanlauf und Schutzregeln in dieser Umgebung abnehmen. Die Testdienste belegen das Protokoll von 6.2 und 6.3.
- Für öffentliche Ausgaben die bestätigte Quelle über `check` und `export` vorbereiten. Ein direkt auf beliebige Dateien angesetztes Storybook kann geschützte Freigaben nicht verifizieren. Der bisherige Payload-Betrieb bleibt unabhängig.

## OpenSpec

`openspec status --change add-arve-studio` meldet vier vollständige Planungsartefakte. `openspec validate add-arve-studio --strict --no-interactive` besteht. 36 der 40 Aufgaben sind für den technischen Piloten abgehakt.

Die Formatprüfung der Studio-Oberfläche und des Studio-Dienstes sowie `git diff --check` bestehen. Die Prüfung lokaler Markdown-Verweise umfasste die Einstiegsseiten, Handbücher, Skills und OpenSpec. Sie kontrolliert Dateiziele. Anker und externe URLs sind davon ausgenommen.

Bei `openspec validate --all --strict --no-interactive` bestehen in der sauberen Kopie für 0.8.0 insgesamt 17 von 20 Changes. Die unveränderten Entwürfe `arve-product-ui`, `canonical-page-structure` und `page-contract-assets` scheitern im strikten Modus an Anforderungstexten über 500 Zeichen. Sie gehören nicht zu dieser Änderung.
