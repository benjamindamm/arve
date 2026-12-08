# Offene Umsetzung

Nur nach eigenem Implementierungsauftrag beginnen. Die Basis-OpenSpec muss die benötigten Registry-/Publikationsverträge bereitstellen; daraus folgt kein Auftrag, sämtliche Basisphasen zuerst oder gleichzeitig umzusetzen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen.

## 1. Abgestimmter Durchstich

- [x] 1.1 Feste Suchaliases und Quellenverknüpfungen inventarisieren; Herkunft und tatsächlichen Referenzbestand belegen. **Umgesetzt:** [inventory.md](inventory.md) mit Pattern-Aliassen, fünf Guidance-Einträgen, UX-021-Sonderfall, Legacy-Layout-Aliassen, Startseiten-Fallback und Vorschlag für das begrenzte Metadatenschema.
- [x] 1.2 Stabile systembezogene Abschnittsidentitäten und begrenztes Metadatenschema festlegen; Freigabehash einbeziehen. **Umgesetzt:** `searchMetadata` (Synonyme, Guidance, Patterns, Relationen) mit Limits und `normalizeSearchMetadata`; im Freigabehash, Systemexport und Snapshot.
- [x] 1.3 Admin-Felder, Zielprüfung und öffentliche Projektion implementieren; keine freien Code-/Prompt-Felder schaffen. **Umgesetzt:** JSON-Feld im Admin, serverseitige Normalisierung/Ziel-/Abschnitts-/Pattern-Prüfung, Projektion in Suche/MCP/Statik; keine Code- oder Promptfelder.
- [x] 1.4 Legacy-Zuordnungen als prüfbare Vorschläge erhalten und nach Abnahme den generischen Sonderfallcode ablösen. **Umgesetzt:** Zuordnungen in `scripts/content/legacy-discovery.ts` als Seed, in die shadcn-Seiten übernommen; `published-documentation.ts` enthält keine festen Pattern-IDs/Slugs mehr.
- [x] 1.5 Zwei Systeme mit gleichen Slugs/Kurz-IDs, umbenannten und entfernten Zielen sowie Entwurfsmetadaten prüfen. **Geprüft:** Normalisierungs-/Hook-Tests (gleiche Pattern-Kennung bleibt seitengebunden, fehlende/umbenannte Ziele werden abgelehnt, vertrauensvolle Seeds überspringen Lookups); Suche liest nur veröffentlichte Seiten des jeweiligen Systems. Entwurfsmetadaten erscheinen nicht im öffentlichen Index.
- [x] 1.6 Suchqualität und kompakte MCP-Antworten mit bisherigen Aufgaben vergleichen; Live-/statische Parität ohne neue fachliche Behauptungen nachweisen. **Geprüft:** UX-021-Aliasse und drei verwandte Guidance-Ziele identisch zu vorher; fünf Guidance-Treffer; `check:static` und `check:mcp:static` grün; statische Suche liest denselben Snapshot.

## 2. Abschluss

- [x] 2.1 Datenkompatibilität, ausgeführte Prüfungen und verbleibende Grenzen dokumentieren; Agenteneinstieg aktualisieren. **Umgesetzt:** [docs/contracts/search-metadata.md](../../../docs/contracts/search-metadata.md), Einstieg in [AGENTS.md](../../../AGENTS.md).
- [x] 2.2 Releasefolgen gesondert beurteilen. Commit, Push und Veröffentlichung nur auf Nutzerauftrag. **Beurteilt:** additive Spalte, bestehende Seiten ohne Metadaten bleiben suchbar; Release bleibt bis zum Abschluss der übrigen Vorhaben zurückgestellt.
