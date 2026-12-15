# Lokaler Nachweis vom 13. Dezember 2026

## Umfang

Die Änderungen betreffen die Ausgabevergleiche, die Auswertung von Entscheidungen, die Versionshistorie im Vergleich, Filter, CI und die Betriebswerkzeuge. [Anleitung für den Betrieb](../../../docs/deployment/editorial-continuity.md). Die laufende Anwendung wurde für diesen Auftrag weder ersetzt noch als Testdatenbank verwendet. Ein paralleler Build für Abstandsbeispiele lief separat.

## Bestandsvorschau

Die Sicherung der Redaktion wurde in separatem PostgreSQL 16 wiederhergestellt und vor den Versuchen gegen die Prüfsummen der Seiten, Versionen und Veröffentlichungsereignisse abgeglichen. Für die abschliessende Inventur wurde die Sicherung in einer zweiten Datenbank erneut wiederhergestellt.

| Fälle | Befund | Behandlung |
| ---: | --- | --- |
| 117 | Ereignis, Prüfdaten, Versionsinhalt und heutiger Inhalt stimmen überein. Der historische Ausgabestand und die damalige menschliche Berechtigung sind nicht lückenlos belegt. | Bestand |
| 45 | Keine frühere Entscheidung über ein passendes Freigabeereignis belegbar. | Bestand |
| 1 | Seite 61 hat im freigegebenen Stand 749 den Pfadmodus `flat`, heute `ancestry`. Der aus der Seite berechnete Hash weicht vom gespeicherten Prüfhash ab. | Änderung |
| 3 | Veröffentlichungen mit Status `review` | Ausgeschlossen |

Damit sind alle 163 bisherigen Prüfvermerke eingeordnet. Null automatische Übernahmen sind für diesen Stand belegbar. Keine alte Entscheidung wurde ersetzt. Die verfügbaren Build-Verzeichnisse und Datenbanksicherungen liefern keine durchgehende Zuordnung der früheren Renderer, Medien und Beispielartefakte zu jeder einzelnen Entscheidung. Die heutige Kontoklassifikation ist kein historischer Identitätsbeleg. Eine neue Bestätigung bleibt eine fachliche Aufgabe für berechtigte Menschen.

## Isolierte Prüfungen

- Ein eigener Testentwurf aus der Sicherung wurde unter Payload 3.93.0 im angemeldeten Redaktionsmodus freigegeben. Der Vergleich gegen 3.94.0 ergab gleiche Semantik, Geometrie, Tab-Folge und Bilder bei 320, 390, 768, 1024 und 1440 Pixeln.
- Vor der Übernahme meldete der Vergleich einen fehlenden Nachweis. Nach Aktivierung bot er die Veröffentlichung an. Eine Wiederholung legte keinen zweiten Eintrag an. Nach der Rücknahme war der Nachweis wieder erforderlich. Nach neuem Vergleich und Aktivierung gelang die Veröffentlichung in der Kopie mit HTTP 200. Ursprünglicher Prüfer und Freigabezeitpunkt blieben erhalten.
- Im Browser mit der Kopie zeigten sich 162 Bestandsfälle und eine Änderung. Die Übersicht benötigte bei 1440 Pixeln 2712 ms, danach bei 390 und 320 Pixeln 656 und 645 ms. Kein horizontaler Überlauf. Der frühere Vergleichswert lag bei rund 2,1 Sekunden beim ersten und 0,8 bis 0,9 Sekunden bei weiteren Aufrufen. Die Laufzeitumgebungen und die Systemlast waren unterschiedlich.
- Der inkrementelle Kontrolllauf für den Pilotentwurf verwendete den vorhandenen Nachweis in 264 ms wieder. Ein unabhängiger Vollvergleich dauerte 20,8 Sekunden. Index, Bilddateien und Ergebnisse stimmten überein. Daraus lässt sich keine vollständige Laufzeit für alle Seiten ableiten.
- Die drei synthetischen Browserfälle prüfen eine einzelne CSS-Änderung bei 390 Pixeln sowie veränderte Linkziele, zugängliche Namen und Tab-Reihenfolgen bei gleichem Bild. Die Vergleichsverfahren erkennen ausschliesslich die erfassten Zustände. Separate Interaktionen in Drittanbieterbeispielen erfordern weiterhin eine fachliche Prüfung.

## Grenzen und Übergabe

Die Freigabedaten bleiben in Payload. Die zusätzlich belegten Zuordnungen liegen im geschützten Index. Die Anwendung liest ihn pro Anfrage. Eine beschädigte oder fehlende Datei kann keine neue Gültigkeit belegen. Die wöchentliche CI verwendet ausschliesslich synthetische Daten. Für die konkrete Installation sind der private Mount, der Wartungszeitpunkt für die Bestandskontrolle und die gesonderte Bestätigung eines belegbaren Übernahmeberichts Aufgaben des Betriebs.

## Ausgeführte Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| `npm run typecheck` und `npm run check:editorial` | Typprüfung erfolgreich, 52 Tests bestanden |
| `npm run check:editorial:output` | Drei synthetische Browserfälle mit fünf Breiten und getrennten Funktionsänderungen bestanden |
| `npm run check:editorial:compat` | 21 Prüfschritte gegen Payload 3.93.0 und 3.94.0 mit PostgreSQL 16 bestanden. Neue und migrierte Bestände, HTTP-Entscheidungen, Rechte, Rücknahme bei Fehler, konkurrierende Schreibzugriffe, manuelles Zusammenführen und Rücksicherung erfasst. |
| Bild- und Ausgabevergleich | 80 bestehende visuelle Kontrollen innerhalb der bisherigen Toleranz. Zusätzlich zehn exakte Vergleiche der beiden migrierten Testsysteme einschliesslich Semantik, Geometrie und Tastaturfolge. |
| `npm run build` | Separater Produktionsbuild mit der festgelegten Version 3.93.0 erfolgreich |
| Compose-Ergänzung | `docker compose config --quiet` mit zusätzlichem schreibgeschütztem Mount bestanden. Kein Containerwechsel mit dieser Konfiguration. |

Der Upgrade-Versuch verglich die lokale Ausgangsanwendung mit einem isolierten Kandidaten. Der Kandidat verwendete die lokal verfügbaren Payload-Pakete 3.94.0 mit separatem Lockfile und npm-Option `--legacy-peer-deps`. Die reguläre Projektversion bleibt 3.93.0. Nach dem Vergleich wurden unter anderem die erneute Freigabe im Dialog, die Bindung des Prüfstands an den Lauf und die Berichtskontrollen verfeinert. Der abschliessende Produktionsbuild und die Redaktionstests prüfen den aktuellen Stand. Der vollständige Versionsvergleich bezieht sich auf die zuvor gebauten Artefakte. Es wurde keine GitHub-Auslieferung gestartet.
