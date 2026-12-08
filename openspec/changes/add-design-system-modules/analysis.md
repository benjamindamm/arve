# Ist-Zustand und notwendige Entkopplung

Analysierter Stand: Arve 0.3.0, Commit `6de8799ac386217eb9109349d5594002a810327d`. Quellprüfung am 8. Dezember 2026; keine neue Funktionsimplementierung und kein vollständiges Laufzeitaudit.

## Bereits vorhanden

| Bereich | Beleg im Repository | Bewertung |
| --- | --- | --- |
| Mehrere Systeme | [DesignSystems](../../../src/collections/DesignSystems.ts) | Eigene Identität, Startseite, Release und Portalgestaltung; noch keine Modulkonfiguration oder deren Freigabe |
| Gemeinsame Seitentypen | [page-templates](../../../src/docs/page-templates.ts) | Vier fachliche Vorlagen: Grundlage, Layout, Pattern, Komponente; sie sind kein Modulsystem |
| Gleicher Einstieg | [system-home-template](../../../src/docs/system-home-template.ts), [home-template](../../../src/collections/home-template.ts) | Überschriften und Ziele editierbar, Aufgabenfamilien und Rückfallziele im Code |
| Inhaltsbausteine | [Pages](../../../src/collections/Pages.ts) | 13 Blocktypen fest registriert; davon sieben generische Proben für Farbe, Kontrast, Typografie, Abstand, Layout und Komponenten |
| Darstellungen | [Content](../../../src/docs/content.tsx) | Statische Imports und Verzweigungen nach `blockType`; noch kein gemeinsamer Moduladapter |
| Editor | [editor-fields](../../../src/admin/editor-fields.ts) | Gruppen, Vorschaubilder und Tabs vorhanden; Metadaten pro Block separat gepflegt, keine Systemaktivierung |
| UI Contracts | [Payload-Plugin](../../../src/contracts/payload/plugin.ts), [Config](../../../src/payload.config.ts) | Tatsächliches Plugin mit Feldern, Hooks, Sammlung und Endpunkt; `enabled` ist eine Config-/Build-Entscheidung und wird aktuell global aktiviert |
| Komponentenbeispiele | [demo-registry](../../../src/docs/demo-registry.ts), [demo](../../../src/docs/demo.tsx), [component-pages](../../../src/docs/component-pages.ts) | Vier native Spartan-Beispiele; Einträge, Imports und zusätzliche shadcn-Bedingung sind codegebunden |
| Autoren-Skills | [authoring-skills](../../../src/docs/authoring-skills.ts) | Lokale Dateien gezielt und pfadsicher lesbar; alle registrierten Arve-Skills unabhängig vom gewählten System verfügbar |
| Gemeinsamer Datenzugang | [documentation-data](../../../src/docs/documentation-data.ts), [live-provider](../../../src/mcp/live-provider.ts) | Live- und Snapshot-Adapter als gute Grundlage; Modulzustand fehlt im Modell |
| MCP-/Suchtext | [published-documentation](../../../src/docs/published-documentation.ts), [mcp-model](../../../src/docs/mcp-model.ts) | Vollständige Daten und schrittweises Lesen vorhanden; einzelne Blockprojektionen und kompaktes Metadateninventar brauchen explizite Modulerweiterung |
| Freigabe | [publication](../../../src/access/publication.ts) | Inhaltshash, gespeicherte Freigabe und unveränderlicher Auditpfad für Seiten/Implementierungen; nicht direkt für neue Konfigurationssammlung verallgemeinert |
| Portabler Bestand | [export-system](../../../scripts/lib/export-system.ts), [bootstrap-format](../../../scripts/lib/bootstrap-format.ts) | Explizite Feldlisten und strenge Schemaprüfung erhalten Daten; neue Modul-/JSON-Felder benötigen bewusste Formatunterstützung |
| Statische Veröffentlichung | [export-mcp-data](../../../scripts/export-mcp-data.ts), [export-static-assets](../../../scripts/export-static-assets.ts) | Gehashte Ressourcen und unveränderliche MCP-Exporte vorhanden; keine Module, Profile oder Erweiterungspakete im Inventar |

## Was nicht bereits funktioniert

- Kein Aktivierungsschalter pro Design-System und keine freigegebene Modulkonfiguration.
- Keine Registry, die gemeinsam Admin-Auswahl, Speichern, Rendern und semantische Datenprojektion steuert.
- Ein Ausblenden von Editorfeldern würde weder API-Schreibzugriffe noch MCP-Ausgabe oder statische Exporte verändern.
- Das Ausschalten des vorhandenen Payload-Plugins entfernt seine Config-Beiträge; das ist keine sichere Aufbewahrungsstrategie für bestehende Daten.
- Eigene React-/Angular-Dateien lassen sich nicht durch einen CMS-Datensatz in den bestehenden Build aufnehmen.
- Die jetzige Demo-Registry reicht nicht: Auch der Renderer und das veröffentlichte Komponentenmodell enthalten feste Annahmen.
- Der strenge Bootstrap-Validator unterstützt derzeit keinen generischen JSON-Feldtyp für Erweiterungs-Props. Einfach ein `json`-Feld ergänzen würde den Export-/Importweg nicht automatisch funktionsfähig machen.
- System-Einstellungen werden heute unmittelbar gespeichert. Für Moduländerungen ist ein eigener veröffentlichter Konfigurationsstand erforderlich; bestehende Einstellungen erhalten dadurch nicht stillschweigend eine neue Semantik.

## Fachliche Gliederung und Module trennen

„Farben“ ist ein fachliches Kapitel. „Farbproben“ ist eine Fähigkeit, dieses Kapitel anschaulich zu gestalten. Die bisherigen Gespräche haben beides teilweise als Modul bezeichnet. Für die Umsetzung wird diese Unterscheidung verbindlich:

- Seitentypen definieren Autorenfragen.
- Strukturprofile definieren empfohlene Kapitel und deren Zuordnung.
- Module liefern zusätzliche Werkzeuge und Darstellungen.
- Seiten enthalten eigene Inhalte und konkrete Bausteine.

## Sinnvolle erste Zuordnung

| Geplante Modul-ID | Vorhandene Beiträge | Nicht automatisch enthalten |
| --- | --- | --- |
| `arve.color-specimens` | `colorPalette`, `contrastComparison` | Firmenpalette oder Farbenkapitel |
| `arve.typography-specimens` | `typographySpecimen` | Schriftdateien oder vorgeschriebene Typografie |
| `arve.spacing-specimens` | `spacingScale`, `spacingExample` | Firmenspezifische Rasterregeln |
| `arve.layout-specimens` | `layoutSpecimen` | Vollständiger Seitentypenkatalog |
| `arve.component-specimens` | `componentSpecimen` | Funktionierende Bibliotheksimplementierungen |
| `arve.ui-contracts` | Bestehender Connector, Auswahl und publizierte Contract-Referenzen | Pflicht zur Verwendung von Contracts |
| `arve.external-examples` | Neu zu bauen: Paketkatalog, allgemeiner Baustein und Browser-Host | Nachgeladene Payload- oder Node-Plugins |

Text, Quellen, einfache Empfehlungen, Rollen, Versionen, Seitenbaum und lesender MCP gehören zum Kern. Bestehende fest kodierte Referenzstudien benötigen einen Lesekompatibilitätspfad; sie werden nicht durch neue Unternehmensprofile vervielfältigt.

## Konsequenz für die Reihenfolge

Zuerst das Zustandsmodell und gemeinsame Adapter an vorhandenen Bausteinen beweisen. Danach leere Strukturprofile. Erst dann externe Pakete und echte Framework-Beispiele. Ein reiner Schalter im Admin würde die wesentlichen Probleme in API, Veröffentlichung, MCP und Export ungelöst lassen.
