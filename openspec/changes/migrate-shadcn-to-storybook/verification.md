# Abnahme des shadcn-Handbuchs in Storybook

Stand 15. Dezember 2026 auf `codex/shadcn-storybook`. [Start und Betrieb](../../../storybook/README.md) · [Aufgaben](tasks.md) · [Bestand vor der Migration](analysis.md)

## Grundlage und Abgrenzung

Ausgangspunkt ist der Repository-Stand `f29884c56da39d8343e4f6804bb189428eeb987b`. Der [Snapshot](../../../scripts/content/handbook-snapshot.json) hat die SHA-256-Prüfsumme `ac0e74689c33f8043fa49d027c511605241dde0a346014ca77264f9a39625668`. Die Übernahme liest die veröffentlichten shadcn-Seiten, die zugehörigen veröffentlichten Implementierungen, verwendete Kategorien und ausgewählte öffentliche Felder. Es gab keinen schreibenden Zugriff auf die Redaktion und keine Änderung der bisherigen Veröffentlichung.

Die [116 Markdown-Dateien](../../../storybook/systems/shadcn/content/index.md) sind die Arbeitsgrundlage des Storybooks. Die [Herkunftsliste](../../../storybook/systems/shadcn/content/MIGRATION.md) nennt pro Seite Quelldatei, Blockanzahl und ausgelassene Kennungen. Ein erneuter Vergleich mit `npm run migrate` ergab am Übernahmetag keine Abweichungen. Die Git-Quelle kann sich ab diesem Stand unabhängig von Payload entwickeln.

| Seitentyp | Eingänge | Docs | Paketverwendungen |
| --- | ---: | ---: | ---: |
| Übersicht | 4 | 4 | 2 |
| Grundlage | 9 | 9 | 26 |
| Layout | 26 | 23 | 19 |
| UX-Pattern | 5 | 5 | 8 |
| Komponente | 69 | 69 | 144 |
| Leitfaden | 6 | 6 | 9 |
| Gesamt | 119 | 116 | 208 |

- Die 116 Seiten enthalten 1 254 Quellblöcke. Bei den 69 Komponenten haben die kanonischen Abschnittstexte Vorrang vor 621 älteren Textblöcken. Weitere 18 Blöcke markieren die frühere Layoutdarstellung. 615 Blöcke bleiben als Text oder strukturierte Proben erhalten. Die drei gesonderten Weiterleitungseinträge erzeugen keine zweite Docs-Seite.
- Die Kapitel Grundlagen, Layouts, Datenvisualisierung, UX-Patterns und Komponenten behalten Elternbezüge, Reihenfolge und Übersichten. Die effektiven Skill-Bindungen stammen 94-mal vom Kapitel, viermal aus einer eigenen Auswahl und zweimal vom Seitentyp. Für 16 Seiten ergab die ursprüngliche Auflösung keinen Skill.
- Sieben Seiten nennen ausdrücklich eine versionierte Darstellung. Die übrigen Seiten verwenden ihre Struktur und Blockdaten. Enthalten sind unter anderem 14 Karten, acht Grundlagenstudien, sechs Layoutproben, vier Layoutskizzen, 41 Ablaufstudien einschliesslich 28 gruppierter Beobachtungen, sechs Farbpaletten, fünf Kontrastvergleiche, drei Bewegungsproben und fünf Abstandsproben.
- Die Katalogminiaturen und viele Darstellungen verwenden bestehende React-Komponenten. Die Vorschaubilder der Grundlagenkarten und die Diagrammgrafiken wurden aus den bisherigen Seiten in separat importierbare Module verschoben. Der Katalog ist nach Aufgaben gegliedert. Der Storybook-Manager und seine Suche bleiben unverändert. Die alte Portalnavigation, eigene Suchfilter und Redaktionsfunktionen werden nicht mitgeliefert.
- Die Links im Bereich „Weiterarbeiten“ stammen aus den bisherigen Aufgabenbezügen der Komponenten. Die [Navigationsdaten](../../../storybook/systems/shadcn/content/navigation.yaml) führen acht Komponenten direkt zu Formularen oder Filtern. Die übrigen führen zur Pattern-Übersicht. 14 kuratierte Verweise öffnen die globalen Arve-Leitfäden an ihren vorhandenen Adressen.

## Pilot und Gesamtübernahme

Die Pilotseiten waren Grundlagen, Farbe, Form und Ebenen, Button, Dialog, Formularfelder und Gruppen, Formulare und Validierung sowie Chart-Typen. Die bisherigen öffentlichen Seiten waren beim schreibgeschützten Vergleich erreichbar. Verglichen wurden Überschriften und ausgewählte Textabschnitte. Beim Abgleich fielen die vom Portal ergänzten Bereiche „Weiterarbeiten“ und „Referenz und Nachweise“ auf. Beide sind in der Komponentenansicht berücksichtigt. Die Prüfung belegt keine pixelgenaue Übereinstimmung mit dem Portal.

Für Button sind Aufgabe, Zustände und Vergleich weiterhin an Beispiel, Aufbau und Varianten gebunden. Alle 144 Komponentenszenarien laufen als native CSF-Stories. Für die Darstellung in Docs öffnet jedes Beispiel dieselbe Story in einer isolierten Vorschau. Die 64 übrigen Verwendungen liefern eigenständige Aufgaben, Grundlagen- und Layoutproben mit eigenen Parametern und Laufzeiten. Sie bleiben in den dokumentierten Paketfassungen. Die drei HTML-Proben zu Form und Ebenen samt Höhenkommunikation sind lokal enthalten.

| Paket unter `dev.arve.shadcn-` | Version und Verwendungen |
| --- | --- |
| `examples` | 3.0.11 × 185, 3.0.12 × 2, 3.0.13 × 2, 3.0.14 × 2 |
| `targets` | 1.0.0 × 1, 1.1.0 × 1 |
| `icons` | 1.0.2 × 5 |
| `interaction` | 1.1.4 × 5 |
| `typography` | 1.0.4 × 4 |
| `review` | 1.0.0 × 1 |

Die Quellbindung der Komponenten verwendet die Revision `30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90`. Die abweichende Implementierungsrevision von Button bleibt separat ausgewiesen. Die exportierten Contract-Quellen, FIG-Dateien, Vorschauen, Figma-Nachweise, CSS-Importe, Schriften und Lizenzdateien wurden gegen den versionierten Bestand geprüft. Das Font-Protokoll vermerkt `rightsReview: notChecked`. Die technische Abnahme enthält keine Rechtefreigabe.

## Suche mit den Standardfunktionen

Im normalen Host ohne Testbibliothek und im eigenständigen shadcn-Storybook ergaben sich dieselben Treffer.

| Eingabe | Ergebnis am Prüftag |
| --- | --- |
| Button | Zwei Treffer. Button öffnet als erster Treffer die gesuchte Seite. |
| Form und Ebenen | Die passende Docs-Seite steht an erster Stelle. |
| Schaltfläche | Kein Treffer. |
| Wie bestätige ich das Löschen? | „Speichersymbol“ aus Tooltip steht an erster Stelle. Die Suche führt nicht gezielt zur Bestätigung. |

Die vorhandenen Synonyme, Aufgabenbezüge und Begründungen sind in den Markdown-Metadaten erhalten. Ob eine spätere Sucherweiterung sinnvoll ist, bleibt eine Produktentscheidung.

## Prüfstand

Für die unabhängige Abnahme wurden die versionierten Dateien mit `git archive` aus dem Ausgangscommit entpackt und die geänderten Quellen darübergelegt. Die Kopie hatte weder eine Root-Installation noch lokale Umgebungsdateien oder generierte Storybook-Ausgaben. `npm ci --offline` nutzte einen zuvor gefüllten npm-Cache. Ein zusätzlicher Host-Build in einem Ordner nur mit Host, Paketmanifest und Abhängigkeiten gelang ohne Systemquellen.

Geprüft unter Linux mit Node 26.15.0, npm 11.21.3, Storybook 11.0.6, React 19.3.1, Vite 8.4.4 und Playwright 1.58.2 mit Chromium Headless Shell 145.0.7632.0. Der Browser wurde über `CHROMIUM_PATH` gewählt. Alle Storybook-Browserprüfungen liefen gegen lokale Vorschauen oder statische Webserver auf der Loopback-Adresse. Das bestehende Arve-Portal diente lediglich zum gesonderten Vergleich der Pilotseiten.

| Prüfung | Ergebnis |
| --- | --- |
| `npm test` im Storybook-Verzeichnis | Sechs Tests bestanden. Die isolierte Quelle mit Entwürfen, anderem System, Besitzern und internen Notizen ergibt dieselben konvertierten Daten. Fehlende Paketversion, unbekannte Blöcke, ungültige Reihenfolge, doppelte Referenz und Überschreibversuche werden abgewiesen. |
| `npm run build` und `npm run test:build` | Der Host enthält nur seine Startseite. Das System enthält 116 Docs und 144 Stories. Alle 914 ausgelieferten Contract-Dateien entsprechen den erwarteten Prüfsummen. Die Lizenznachweise aller zehn Paketversionen und die Lucide-Dateien sind vorhanden. |
| Pfade und Links | 116 bisherige Seitenpfade plus 20 Aliase wurden über HTTP und über die Zuordnung zum Index geprüft. Darin liegen die drei früheren Weiterleitungen. Die 116 Seiten enthalten zusammen 340 interne Linkziele, je Ausgangsseite einmal gezählt. Neun davon verwenden ein Fragment. Alle 90 eindeutigen externen Dokumentations-URLs antworteten nach eventueller Weiterleitung mit HTTP 200. Dies prüft Erreichbarkeit am Stichtag, keine inhaltliche Freigabe. |
| `npm run build:integration` und `npm run test:browser` | Die Referenzen teilen die lokale ID `komponenten-button--aufgabe`. Separate Stile und Interaktion, Wechsel, Direktaufruf, Neuladen, Zurück und Vorwärts sind geprüft. Eine simulierte neue Antwort der Testbibliothek und der Ausfall ihres Indexes ändern die erreichbare shadcn-Story nicht. Nach Wechsel zum normalen Host ist die Testreferenz entfernt. |
| Navigation und Beispiele | Die acht Pilotseiten und Table wurden direkt und über den Host bei 1 280 und 320 Pixeln geprüft. Geprüft sind auch Karten, die drei Layoutweiterleitungen, ein alter Abschnittslink, ein Sprung zwischen Docs, der FIG-Download, „PDF vorbereiten“ und die Formularaufgabe. Nach unterbrochenem Laden der ersten HTML-Probe erscheinen Ersatztext und eine funktionsfähige Wiederholung. |
| Eingabe und Fokus | Bearbeiten im Dialog, Escape, Abbruch der Rückfrage, erhaltener Wert, Verwerfen und Fokus am Auslöser funktionieren direkt und im Host. Die schmale Ansicht wurde mit simuliertem Touch und Tastatureingaben geprüft. |
| `npm run test:pages` | 116 Docs und 211 Einbettungen geladen. Abschnittskennungen, ausgeklappte Bereiche, Designvorschauen, Seiten- und Framebreiten bei 960 und 320 Pixeln ohne gemeldeten Fehler. |
| `npm run test:scenarios` | 144 native Startzustände stimmen für Text, Steuerelemente, Rollen, ARIA-Beschriftungen, deaktivierte Zustände und gemessene Scrollpositionen mit ihrem jeweiligen Original überein. Ein zu früh gemessener Nachrichtenverlauf wurde durch Laden des CSS vor dem ersten Rendern korrigiert. |
| `npm run test:interactions` und `npm run test:originals` | Sechs bestehende Testsuiten prüfen 96 verschiedene Szenarien jeweils in der nativen Story und in der zugehörigen Artefaktversion. Eingaben, Überlagerungen, Information, Tabellen, Diagramme und Navigation bestanden. |
| Redaktion in Dateien | Nach Entfernen des Snapshots in einer isolierten Kopie war eine Markdown-Änderung in zwei aufeinanderfolgenden Builds sichtbar. Die gepflegten Dateien blieben unverändert und die generierten Docs-Dateien waren identisch. Bei `npm run dev` erschienen eine Änderung und die Wiederherstellung auch im bereits geöffneten Host. |
| Bereitstellung | Die statischen Testadressen verwenden `/handbuch/` auf Port 6106 und `/bibliotheken/shadcn/` auf 6107. Nur die erwartete Host-Origin erhielt beim Indextest die CORS-Freigabe. Der Release-Build brach mit der leeren Freigabeliste wie vorgesehen ab. |
| Bestehende Arve-App | `npm run typecheck -- --incremental false` und 41 ausgewählte Tests für Seiten und Darstellungen bestanden. `npm run check:system-independence` meldete nach zwei Tests null Verstösse. |

Die Indizes aus der frischen Kopie und dem Arbeitsordner waren bytegleich. SHA-256 für `dist/host/index.json` ist `3d7c43e34126165409949961d0f8a0a51d7da664d1f7cfadb697c8ac4b04d0f5`, für `dist/shadcn/index.json` ist es `bc30fc8efa1aa4c3858b68d673a5c49e3553a04c494aa25ef43e2c93d048317c`. Der maschinenlesbare Bericht mit den konkreten Zuordnungen entsteht beim Aufruf von `npm run test:build` unter `systems/shadcn/.generated/audit.json`.

Die Änderung besteht `openspec validate migrate-shadcn-to-storybook --strict --no-interactive`. Die Gesamtprüfung mit `openspec validate --all --strict --no-interactive` bestand für 17 von 20 Einträgen. Die drei übrigen Einträge `arve-product-ui`, `canonical-page-structure` und `page-contract-assets` fielen auch im unveränderten OpenSpec-Verzeichnis des Ausgangscommits durch (15 von 18 bestanden).

## Grenzen und Rückweg

- Beim direkten Erstaufruf eines komponierten Links versucht Storybook 11 in einer ausgeblendeten lokalen Vorschau ebenfalls, die entfernte ID zu öffnen. Dabei kann `SB_PREVIEW_API_0009` in der Konsole erscheinen. Der sichtbare System-Frame zeigte in den geprüften Fällen das richtige Ziel. Storybook fragt parallel zum gültigen `index.json` auch die optionalen `stories.json` und `metadata.json` ab. Diese beiden Anfragen können mit 404 enden.
- Vite meldet grosse Bibliotheks-Chunks und eingeschränkte Optimierung durch zyklische Imports. Die Builds werden abgeschlossen. Der Abgleich der Startzustände ersetzt keinen vollständigen Verhaltensvergleich aller 144 Stories. Reale Touchgeräte, andere Browser und assistive Technologien waren nicht Teil dieser Abnahme.
- Der Stand dokumentiert ausschliesslich die veröffentlichte shadcn-Referenz des Snapshots. Spätere Änderungen im CMS werden nicht automatisch synchronisiert. Öffentliche Ziele, Umschaltung bisheriger URLs und eine spätere Redaktionsoberfläche sind eigene Entscheidungen.
- Die bestehende Installation bleibt nutzbar. Für einen Rückzug genügen das Beenden der lokalen Webserver und bei einer künftigen Auslieferung das Zurücksetzen der Referenz-URL auf den zuletzt geprüften Build. Es erfolgten weder Commit, Push noch Veröffentlichung.
