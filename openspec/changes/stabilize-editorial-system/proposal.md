# Redaktion stabilisieren und von Payload-Updates entkoppeln

## Why

Das [technische Review vom 13. Dezember 2026](../../../docs/proof/editorial-review-2026-12-13.md) zeigt zwei besonders empfindliche Stellen. Gleichzeitiges Speichern und Freigeben kann zu gegenseitigen Sperren führen. Änderungen an Payload können den Zugriff auf Transaktionen, den Versionsnachweis, die Wiederherstellung oder den Seiteneditor beeinträchtigen. Der Seitenbaumtest bricht schon beim Erstellen seiner Testdaten ab.

**Ziel ist, Payload aktualisieren zu können, ohne die fachlichen Regeln der Redaktion umzuschreiben.** Eine inkompatible Version soll in einer isolierten Prüfung auffallen, bevor sie die gemeinsame Redaktion erreicht.

## What Changes

| Priorität | Ergebnis | Abnahme |
| --- | --- | --- |
| P0 vor dem nächsten Payload-Wechsel | Arve kontrolliert Freigabe, Konflikte und Sichtbarkeit. Payload-spezifische Annahmen sind gekapselt. | Die bisherige Version und der Kandidat bestehen dieselben Tests für Schreiben, Wiederherstellen, öffentliche Ausgaben und CMS-Bedienung. Der Rückweg ist erprobt. |
| P1 | Prüfstand, Entscheidung, Liste und persönliche Notizen sind getrennt. Layout und Vorschau nutzen stabile Schnittstellen. | Entscheidungen laden nur benötigte Daten im selben Vorgang. Ein geändertes CMS-Layout lässt sich lokal anpassen. |
| P2 | Grosse Bestände und Änderungen an der Darstellung sind nachvollziehbar beherrschbar. | Messwerte begründen Optimierungen. Eine präzisere Erkennung geänderter Darstellungen ersetzt die Build-ID nur bei nachgewiesener Gleichwertigkeit. |

[Aufgaben nach Priorität](tasks.md) · [Architektur und Entscheidungen](design.md) · [Prüfplan für Payload-Updates](acceptance.md)

## Capabilities

### New Capabilities

- [editorial-integrity](specs/editorial-integrity/spec.md) schützt konkurrierende Änderungen, Rollen, Freigaben und Nachweise.
- [editorial-payload-compatibility](specs/editorial-payload-compatibility/spec.md) grenzt Payload ab und beschreibt die Freigabe eines Versionswechsels.
- [editorial-review-resilience](specs/editorial-review-resilience/spec.md) trennt Vergleich, Darstellung, Notizen und Datenzugriff.

### Modified Capabilities

Keine Änderungen an den bestehenden fachlichen Zusagen der [Portalvorschau](../portal-editorial-preview/proposal.md) oder der [Redaktionsdokumentation](../document-editorial-review/proposal.md).

## Impact

Betroffen sind die Zugriffsregeln und Hooks, die Payload-Anbindung, der Seitenbaum, das CMS, die Redaktionsrouten, der Vergleich, die Tests, CI und die Betriebsanleitung. Bestehende URLs, Feldpfade, IDs, Versionen, Freigaben und Notizen bleiben erhalten. Kein Austausch des CMS, kein automatisches Update, keine neue Datenbankstruktur und keine Erweiterung der Rechte. Dieser Entwurf autorisiert weder eine Migration noch einen Eingriff in die laufende Instanz.
