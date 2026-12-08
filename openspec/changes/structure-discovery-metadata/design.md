# Suchbegriffe und Quellenbeziehungen redaktionell pflegen

## Context

Geprüft am 8. Dezember 2026 im Arve-Repository auf Basis des Anwendungscodes von Commit `6de8799ac386217eb9109349d5594002a810327d`. Beobachtungen sind Quellbefunde, kein Laufzeitnachweis.

| Quelle | Beobachtung |
| --- | --- |
| [src/docs/published-documentation.ts](../../../src/docs/published-documentation.ts) | `patternDiscoveryAliases`, `guidanceDiscovery` und die Sonderbehandlung für `UX-021` stehen im gemeinsamen Datenzugang; sie verweisen auf feste Slugs und Blockschlüssel. |
| [src/docs/system-home-template.ts](../../../src/docs/system-home-template.ts) | Aufgabenfamilien und Fallback-Ziele sind im Code festgelegt; Strukturprofile der Basis-OpenSpec sollen deren fachliche Zuordnung künftig liefern. |
| [src/docs/documentation-data.ts](../../../src/docs/documentation-data.ts) | Gemeinsamer Live-/Snapshot-Zugang ist vorhanden und soll auch diese Daten transportieren. |

## Goals / Non-Goals

Die Basis-OpenSpec definiert veröffentlichte Modulprojektionen und Profile. Dieses Folgevorhaben ergänzt redaktionelle Suchmetadaten bestehender Inhalte. Es verändert weder den MCP-Transport noch baut es eine neue Suchmaschine. Der Such- und Freigabekern bleibt immer aktiv, keine pro System abschaltbare Rechteprüfung.

Keine Anwendungscode-, Datenbank- oder Releaseänderung im jetzigen Auftrag. Kein eigenständiges Plugin-System neben der [Basis](../add-design-system-modules/START-HERE.md).

## Decisions

Vorgeschlagen sind begrenzte Listen von Synonymen und Nutzeraufgaben sowie explizite Beziehungen zu veröffentlichten Seiten oder stabilen Abschnitts-IDs. Die genaue Speicherung ist vor Umsetzung anhand der vorhandenen Block-IDs und Publikationshashes zu wählen. Für stabile Abschnitts-IDs kann auf das Identitätsmodell der Basis aufgebaut werden (portables, serverseitig erzeugtes `blockId`, das den Exportstrip der eingebauten `id` überdauert; `blockName` bleibt das bestehende redaktionelle Namensfeld); ein zweites ID-Schema entsteht nicht. Beziehungen dürfen nicht ausschliesslich von frei veränderlichen Überschriften oder Slugs abhängen. Bestehende globale Pattern-Kurznummern sind allein kein eindeutiger systemübergreifender Schlüssel.

Jeder Suchtreffer zeigt seine Quelle, den Geltungsbereich und den redaktionellen Stand. Ein Verweis darf erläutern, warum eine Quelle zu einer Aufgabe passt, aber keine neue Regel zwischen den Quellen erfinden. Die Einstufung als allgemeine Regel benötigt die normale Inhaltsprüfung; Synonyme und Beziehungsbeschreibungen können eine Beispielentscheidung nicht aufwerten. Ein Link zu einer allgemeinen Regel macht die verweisende Beispielseite nicht selbst zur allgemeinen Vorgabe.

Metadaten gehören zum freizugebenden Inhalt und beeinflussen dessen Snapshot. Entwürfe werden nicht indiziert. Nicht veröffentlichte oder entfernte Ziele werden nicht als abrufbare Empfehlungen angeboten. Verwaiste Beziehungen werden Autoren zur Klärung angezeigt, statt auf ähnlich benannte Abschnitte umgebogen zu werden. Systemübergreifende Verweise bleiben im ersten Durchstich ausgeschlossen, damit gleiche Kurz-IDs nicht Inhalte vermischen.

Die vorhandenen festen Zuordnungen werden zunächst inventarisiert und nur für ihren belegten Referenzbestand als Legacy-Daten beibehalten. Eine Überführung erzeugt prüfbare Vorschläge; sie erfindet keine neue Freigabe. Erst nach bestätigter Übernahme und Bestandsvergleich können die Sonderfälle aus dem generischen Suchcode verschwinden. Für andere Systeme ohne diese Metadaten funktioniert die normale Textsuche weiter.

## Risks / Trade-offs

Eine rein technische Entkopplung kann fehlende Fachentscheidungen nicht ersetzen. Bestandsschutz und explizite Herkunft gehen einer pauschalen Vereinheitlichung vor. Neue Felder müssen im Admin, Freigabemodell, Import und Export gemeinsam berücksichtigt werden; ein ausgeblendetes Feld oder eine zusätzliche Registry allein genügt nicht.

## Migration Plan

Zuerst gezieltes Inventar und Vertragsabgleich mit der Basis, dann ein isolierter Pilot und nachgewiesene Kompatibilität. Bestehende Datenpfade erhalten; additive Migrationen und Rückkehr zur gesicherten Datenbank vorsehen. Keine automatische Veröffentlichung übernommener Metadaten. Details: [tasks.md](tasks.md).

## Open Questions

Welche bestehenden Abschnitts-IDs sind stabil genug für Beziehungen? Soll Geltungsbereich pro Abschnitt oder pro Block gespeichert werden? Vor Datenmodellierung prüfen; keine neue fachliche Einstufung aus Suchtext ableiten.
