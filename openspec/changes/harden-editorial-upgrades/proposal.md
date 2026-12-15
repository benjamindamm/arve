# Redaktion bei Payload-Updates unabhängig und prüfbar halten

## Why

Arve soll Payload wechseln können, ohne Freigaberegeln, Vergleich und redaktionelle Abläufe umzuschreiben. Der [erste Stabilisierungsschritt](../stabilize-editorial-system/verification.md) hat den Fachkern getrennt und konkurrierende Entscheidungen abgesichert. Beide geprüften Builds verwendeten Payload 3.93.0. Der Nachweis für zwei verschiedene Payload-Versionen steht aus.

Im Folgereview vom 13. Dezember 2026 blieb der Prüfstand beim Abschalten eines Farbmoduls gleich. Eine simulierte Versionsantwort mit anderem Inhalt, aber gleichem Status und Zeitstempel führte zu einem widersprüchlichen Ereignis. Der [Release-Workflow](../../../.github/workflows/release.yml) verlangt zudem keinen vollständigen Update-Nachweis für den ausgelieferten Commit. Diese Befunde begründen die erste Priorität. Die Simulation belegt keinen Schaden im Bestand.

## What Changes

| Priorität | Ergebnis |
| --- | --- |
| P0 vor dem nächsten Payload-Wechsel | Inhalt und sichtbare Abhängigkeiten eindeutig nachweisen, falsche Versionen zurückweisen, Releases an Prüfbelege binden und Freigaben menschlichen Konten vorbehalten. |
| P1 | Anwendungsdienste vom CMS trennen, veraltete Schreibvorgänge erkennen, UI und Datenmigration gründlicher prüfen und den Vergleich je System öffnen. |
| P2 | Parallelarbeit und grosse Listen verbessern, weitere Abhängigkeiten überwachen und gemeinsame Review-Gespräche ermöglichen. |

[13 Arbeitspakete nach Priorität](tasks.md) · [Architektur und Produktentscheidungen](design.md) · [Abnahme des Versionswechsels](acceptance.md)

## Capabilities

### New Capabilities

- [editorial-upgrade-assurance](specs/editorial-upgrade-assurance/spec.md) legt die Adaptergrenzen und den verbindlichen Update-Nachweis fest.
- [editorial-approval-evidence](specs/editorial-approval-evidence/spec.md) bindet Entscheidungen an Inhalt, Ausgabe, Version und verantwortliche Person.
- [editorial-collaboration](specs/editorial-collaboration/spec.md) regelt Konflikte, systembezogenen Zugriff, Parallelität, Listen und Gespräche.

### Modified Capabilities

Es gibt noch keine archivierte Basisspezifikation unter `openspec/specs`. Der Entwurf ergänzt die bisherigen Redaktionsentwürfe. Die geplanten Änderungen an Rollen und Freigabegültigkeit sind im [Design](design.md) abgegrenzt.

## Impact

Betroffen sind Redaktion, CMS-Anbindung, Admin-Oberfläche, Tests, CI, Releases, Betrieb und die direkt erzeugte Arve-Hilfe. Bestehende URLs, IDs, Feldpfade, Blockkennungen, Fassungen, persönliche Notizen und historische Ereignisse bleiben erhalten. Neue Daten benötigen explizite Migrationen. Dieser Entwurf ändert weder Rechte noch laufende Systeme und führt kein Update aus.
