# Wiederverwendbare visuelle Schablonen für Arve

**Entwurf vom 13. Dezember 2026.** Auftrag für Inventar und Spezifikation. Umsetzung, Datenmigration und Veröffentlichung sind offen.

## Why

Eine Redakteurin soll auf «Bewegung» drei Zeitwerte aus ihrem Design-System eintragen können. Arve zeigt den Unterschied direkt im Abschnitt. Für die Frage, wie sich ein konkretes Panel öffnen lässt, braucht sie die echte Komponente. Heute laufen beide Arten von Beispielen im Entwurf über den Beispielcontainer. Die frühere Lösung band die Darstellung an eine bestimmte Seite. Beides erschwert es, eine einfache Zeitprobe für ein weiteres System anzulegen.

## What Changes

- Eine Redaktion wählt im passenden Abschnitt eine native Schablone, gibt typisierte Daten ein und prüft die Wirkung direkt. Seitenaufbau und vorhandene Darstellungsbindungen bleiben erhalten.
- Zuerst vorhandene Blöcke und Darstellungen nutzen. Für fehlende visuelle Aufgaben über die bestehende Registry ergänzen. Die zwölf Kürzel im Inventar beschreiben Aufgaben, keine zwölf neuen Blocktypen.
- Echte Komponenten, inklusive ihrer Varianten und Zustände, bleiben in versionierten Beispielpaketen. Die Gestaltung einer Vergleichsfrage und die Platzierung gehören zu Arve.
- Pilot «Animation» mit sechs Rollen, Dauer und Verlauf. Ein reales Kontaktbeispiel bleibt extern. Ein zweites System belegt die Wiederverwendbarkeit. Jede weitere Seite braucht eine eigene Entscheidung.
- Bei Migrationen wird pro Darstellung nachvollziehbar, welche fachliche Frage, Werte und Bedienmöglichkeiten erhalten bleiben. Die Redaktion vergleicht Entwurf und Veröffentlichung vor der Übernahme.

## Impact

Betroffen wären Modulbeiträge, Blockfelder, Redaktionsvorschau, kanonische Abschnitte, Vergleich, Portal, MCP, Suche, Export und Statik. Keine zweite Registry, kein universeller Seitendesigner, keine Ausführung von Kundencode in Arve. Bestehende URLs, Versionen und Publikationsgrenzen gelten weiter. Keine automatische Umstellung aller Seiten. Die 14 verschobenen Leitfäden bleiben globale Arve-Inhalte.

## Lesepfad

1. [50 Systemseiten und 14 globale Nachfolger](inventory.md) sowie [69 Komponentenseiten mit 425 Einzelproben](components.md)
2. [Git-Befunde, Beleggrenzen und Nachprüfung](history.md)
3. [Schablonenkatalog und Architektur](design.md) sowie [Pilot Bewegung](motion.md) · [Einzelprüfung Abstände](spacing.md) · [Einzelprüfung Interaktion](interaction.md)
4. [Verbindliche Anforderungen für eine spätere Umsetzung](specs/native-visual-specimens/spec.md) und [offene Aufgaben](tasks.md)

Der Change konkretisiert die Wahl der Darstellungsform aus [restore-handbook-presentations](../restore-handbook-presentations/proposal.md). Er nutzt [Modulbeiträge](../add-design-system-modules/START-HERE.md), [Seitendarstellungen](../decouple-page-presentations/proposal.md) und [kanonische Abschnitte](../canonical-page-structure/proposal.md). Die früheren Inventare bleiben als zeitgebundene Befunde erhalten.
