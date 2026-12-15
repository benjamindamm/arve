# Nachweis zur Stabilisierung der Redaktion

## Umfang am 13. Dezember 2026

Ausgangspunkt ist der lokale Arbeitsstand auf `2c48332`. Zwei isolierte Produktionsbuilds vergleichen den reparierten P0-Stand und die anschliessenden Änderungen an Vergleich, Prüfstand und Darstellung. Beide verwenden **Payload 3.93.0** und PostgreSQL 16. Lokal lief Node 26.15.0, in der CI ist Node 24 vorgesehen. Das ist eine Probe des Update-Verfahrens. Eine andere Payload-Version braucht einen eigenen vollständigen Lauf.

[Verantwortung, Schnittstellen und Rückweg](../../../docs/deployment/editorial-updates.md) · [Prüfprogramm](../../../scripts/editorial/compatibility.mjs) · [CI](../../../.github/workflows/publishing.yml) · [Abnahmekriterien](acceptance.md)

Die Prüfungen verwenden synthetische Daten. Es gab keine Migration der gemeinsamen Datenbank, Änderung bestehender Benutzer, Veröffentlichung oder Aktualisierung des laufenden Containers.

## Ablauf der lokalen Läufe

Der erste vollständige Durchlauf bestand alle vier Kombinationen sowie die Rückkehr. Vor dem Start des Kandidaten war dessen CSS noch einmal auf den Seiteneditor eingeschränkt und der Build erneuert worden. Die beim Start gespeicherte Kandidaten-ID dieses ersten Laufs ist daher überholt. Das Prüfprogramm kontrolliert die eingelesenen Build-Kennungen jetzt erneut vor jeder Kombination.

Beim erweiterten Lauf blieben die beiden Builds fest. Hinzu kamen die Prüfung der Kontozuordnung beim kombinierten Veröffentlichen und das Laden der synthetischen Bilddatei. Beide Referenzfälle und der neue Kandidatenbestand bestanden. Bei der migrierten Kombination beendete ein Signal den lokalen Prozess mit Status 143. Für die Wiederholung der letzten Kombination und der Rückkehr wurde eine neue synthetische Referenzsicherung angelegt. Die Wiederholung bestand die migrierte Kombination und die Rückkehr. Die Build- und Paketkennungen stimmen in beiden Teilprotokollen überein. Insgesamt liegen 160 Bildschirmaufnahmen vor. Die Teilprotokolle haben durch die neue Sicherung unterschiedliche Datenfingerabdrücke. Für einen realen Versionswechsel ist ein ununterbrochener CI-Lauf mit einem gemeinsamen Ausgangsbestand erforderlich.

## P0

| Prüfung | Ergebnis |
| --- | --- |
| A1 | Lokale Typprüfung, Produktionsbuilds, `check:admin-editor`, `check:page-tree` und `check:editorial` bestanden. 32 Tests im abschliessenden Sammellauf. Typen und Import Map nach der Generierung unverändert. Ein Installationsprobelauf mit `npm ci --dry-run --ignore-scripts --offline` war erfolgreich. Die Prüfung der Lockdatei erkennt eine simulierte Abweichung bei `@payloadcms/ui`. Die rekursive Importprüfung lehnt die Gegenprobe mit einer Payload-Abhängigkeit ab. Der Build meldete sieben Turbopack-Warnungen über breit aufgelöste dynamische Dateipfade. |
| A2 | `check:page-tree:db` erreicht die Prüfung der veröffentlichten Hierarchie. Systemwechsel, Rollen, veralteter Zeitstempel, Entwurfsverschiebung, zyklische Gegenbewegung und Zyklus beim Veröffentlichen geprüft. Die Ablehnungen für Zyklen prüfen die jeweilige Fehlermeldung. |
| A3 | Zwei unabhängige HTTP-Anfragen warten an einer kontrollierten PostgreSQL-Sperre. Speichern zuerst ergibt 200 und 409 für die veraltete Entscheidung. Entscheiden zuerst ergibt zweimal 200, danach einen ungeprüften Entwurf. Eine temporäre Datenbankbedingung bricht den zweiten Schritt der Veröffentlichung ab. Versionszahl, Ereigniszahl und vorheriger Klärungsstand bleiben erhalten. Adaptertests simulieren fehlende Verbindung, fehlendes `execute` sowie fehlende, mehrdeutige und veraltete Versionen. |
| A4 | `check:publishing:db`, `check:module-configurations:db`, `check:review-regressions:db` und `check:publishing:migration` bestanden. Enthalten sind frühere Freigaben, Implementierungen, Modulkonfigurationen und eine ältere Datenbankstruktur. HTTP prüft Klärung mit Hinweis, Freigabe, Veröffentlichung, Versionsbezug und Inhalts-Hash. Die kombinierte Aktion bindet beide Ereignisse an dieselbe menschliche Kennung und denselben Hash. Die vorherige Bearbeitung bleibt dem Agenten zugeordnet. Der Versionsknopf im CMS und die HTTP-Operation stellen einen Entwurf her. Der öffentliche Stand bleibt erhalten. |
| A5 | Zwei Systeme mit getrennten Autoren-, Leser- und Herausgeberkonten, zwei Administratoren sowie anonyme Aufrufe. Der Agent kann nur im eigenen System Entwürfe bearbeiten. Der eindeutige Entwurfstext fehlt vor Freigabe in öffentlicher Seite, Portal-Daten, MCP, Suchergebnis, veröffentlichtem Systemexport und statischem Lesemodell. Kein kompletter statischer Website-Build. |
| A6 | Angemeldetes Chromium bei 320, 390, 768, 1024 und 1440 px. Dashboard, Baum, Vorschau, Vergleich und Seiteneditor in beiden Systemen. Messung des horizontalen Überlaufs, ausgewählter Bedienelemente und ihrer Überschneidungen. Menü per Tastatur öffnen und per Zeiger schliessen, Skill-Auswahl, geöffnete Abschnittskennung, Speichern und Wiederherstellung prüfen. In der Collection für Design-Systeme bleibt der Seitencontainer inaktiv. Die Prüfung fand einen überbreiten Seitentitel und die blockierte Kennung. Beide Korrekturen gelten ausschliesslich im Seiteneditor. |
| A7 | Je Build eine leere Datenbank und eine eigene Kopie des Referenz-Dumps mit `upgradePublishing`. Für die Rückkehr eine weitere Kopie mit `pg_restore --exit-on-error` herstellen und die Referenz darauf starten. Vergleich der Tabellen für Seiten, Versionen, Beispielblöcke mit Medienbezug, Ereignisse, Medien, Systeme und Benutzer. Anmeldung, Vergleich und öffentliche Ausgaben gegen die Rücksicherung prüfen. Dateien sind synthetische GIFs. Die Wiederherstellung eines betrieblichen Medienspeichers ist installationsabhängig. |

Die CI legt Versionssatz, Lockdatei-, Typen- und Import-Map-Prüfsummen, Build-IDs, Datenfingerabdruck, erfolgreich abgeschlossene Schritte und Screenshots im Artefakt `editorial-compatibility` ab. Der lokale Lauf ersetzt weder die Ausführung auf GitHub noch die Einstellung erforderlicher Branch-Prüfungen.

## P1

A8 wird in [review.test.ts](../../../scripts/editorial/review.test.ts), [targets.mjs](../../../scripts/editorial/targets.mjs) und [browser.mjs](../../../scripts/editorial/browser.mjs) geprüft. Liste, Detail und Entscheidung liefern denselben Prüfstand. Ein verändertes Kartenziel ändert ihn. Im Schreibpfad erhält jede Abfrage den Transaktionsrequest. Es gibt keine zweite Anmeldung, keine Präferenzabfrage und keine vollständige Liste von Seiteninhalten. Für die Pfade braucht Arve weiter die Hierarchie des betreffenden Systems.

Zwei Personen speichern unterschiedliche Notizen unter demselben Seitenschlüssel. Der redaktionelle Status bleibt gleich. Ein Test ersetzt den markierten Block im Vorschaudokument durch ein anderes HTML-Element an einer anderen Position, behält seine Kennung bei und entfernt ihn anschliessend. Arve findet das neue Ziel und meldet nach dem Entfernen die fehlende Zuordnung. Die unabhängige fachliche Erkennung von Verschiebungen ist im Modelltest abgedeckt.

## P2

Für A9 erzeugt [benchmark.ts](../../../scripts/editorial/benchmark.ts) nach `fixture.ts init` auf der ausschliesslich für diesen Zweck angelegten lokalen Datenbank `arve_stability_benchmark` zusätzlich 500 veröffentlichte Seiten. Jede fünfte erhält einen Entwurf. Insgesamt entstehen 506 Seiten in zwei Systemen. Einmal `node --import tsx scripts/editorial/benchmark.ts seed 500` ausführen. Danach auf demselben Bestand je Arbeitsstand die Modi `list` und `detail` in getrennten Prozessen ausführen. Der Vergleich verwendet die vollständige Liste vor Clientfiltern und dieselbe Detailseite mit ID 3. Ein Warmlauf geht den drei gemessenen Aufrufen voraus.

| Messung | Laufzeiten in ms | Median in ms | Payload-Leseaufrufe | JSON-Bytes der Antworten | Spitzen-RSS in KiB |
| --- | --- | ---: | ---: | ---: | ---: |
| Liste vorher | 2570, 2572, 2568 | 2570 | 8 | 1 651 215 | 354 744 |
| Liste nachher | 2417, 2441, 2450 | 2441 | 7 | 1 550 697 | 354 312 |
| Detail vorher | 316, 283, 289 | 289 | 8 | 105 542 | 273 820 |
| Detail nachher | 304, 292, 282 | 292 | 8 | 105 542 | 273 888 |

Gemessen wurden die Antworten von `find` und `findByID` an der Payload-Grenze. SQL-Anzahl und Netzwerkverkehr wurden nicht gemessen. Der RSS umfasst den gesamten Prozess. Die Laufzeiten sind lokale Stichproben.

Die Listensicht nutzt die ohnehin geladenen öffentlichen Seiten als veröffentlichten Baum. Damit entfallen ein Leseaufruf und 100 518 JSON-Bytes. Der Detailpfad behält die schmale Baumabfrage. Die SHA-256-Werte der gesamten serialisierten Ergebnisse waren vor und nach der Änderung identisch, einschliesslich Reihenfolge, Zählung, Ausgaben und Prüfständen. Es gab keine doppelten Seiten-IDs. Eine zusätzliche Paginierung wurde nicht eingeführt.

- Liste mit 506 Treffern `4a8ff2fa4eb73b1782a1076f0af983dae353f3f4088c135408d391cd97b48a8b`
- Einzelseite `97b7bf40e5459c5f00d2fe28fde702aa1b46cc37e34b34b77743078bf1f362a3`

Die [Gegenprobe](../../../scripts/editorial/core.test.ts) simuliert einen unveränderten Neubau, geänderten Renderer, CSS, Systemstand, Paketadresse, Pfad, Kartenziel und Fassungsinhalt. Eine reine Inhaltskennung übersieht Darstellungsänderungen. Deshalb bleibt die Build-ID Bestandteil des Prüfstands. Auch ein unveränderter Neubau kann eine persönliche Prüfung veralten lassen. Im Produktionsbetrieb stoppt eine fehlende oder leere Build-ID die Prüfung.
