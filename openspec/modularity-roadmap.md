# Modularisierung: Befunde und Reihenfolge

Stand: 8. Dezember 2026. **Alle Vorhaben sind Entwürfe.** Diese Übersicht priorisiert Arbeit; sie autorisiert keine Umsetzung. Die Quellen wurden gezielt gelesen, nicht das gesamte Projekt auf ungenutzten Code oder Sicherheitslücken geprüft.

## Geplante Änderungen

| Reihenfolge | Vorhaben | Problem | Abgrenzung |
| --- | --- | --- | --- |
| 1 | [Basis: Plugins und Inhaltsblöcke](changes/add-design-system-modules/START-HERE.md) | Registrierung, Aktivierung und veröffentlichte Datenprojektion sind noch verteilt | Führender Vertrag für Registry, Lebenszyklus, Profile, externe Beispiele und Export |
| 2 | [Übertragbare Seitendarstellungen](changes/decouple-page-presentations/proposal.md) | Hochwertige Darstellungen hängen teils an shadcn, Slugs oder Blocknachbarschaft | Ergänzt Seitenbindung und strukturierte Übersichten, baut keine zweite Registry |
| 3 | [Redaktionelle Suchmetadaten](changes/structure-discovery-metadata/proposal.md) | Feste Pattern-IDs und Quellenbeziehungen im generischen Suchcode | Inhalte tragen Suchwissen; Suche und Freigabe bleiben Kern |
| 4 | [Paketierbare Autoren-Skills](changes/package-authoring-skills/proposal.md) | Zusätzliche Fragen benötigen heute Dateien im Arve-Projekt | Versionierte Textpakete als Quelle für vorhandene Plugin-/Profilverweise |
| 5 | [Storybook-Adapter](changes/storybook-example-adapter/proposal.md) | Bestehende Storybook-Builds brauchen eine Brücke zu konformen Beispielpaketen | Werkzeuging auf der Paketseite; Basisarchitektur und Protokoll unverändert. **Nicht erforderlich (8. Dezember 2026)** – URL-Embeds und das Paketmodell decken das Einbetten ab. |
| 6 | [Kanonischer Seitenaufbau](changes/canonical-page-structure/proposal.md) | Seitenstruktur, Hierarchie, Skill-Bindung, Katalog und Versionen hängen an Systemnamen, Slugs und Code-Maps | Baut auf der Darstellungsbindung auf; Struktur-Schema bleibt Code-Vertrag, Instanzen, Rollen, Skills und Kategorien liegen in der Datenbank. Skill-Bindung optional; Bootstrap bleibt bis zur Neuarbeitung Entwurf. Allgemeine Arve-Leitfäden werden global (`pageScope: global`), nicht Teil eines Systems. Produktschicht: eigener Change `arve-product-ui` (Reihenfolge 7), nicht Teil dieses Auftrags. |
| 7 | [Arve-Produktoberfläche](changes/arve-product-ui/proposal.md) | Portal und Handbuch haben keine gemeinsame UI-Schicht; Fokus, Grössen und Zustände sind je Fläche neu gebaut | Beauftragt für Portal/Handbuch: Base UI + Tailwind v4 + shadcn/ui als interner Quellcode; Admin/MCP spätere Wellen. Inhaltsrenderer und dokumentierte Systeme unverändert. |

Reihenfolge 2 bis 7 ist eine Empfehlung nach dem Basisdurchstich. Die Folgevorhaben sind voneinander weitgehend unabhängig; der kanonische Seitenaufbau baut auf der Darstellungsbindung aus Reihenfolge 2 auf. Nicht alle Basisphasen müssen abgeschlossen sein; vor Beginn müssen aber die jeweils benötigten gemeinsamen Verträge stabil sein. Ein ausgewählter Auftrag darf auf einen kleinen Pilot begrenzt bleiben.

## Bereits von der Basis abgedeckt

| Befund | Zuständig | Kein weiteres paralleles Proposal |
| --- | --- | --- |
| Blockdefinitionen, Admin-Metadaten, Renderer und Suchtext getrennt | `module-registry` | Descriptor und Adapter konsolidieren |
| Globale UI-Contracts-Integration und feste Demo-Imports | `system-module-lifecycle`, `extension-previews` | Vorhandenen Connector adaptieren, externe Framework-Projekte anbinden |
| Gemeinsame Kapitelstruktur und feste Einstiegsfamilien | `handbook-profiles` | Profile und explizite Zuordnung, keine Firmenantworten kopieren |
| Strenge Export-Picklisten und fehlende Modulmetadaten | `module-publication-portability` | Bewusste Formaterweiterung mit v1-Kompatibilität |

## Bewusst keine optionalen Plugins

- Rechte, Freigabe und Historie: durchgängiger Kern, kein Schalter zur Umgehung.
- Seitenbaum, bekannte Seitentypen und Quellen: gemeinsame Grundfunktionen. Ihre internen Definitionen sollen konsistent sein.
- Lesender MCP und veröffentlichter Datenzugang: gemeinsame Infrastruktur. Plugins liefern Beiträge über Adapter, keine konkurrierenden Server.
- Sicherheitsprüfung und Bootstrap-Validierung: explizite Verträge und Tests, nicht pro Plugin frei austauschbar.

## Nicht vorschnell zusätzlich umbauen

Die shadcn-Referenzeinrichtung ist bereits über `ARVE_BOOTSTRAP_REFERENCE=0` deaktivierbar. Ein separates Referenzpaket könnte später die Imagegrösse reduzieren, ist aktuell aber kein belegter notwendiger Umbau. Das gewünschte vollständige Referenzsystem beim Erststart muss erhalten bleiben. Die Referenz weder löschen noch versehentlich in eine leere Profilvorlage verwandeln.

Arves eigene Produktseiten bleiben fest im Code. Sie brauchen allein wegen eines Modulsystems keinen CMS-Seitenbaum. Bestehende globale Layouts müssen nicht für jedes Design-System als frei ausführbare Templates angeboten werden.

## So bearbeitet ein nächster Agent die Proposals

1. Gewählten Auftrag und dessen Proposal lesen; für gemeinsame Begriffe den Basis-Einstieg nutzen.
2. Nur betroffene Quellen aus `design.md` nachprüfen. Beobachtungen gegen den aktuellen Code verifizieren.
3. Benötigte gemeinsame Verträge prüfen; Abhängigkeiten nicht durch eine zweite Architektur umgehen.
4. `specs/` und offene `tasks.md` als Abnahmegrundlage verwenden.
5. Kein Status „4/4 Dokumente vollständig“ als implementierte Funktion ausgeben. Historische Berichte nicht vollständig nachladen.

Prüfung aller Entwürfe: `openspec validate --all --strict --no-interactive`.
