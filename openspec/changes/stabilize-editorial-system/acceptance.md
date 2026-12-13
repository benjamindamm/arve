# Abnahme eines Payload-Updates

**Entscheidung:** Ein Payload-Kandidat bleibt gesperrt, wenn ein P0-Nachweis fehlt, eine fachliche Regel verletzt wird oder die Wiederherstellung des vorherigen Stands scheitert. Einen bereits roten Referenztest zuerst reparieren. P1 und P2 werden bei Umsetzung in die dauerhafte Testsuite aufgenommen.

## Ablauf

1. Referenz und Kandidat aus getrennten Arbeitsständen mit festgeschriebenen Abhängigkeiten bauen. Für jeden Stand eine leere PostgreSQL-Instanz und eine eigene Kopie desselben anonymisierten Ausgangsbestands verwenden. Nur den vorgesehenen Migrationsweg nutzen. Kein Schema-Push auf vorhandene Daten. Keine Schreibtests in der gemeinsamen Redaktion.
2. Für alle vier Kombinationen dieselben P0-Szenarien mit mindestens zwei Design-Systemen durchführen. Die Gegenprobe bei absichtlich defekter Anbindung läuft separat. Die Referenz darf nicht mit dem bereits migrierten Bestand des Kandidaten gestartet werden.
3. Je Lauf Commit, Paketversionen, Lockdatei, Datenstand, Migrationen, Testergebnisse, Screenshots und Abweichungen festhalten. Keine Zugangsdaten oder vertraulichen Entwürfe in Prüfberichte übernehmen.
4. Vor dem Wechsel den Rückweg proben. Erst nach bestandener Prüfung über die tatsächliche Aktualisierung entscheiden. Eine erfolgreiche Prüfung löst keinen automatischen Rollout aus.

## Nachweise

| ID | Prüfung | Erwartung |
| --- | --- | --- |
| A1 | Abhängigkeiten, Importgrenze, generierte Typen und Import Map, Typprüfung, Produktionsbuild, Modell und Aktionen | Alle Payload-Pakete passen zusammen. Generierte Änderungen sind erklärt. Fachtests laufen ohne Payload. Ein absichtlich eingeführter CMS-Import im Kern schlägt fehl. |
| A2 | Seitenbaum mit gültiger Hierarchie, Rollen, Systemwechsel, Verschieben, veraltetem Zeitstempel, Zyklen und Gegenbewegungen | Alle Fälle laufen bis zum Ende. Die veröffentlichte Hierarchie bleibt beim Verschieben des Entwurfs erhalten. Keine Ablehnung aus fachfremdem Grund zählt als Erfolg. |
| A3 | Zwei Verbindungen synchronisieren Speichern und Entscheidung an derselben Seite. Zusätzlich die Adapter für Transaktion und Versionsnachweis gezielt ausfallen lassen. | Kein Deadlock oder stilles Überschreiben. Gewinnt das Speichern, erhält die alte Entscheidung 409. Gewinnt die Entscheidung, bleibt die nächste Änderung ungeprüft. Fehler hinterlassen weder Teilfreigabe noch falsches Ereignis. |
| A4 | Änderungsanforderung mit Hinweis, reine Freigabe, kombinierte Veröffentlichung, Änderung nach Freigabe, Wiederherstellung über echten HTTP-Pfad und CMS-Knopf | Nur die geprüfte Fassung wird öffentlich. Version, Ereignis und Inhalts-Hash passen zusammen. Änderungen entziehen die Freigabe. Wiederherstellung erzeugt einen ungeprüften Entwurf. Auch Implementierungen und Modulkonfigurationen berücksichtigen. |
| A5 | Ohne Sitzung, Leser, Agent als Autor, menschlicher Herausgeber, Administrator und fremdes System. Eindeutigen Entwurfstext in öffentlichen Ausgaben suchen. | Unberechtigte Aktionen bleiben wirkungslos. Vergleich und Vorschau sind nur für Administratoren erreichbar. Agenten schreiben nur im erlaubten System. Portal, Suche, MCP und statischer Export enthalten den Entwurfstext nie. |
| A6 | Angemeldeter Browser bei 320, 390, 768, 1024 und 1440 px. Dashboard, Seitenbaum, Vergleich, Sprungmarken, Notizen, Vorschau, Menü, lange Skill-Auswahl, geöffnete Kennung und Speichern. | Keine Überlagerung oder ungewollte horizontale Seitenbewegung im Editor. Aktionen sind mit Tastatur und Zeiger erreichbar. Menü schliesst wieder. Gespeicherte Werte stimmen nach Neuladen. Andere Collections behalten ihr Layout. |
| A7 | Backup auf separatem Ziel zurückspielen, passenden früheren App-Stand starten und prüfen | IDs, Inhalte, Medienbezüge, Entwürfe, Versionen, Freigaben und Ereignisse entsprechen dem gesicherten Stand. Für den Wechsel Schreibpause oder Umgang mit zwischenzeitlichen Änderungen dokumentieren. |
| A8 | Gleiche Seite in Liste, Detail und Entscheidung prüfen. Abhängigkeiten einzeln verändern. Zwei Prüfer speichern persönliche Notizen. | Gleicher Prüfstand für dieselben Daten. Keine zweite Anmeldung oder Listenabfrage im Schreibpfad. Änderungen werden erkannt. Notizen bleiben privat und ändern keine Freigabe. |
| A9 | Gleiche Daten und Filter vor und nach Optimierung messen. Unveränderten Neubau, geänderten Renderer, CSS, Paket, Pfad und Inhalt getrennt prüfen. | Keine fehlenden oder doppelten Treffer. Sortierung, Zählung und Prüfstände bleiben korrekt. Im Zweifel markiert Arve eine frühere Prüfung als veraltet. |

## Vorhandene und geplante Prüfungen

Ausgangspunkt sind `npm run typecheck`, `npm run build`, `npm run check:admin-editor`, `npm run check:page-tree` sowie `node --import tsx --test src/docs/review/*.test.ts`. Nur isoliert laufen `npm run check:page-tree:db`, `npm run check:publishing:db`, `npm run check:publishing:migration` und `npm run check:review-regressions:db`. Die zusätzlichen Vertrags-, Parallelitäts-, HTTP-, Browser- und Rückkehrprüfungen sind geplante Arbeit. Die historischen Ergebnisse im Review ersetzen keinen Kandidatenlauf.
