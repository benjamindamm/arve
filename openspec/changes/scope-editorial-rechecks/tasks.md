# Umsetzung nach Priorität

[Umsetzungsstand und lokale Nachweise](verification.md) · [Betrieb](../../../docs/deployment/editorial-continuity.md). [Abnahmematrix und Migrationsablauf](acceptance.md) gelten für alle Stufen.

## P0 – Fehlprüfungen vermeiden und die 163 Bestandsfälle absichern

- [x] **P0.1** Referenzbestand sichern, isoliert wiederherstellen und die Gruppen 118, 45 und 3 reproduzierbar inventarisieren. Abweichungen seit der Erhebung erklären.
- [x] **P0.2** Versionierte Arve-Verträge für Entscheidung, Inhalt, Ausgabe, technische Herkunft und Vergleichsergebnis mit Payload-Adapter und unabhängigem Testadapter definieren. Additive Migration samt Rückweg planen und isoliert prüfen.
- [x] **P0.3** Ausgabe und direkte sowie indirekte Abhängigkeiten pro Fassung und Variante erfassen. Unveränderliche Referenzen sichern. Belegte Gleichheit, Abweichung, laufende Prüfung und fehlenden Nachweis unterscheiden.
- [x] **P0.4** Vorher-nachher-Vergleich mit semantischen, visuellen und funktionalen Prüfungen umsetzen. Technische Revisionen erst nach nachgewiesener Gleichheit als pauschalen Auslöser für erneute Freigaben ablösen. Herkunft im Audit behalten.
- [x] **P0.5** Gemeinsamen Entscheidungsdienst für alle Lese- und Schreibwege einsetzen. Rollen, Vier-Augen-Regel, Agentengrenzen, Transaktionsschutz, neue Entwürfe und konkurrierende Änderungen testen.
- [x] **P0.6** Schreibfreie Migrationsvorschau mit Versionsrekonstruktion, Identitätsprüfung, Entscheidungsprotokoll und eindeutiger Bilanz für sämtliche 163 Fälle erstellen. Die drei übrigen Seiten als Negativkontrolle prüfen.
- [x] **P0.7** Übernahme, Abbruch, Wiederholung und Rücknahme isoliert erproben. Die Übernahme an die gesonderte Bestätigung des konkreten Berichts binden und ungeklärte Fälle getrennt ausweisen.

## P1 – Update-Prüfung und gezielte Redaktion

- [x] **P1.1** Vergleich in vorhandene CI-, Container- und Release-Prüfungen integrieren. Referenz und Kandidat an dieselbe Sicherung binden. Fehlende, gemischte und veraltete Berichte abweisen. Rückwechsel testen.
- [x] **P1.2** Prüfaufgaben pro Fassung bündeln. Ursache, betroffene Stelle, Breite, Vorher-nachher-Ansicht, Differenz und Textalternative anzeigen. Filter und geschützte Wiederholung für technische Fälle ergänzen.
- [x] **P1.3** Die vollständige Abnahmematrix mit realem Payload-Wechsel, unterschiedlichen Rollen und mehreren Systemen ausführen. Keine neuen Aufgaben bei unveränderter Ausgabe nachweisen.
- [x] **P1.4** Betrieb, Handbuch und Update-Anleitung um Zustände, Verantwortlichkeiten, Archivierung, erneute Prüfung und Rücknahme ergänzen. Altfälle bis zur Klärung separat bilanzieren.

## P2 – Laufzeit und Langzeitkontrolle

- [x] **P2.1** Abhängigkeitsindex, inkrementelle Vergleiche, geschützte Zwischenspeicherung und vollständigen Wiederaufbau implementieren. Gegen Vollberechnung und bisherige Ladezeiten messen.
- [x] **P2.2** Regelmässige vollständige Kontrollläufe sowie Berichte über Laufzeit, Fehlalarme, ungeklärte Fälle und fehlende Referenzen einrichten. Bei Abweichungen Ergebnisse sperren und neu berechnen.


## Betrieb nach der technischen Umsetzung

- [ ] **Bestand fachlich klären.** Für die 162 historischen Fälle fehlen vollständige Belege. Bei Seite 61 weicht der Pfadmodus ab. Diese Fälle einzeln klären und den Bestand erneut abgleichen. Erst nach gesonderter Freigabe des konkreten Berichts belegte Zuordnungen übernehmen. Der aktuelle Bericht enthält keine übernehmbaren Fälle.
- [ ] **Installationsbezogen aktivieren.** Beim beauftragten Rollout die private Ablage schreibgeschützt einbinden und den periodischen Kontrolllauf für die Installation einrichten. Die wöchentliche CI prüft synthetische Daten.
