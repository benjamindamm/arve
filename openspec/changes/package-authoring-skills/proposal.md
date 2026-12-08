## Why

Der Autoren-Skill-Katalog liest aktuell nur Verzeichnisse unter `.agents/skills`, deren Namen einem festen Arve-Muster entsprechen. Unternehmen können damit keine eigenen Fragen und Anleitungen ergänzen, ohne Dateien im Arve-Projekt zu ändern. Ein Plugin-Verweis allein löst Herkunft, Paketaufnahme und nachvollziehbare Versionen noch nicht.

## What Changes

- Gebündelte Arve-Skills als unveränderte Standardquelle erhalten und zusätzliche deklarative Skill-Pakete aus administrativ bereitgestellten Verzeichnissen zulassen.
- Stabile, namespacierte Skill-IDs, exakte Paketversion, Datei-Hashes und explizite Referenzliste verwenden.
- Profil- und Plugin-Empfehlungen auf konkrete Skill-Identitäten beziehen; allgemeine Lesbarkeit von systembezogener Empfehlung unterscheiden.
- Gezieltes Lesen, Portalansicht und statischen MCP-Export um dieselben gepinnten Inhalte ergänzen.
- Kein automatisches Ausführen von Anweisungen aus heruntergeladenen Markdown-Dateien und keine Codeinstallation.

## Capabilities

### New Capabilities

- `authoring-skill-packages`: Autoren-Skills als versionierte Paketinhalte.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Das ist ein abgegrenzter Folgeentwurf zur noch nicht implementierten Basis-OpenSpec.

## Impact

Die Basis-OpenSpec kennt Skill-Referenzen als Plugin- und Profilbeiträge. Dieses Vorhaben definiert deren zusätzliche Paketquelle und Lesesicherheit. Es implementiert keine neue Plugin-Aktivierung und keinen weiteren MCP-Server. UI-Contracts-Bibliotheks-Skills behalten ihren eigenen Katalog und ihre Herkunft.

Betroffene Quellen, Entscheidungen und Prüfungen: [design.md](design.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe.
