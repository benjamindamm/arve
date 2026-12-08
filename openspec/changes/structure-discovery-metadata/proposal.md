## Why

Die gemeinsame Suche enthält feste Pattern-IDs, Abschnittsschlüssel, englische Erklärungstexte und Verknüpfungen zwischen konkreten Quellen. Ein zweites System mit anderen Schlüsseln kann solche Beziehungen nicht selbst pflegen; gleiche IDs können unbeabsichtigt dieselben Vorschläge auslösen. Suchwissen sollte den veröffentlichten Inhalten gehören, nicht einem Produkt-spezifischen Suchalgorithmus.

## What Changes

- Synonyme, Nutzeraufgaben und explizite Quellenbeziehungen als strukturierte, mit dem Inhalt veröffentlichte Metadaten führen.
- Beziehungen auf stabile Seiten-/Abschnittsidentitäten im selben System beziehen und bei Umbenennung erhalten.
- Allgemeine Regel, lokale Beispielentscheidung und beobachteten Pattern-Kandidaten ausdrücklich unterscheiden; Suchmetadaten erzeugen keine fachliche Freigabe.
- Feste Referenz-Zuordnungen gezielt in einen dokumentierten Legacy-Datensatz überführen, nicht auf andere Systeme anwenden.
- Gemeinsame Projektion für Suche, MCP und statischen Export verwenden; Empfehlungen bleiben Navigation zu einer Quelle.

## Capabilities

### New Capabilities

- `editorial-discovery-metadata`: Suchbegriffe und Quellenbeziehungen redaktionell pflegen.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Das ist ein abgegrenzter Folgeentwurf zur noch nicht implementierten Basis-OpenSpec.

## Impact

Die Basis-OpenSpec definiert veröffentlichte Modulprojektionen und Profile. Dieses Folgevorhaben ergänzt redaktionelle Suchmetadaten bestehender Inhalte. Es verändert weder den MCP-Transport noch baut es eine neue Suchmaschine. Der Such- und Freigabekern bleibt immer aktiv, keine pro System abschaltbare Rechteprüfung.

Betroffene Quellen, Entscheidungen und Prüfungen: [design.md](design.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe.
