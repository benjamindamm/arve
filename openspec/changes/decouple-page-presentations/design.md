# Seitendarstellungen unabhängig von Systemnamen

## Context

Geprüft am 8. Dezember 2026 im Arve-Repository auf Basis des Anwendungscodes von Commit `6de8799ac386217eb9109349d5594002a810327d`. Beobachtungen sind Quellbefunde, kein Laufzeitnachweis.

| Quelle | Beobachtung |
| --- | --- |
| [src/app/(docs)/systems/[system]/[...section]/page.tsx](../../../src/app/%28docs%29/systems/%5Bsystem%5D/%5B...section%5D/page.tsx) | `foundationsOverview`, `colorPage`, `patternCatalog`, `componentCatalogue` und `loadPageRework` sind teilweise an shadcn gebunden; weitere Auswahl erfolgt über `blockName`. |
| [src/docs/foundations-overview.tsx](../../../src/docs/foundations-overview.tsx) | `firstLink(blocks[index + 1])` verbindet Studie und Ziel über Nachbarschaft; `interaction-overview` wird gesondert behandelt. |
| [src/docs/page-templates.ts](../../../src/docs/page-templates.ts) | Inhaltliche Seitentypen existieren bereits und sind nicht gleichbedeutend mit visuellen Darstellungen. |
| [src/admin/page-tree-api.ts](../../../src/admin/page-tree-api.ts) | Eine eigene Seitentyp-Allowlist steht neben den Vorlagendefinitionen. |
| [src/admin/page-tree-model.ts](../../../src/admin/page-tree-model.ts) | Weitere Seitentyp-Bezeichnungen werden separat gepflegt. |

## Goals / Non-Goals

Die Basis-OpenSpec liefert Plugin-Registry, Aktivierung, Profile und Blockadapter. Dieses Folgevorhaben behandelt die Auswahl und Struktur kompletter Seitendarstellungen. Es ersetzt weder deren Lifecycle noch die Profildefinition. Basis muss mindestens eine stabile Registry- und Publikationsschnittstelle bereitstellen.

Keine Anwendungscode-, Datenbank- oder Releaseänderung im jetzigen Auftrag. Kein eigenständiges Plugin-System neben der [Basis](../add-design-system-modules/START-HERE.md).

## Decisions

Die fachliche Eigenschaft `pageType` bleibt erhalten. Eine zusätzliche optionale Darstellungsbindung benennt stabile Darstellungs-ID und exakte Version. Ihr konkreter Feldname wird erst nach Prüfung des endgültigen Registry-Vertrags festgelegt. Der Descriptor beschreibt unterstützte Seitentypen, benötigte Plugins, strukturierte Eingaben, Renderer und semantische Projektion. Die Bindung wird als Seiteninhalt freigegeben und exportiert.

Eine Grundlagenübersicht verwendet beispielsweise eine Liste aus Titel, kurzer Beschreibung, erlaubter schematischer Vorschau und expliziter Seitenbeziehung. Änderungen an der Blockreihenfolge verändern diese Beziehungen nicht. Der vorhandene allgemeine Inhaltsrenderer bleibt die sichere Standarddarstellung. Fehlende oder deaktivierte Darstellungen führen auf ihn beziehungsweise eine gespeicherte Alternative zurück, ohne Inhalte zu verwerfen.

Bestehende Seiten ohne neue Bindung behalten zunächst ihre bisherige Darstellung. Eine Bestandsaufnahme prüft für jeden alten Renderer, ob Texte und Werte aus der DB stammen oder innerhalb des React-Codes feststehen. Nur wirklich allgemeine Darstellungen werden direkt wiederverwendbar. Referenzspezifische Studien bleiben als solche gekennzeichnet; eine neue Firma erbt daraus keine Regeln. Migrationen schlagen Bindungen vor und zeigen Unterschiede, veröffentlichen sie aber nicht automatisch.

Der Pilot bindet `presentation {key, version}` am Seitenobjekt (der Feldname `key` vermeidet die reservierte Payload-ID) und speichert Karten als `presentationCard`-Blöcke mit Titel, Kurzbeschreibung, begrenzter Vorschau und stabiler Zielseiten-Kennung (`pageSlug`). Kartenziele werden beim Rendern gegen die Seiten desselben Systems aufgelöst; der Export bleibt damit unabhängig von Datenbank-IDs. Ohne Bindung oder bei fehlender Darstellung greift die bisherige Auswahl.

Die Seitentyp-Definition wird intern zusammengeführt, nicht als abschaltbares Feature ausgelagert. Speichern, Navigation und Import müssen dieselben bekannten Schlüssel akzeptieren. Bestehende Datenpfade und Schlüssel bleiben unverändert. Zusätzliche native Renderer erfordern weiterhin einen Standard-Build; externe Beispiele verwenden den bereits geplanten generischen Host.

## Risks / Trade-offs

Eine rein technische Entkopplung kann fehlende Fachentscheidungen nicht ersetzen. Bestandsschutz und explizite Herkunft gehen einer pauschalen Vereinheitlichung vor. Neue Felder müssen im Admin, Freigabemodell, Import und Export gemeinsam berücksichtigt werden; ein ausgeblendetes Feld oder eine zusätzliche Registry allein genügt nicht.

## Migration Plan

Zuerst gezieltes Inventar und Vertragsabgleich mit der Basis, dann ein isolierter Pilot und nachgewiesene Kompatibilität. Bestehende Datenpfade erhalten; additive Migrationen und Rückkehr zur gesicherten Datenbank vorsehen. Keine automatische Veröffentlichung übernommener Metadaten. Details: [tasks.md](tasks.md).

## Open Questions

Welche vorhandenen Seiten-Reworks lassen sich ohne eingebettete Referenzinhalte verallgemeinern? Welche Semantik benötigt eine Übersicht zusätzlich zum generischen Inhaltsbaum? Vor Migration je Renderer beantworten.
