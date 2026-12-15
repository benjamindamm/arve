# Umsetzung in 13 Arbeitspaketen

Die Kennungen folgen den Prioritäten des Folgereviews. Pro Paket gilt der gleichnamige [Abnahmefall](acceptance.md). Erst nach Umsetzung und dokumentierter Prüfung abhaken. Die P0-Freigabebedingungen gelten bereits vor dem späteren Umbau der Adapter.

[Lokale Prüfergebnisse](verification.md) vom 13. Dezember 2026. P0.3 bleibt bis zur Einrichtung und Prüfung der GitHub-Regeln und des freigegebenen Referenz-Commits offen.

## P0 – Vor dem nächsten Payload-Wechsel

- [x] **P0.1 Prüfstand vervollständigen.** Gegenprobe für den Modulwechsel zuerst als fehlschlagenden Test festhalten. Gemeinsames Modell für geprüften Inhalt, tatsächlich verwendete Abhängigkeiten und unklare Revisionen einführen. Persönliche Prüfung, formale Freigabe und Veröffentlichung über Vergleich, CMS und API konsistent prüfen. Übergang für alte Freigaben testen.
- [x] **P0.2 Versionszuordnung absichern.** Abweichenden Inhalt bei gleichem Zeitstempel reproduzieren. Dokument, gespeicherte Version und Ereignis über normalisierte Daten für alle drei versionierten Collections abgleichen. Fehler im selben Vorgang zurückrollen und Gegenproben für Bearbeitung, Freigabe und Wiederherstellung ergänzen.
- [ ] **P0.3 Update-Nachweis verbindlich machen.** Wiederverwendbaren Workflow für Pull Requests, Release und Container einrichten. Referenz, Kandidat, gemeinsame Sicherung, vier Prüfläufe und Rückkehr an den geprüften Commit und das Artefakt binden. Fehlende Befunde sperren die Auslieferung. Branch-Regeln prüfen und dokumentieren. Einen realen Versionswechsel isoliert nachweisen.
- [x] **P0.4 Menschliche Freigabe absichern.** Kontotyp, Zuordnung zum Auftrag und Migrationsvorschau ergänzen. Agenten in allen Schreibwegen von Freigabe und Veröffentlichung ausschliessen. Optionales Vier-Augen-Prinzip pro System und begründete, protokollierte Ausnahme für menschliche Administratoren testen.

## P1 – Adaptergrenzen und Bedienung

- [x] **P1.1 Anwendungsdienste entkoppeln.** Arve-Schnittstellen für Dokumente, Versionen, Sitzungen, Transaktionen und Ereignisse einführen. Entscheidungen, Entwurf, Platzierung und Wiederherstellung darauf umstellen. Importprüfung erweitern und dieselben Verträge mit Speicherersatz und Payload prüfen.
- [x] **P1.2 Konflikte für alle Bearbeitungen erkennen.** Erwartete Ausgangsfassung aus CMS, API und Agentenaufträgen durchreichen. Unter Sperre vergleichen. Bei Konflikten ungespeicherte Eingaben bewahren und einen gemeinsamen Vergleich zum erneuten Anwenden anbieten. Bestehende Clients über einen dokumentierten Übergang umstellen.
- [x] **P1.3 Visuelle Regressionen prüfen.** Freigegebene Referenzbilder, fachliche Sichtbarkeitsprüfungen, Tastaturwege und Messungen während des Breitenwechsels ergänzen. Abweichungen im Update-Bericht zeigen und die bewusste Bestätigung neuer Referenzen verlangen.
- [x] **P1.4 Rücksicherung vollständig prüfen.** Fachlichen Bestand aller relevanten Collections, Blockfamilien, Beziehungen, Dateien, Präferenzen und Versionen inventarisieren. Migration und Rückkehr semantisch vergleichen. Nicht erfasste Daten und unerklärte Unterschiede als Fehler melden.
- [x] **P1.5 Frontend-Rechte je System öffnen.** Rollenmatrix auf Liste, Detail, Vorschau, Stand, Entscheidungen, Medien und alle verknüpften Abfragen anwenden. Fremde Entwürfe auch in Zählern und Fehlermeldungen ausschliessen. Frühere Admin-Vorgaben, Betrieb und Arve-Handbuch aktualisieren.

## P2 – Skalierung und Zusammenarbeit

- [x] **P2.1 Sperren gezielter einsetzen.** Wartezeiten messen, systembezogene Baumsperren und dokumentbezogene Inhaltssperren getrennt erproben. Einheitliche Reihenfolge und Schutz vor Zyklen, Konflikten und veralteten Abhängigkeiten erneut nachweisen.
- [x] **P2.2 Übersicht inkrementell aktualisieren.** Geänderte Seiten und abhängige Einträge nach erfolgreichem Abschluss erneuern. Wiederaufbau, Ausfall und Rechtefilter testen. Mit der vollständigen Berechnung auf identischen Beständen vergleichen.
- [x] **P2.3 Weitere Update-Auslöser aufnehmen.** Next.js, React, Datenbanktreiber, ORM, Laufzeit und Datenbankversion samt transitiver Änderungen überwachen. Regelmässigen vollständigen Referenzlauf mit definierter Vergleichsbasis und Fehlerbenachrichtigung einrichten.
- [x] **P2.4 Gemeinsame Review-Gespräche modellieren.** Kommentare, Rückfragen, Agentenaufträge und Auflösung als eigene versionbezogene Daten mit Zugriffskontrolle, Verlauf und Sicherung umsetzen. Private Notizen unverändert belassen.
