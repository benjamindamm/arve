## Why

Arve 0.3.0 bietet editierbare Design-Systeme, aber Darstellungen, Vorlagen und Integrationen sind an mehreren Stellen fest registriert. Unternehmen brauchen gemeinsame Strukturen und zuschaltbare Funktionen pro System sowie eigene Beispiele, während sie dasselbe öffentliche Container-Image verwenden.

## What Changes

- Module als native Payload-/Arve-Plugins mit einem oder mehreren Inhaltsblöcken beziehungsweise Integrationsbeiträgen kapseln. Einen zentralen Modulkatalog einführen, aus dem Schema, Admin-Auswahl, Renderer, Skill-Zuordnung und veröffentlichte Datenansicht ihre Registrierungen beziehen.
- Module pro Design-System mit überprüfbarer, versionierter Konfiguration aktivieren oder deaktivieren; bestehende Inhalte und Veröffentlichungen erhalten.
- Fachliche Kapitel und Seitentypen von Funktionsmodulen trennen. Gemeinsame Kapitelstrukturen als versionierte Strukturprofile anbieten.
- Vorhandene generische Proben und die UI-Contracts-Anbindung schrittweise als native Module kapseln.
- Einen allgemeinen Baustein für externe Darstellungen und echte Komponentenbeispiele hinzufügen. Unternehmenspakete enthalten Definitionen und separat gebaute Browser-Beispiele; sie verändern keinen Arve-Servercode.
- Modulzustand, Paketbindung und semantische Darstellung gemeinsam in Portal, MCP, JSON-Import/-Export und statischem Handbuch berücksichtigen.
- Bestandsdaten über einen Kompatibilitätsmodus erhalten. Bestehende Blocktypen und URLs nicht umbenennen. Neue Datenbankfelder benötigen eine additive Migration.

Das ist ein neuer Standard-Arve-Release, keine bereits vorhandene Fähigkeit von Image 0.3.0. Anschliessend benötigt ein Unternehmen für die Aktivierung vorhandener Module oder externe Pakete keinen eigenen Arve-Build.

## Capabilities

### New Capabilities

- `module-registry`: Stabile Moduldefinitionen, native Registrierung, Verfügbarkeit, Versionen und Abhängigkeiten.
- `system-module-lifecycle`: Systembezogene Aktivierung, Freigabe, Deaktivierung, Wiederaktivierung und API-Regeln.
- `handbook-profiles`: Gemeinsame, anpassbare Kapitelstrukturen ohne kopierte Referenztexte.
- `extension-previews`: Deklarative Erweiterungspakete mit getrennten Browser-Beispielen und kontrollierter CMS-Auswahl.
- `module-publication-portability`: Einheitliche veröffentlichte Daten für Portal, MCP und portable Exporte; Umgang mit fehlenden Modulen.

### Modified Capabilities

Keine vorhandenen OpenSpec-Spezifikationen. Diese Einführung dokumentiert neue Anforderungen; sie behauptet keine vollständige Baseline-Spezifikation des bestehenden Arve-Verhaltens.

## Impact

Betroffen sind die Payload-Konfiguration und Sammlungen, Admin-Editor und Seitenbaum, Darstellungsregistrierung, Autoren-Skill-Katalog, Freigabe- und Snapshot-Bildung, MCP-Provider sowie Bootstrap-/Export- und statische Build-Pfade. Konkrete Stellen stehen in `analysis.md`.

Für Bestandsinstallationen gilt: keine automatischen Löschungen, keine erzwungenen neuen Freigaben vorhandener Seiten und keine stillen Änderungen gespeicherter Fachtexte. Neue Paketformate und Schema-Erweiterungen müssen separat versioniert werden. UI Contracts bleibt unabhängig und optional; ein Paketname muss nicht dem Handbuch-Komponentennamen entsprechen.
