# Offene Umsetzung

Nur nach eigenem Implementierungsauftrag beginnen. Die Basis-OpenSpec muss die benötigten Registry-/Publikationsverträge bereitstellen; daraus folgt kein Auftrag, sämtliche Basisphasen zuerst oder gleichzeitig umzusetzen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen.

## 1. Abgestimmter Durchstich

- [x] 1.1 Inventar der aktiven Abschnittsrenderer und ihrer Datenquellen erstellen; Referenztexte im Code ausdrücklich markieren. **Umgesetzt:** [inventory.md](inventory.md) mit Auswahlmatrix, Renderergruppen, Datenquellen, Kopplungen und Seitentyp-Quellen; geprüfte Referenztext-Dateien mit `REFERENZINHALT`-Kommentar markiert (button, komponenten, interaktion, typografie, patterns).
- [x] 1.2 Darstellungsbeitrag mit Basis-Registry abstimmen; Seitentyp und Darstellung getrennt modellieren. **Umgesetzt:** `PresentationDescriptor` (ID, exakte Version, Bezeichnung, unterstützte Seitentypen, Eingabeform, Renderer-Schlüssel, benötigte Module) als Modulbeitrag `presentations`; Registry validiert Duplikate/Seitentypen/Renderer/Abhängigkeiten und löst nur exakte Versionen (kein Latest). Natives Modul `arve.page-presentations` mit vier Deskriptoren (Grundlagenübersicht, Farbkapitel, Pattern-Katalog, Komponentenkatalog). Tests in `presentations.test.ts`.
- [x] 1.3 Gemeinsame Seitentyp-Definition für Collection, Seitenbaum und API einführen, Schlüssel erhalten. **Umgesetzt:** `src/docs/page-types.ts` (Keys, Labels, `isPageType`), verwendet von Pages-Collection, `page-tree-api`, `page-tree-model` und den Vorlagen; Test `page-types.test.ts`.
- [x] 1.4 Eine generische Grundlagenübersicht mit expliziten Seitenbeziehungen als Pilot bauen. **Umgesetzt:** Seitenfeld `presentation {key, version}` (validiert gegen die Registry, in Freigabe-Hash und Export), Block `presentationCard` (Titel, Kurzbeschreibung, begrenzte Vorschau, stabile Zielseiten-Kennung) als Beitrag von `arve.page-presentations`, additive Migration (132 Seiten/900 Versionen erhalten), Routing: gebundene Darstellung vor System-/Slug-Heuristik, Legacy-Fallback; Referenzseite `shadcn-grundlagen` mit 8 expliziten Karten gebunden und im Browser geprüft. Der Feldname `key` statt `id` vermeidet die Payload-interne ID-Kollision.
- [ ] 1.5 Zwei isolierte Systeme mit unterschiedlichen Werten, umbenannter Seite und geänderter Blockreihenfolge prüfen.
- [ ] 1.6 Legacy-Vergleich, Fallback, Rechte sowie JSON-/MCP-/statische Parität prüfen; erst danach weitere Renderer migrieren.

## 2. Abschluss

- [ ] 2.1 Datenkompatibilität, ausgeführte Prüfungen und verbleibende Grenzen dokumentieren; Agenteneinstieg aktualisieren.
- [ ] 2.2 Releasefolgen gesondert beurteilen. Commit, Push und Veröffentlichung nur auf Nutzerauftrag.
