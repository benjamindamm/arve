# Prüfung des Entwurfs

13. Dezember 2026. Prüfgegenstand ist `restore-handbook-presentations`. [Analyse](analysis.md) und [Seitenbericht](pages.md) beschreiben die lesende Bestandsaufnahme. Diese Prüfung hat keine Umsetzung abgenommen.

| Prüfung | Ergebnis |
|---|---|
| `openspec status --change restore-handbook-presentations` | Vier von vier Planungsartefakten vorhanden |
| `openspec validate restore-handbook-presentations --strict --no-interactive` | Erfolgreich |
| `openspec validate --all --strict --no-interactive` | Acht von elf Changes erfolgreich. Die drei bestehenden Changes `arve-product-ui`, `canonical-page-structure` und `page-contract-assets` melden zusammen 19 Warnungen wegen Anforderungen über 500 Zeichen. Im strengen Modus gelten sie als fehlgeschlagen. Unverändert gelassen |
| Abgleich der Seiten | 119 unterschiedliche IDs. Titel, ID und Pfad beziehungsweise Komponentenschlüssel der Tabellen gegen die gelesenen CMS-Daten geprüft |
| Paketabgleich | 69 eindeutige Eintragskennungen decken die Komponenten vollständig ab. Die Einteilung 21 + 43 + 5 ist eine Bewertung der Quellen |
| Historie | Die 48 Schlüssel aus der früheren Registry stimmen mit der Tabelle überein. Projektpilot und globale Nachfolger separat erfasst |
| Querverweise | Lokale Markdown-Ziele und nachgestellte Leerzeichen geprüft |
| Umsetzungsstand | 26 Szenarien, 29 offene Aufgaben. Keine als umgesetzt markiert |

Die Versionsstände im früheren Abnahmebericht wurden bewusst nicht verändert. Dieser Entwurf dokumentiert die Abweichungen und legt fest, welche zusätzlichen Belege für eine künftige Abnahme notwendig sind.
