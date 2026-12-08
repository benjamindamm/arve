# Inventar: Abschnittsrenderer und Datenquellen

Stand: 8. Dezember 2026. Grundlage: Quellcode, kein Laufzeitnachweis. Aufgabe 1.1.

## Auswahl im Abschnittsrouting

`src/app/(docs)/systems/[system]/[...section]/page.tsx` wählt die Darstellung über vier Mechanismen:

| Mechanismus | Quelle | Kopplung |
| --- | --- | --- |
| Blockname `layout-guide` | Seiteninhalt | fest im Code |
| Blockname `pilot-scope` | Seiteninhalt | fest im Code |
| Blockname `data-viz-guide` | Seiteninhalt | fest im Code |
| Abschnitts-Slug + `system === 'shadcn'` | URL und Systemname | fest im Code |
| `section === 'grundlagen'` + shadcn | URL und Systemname | fest im Code |
| `section === 'farben'` + shadcn | URL und Systemname | fest im Code |
| `section === 'patterns'` + shadcn | URL und Systemname | fest im Code |
| `section === 'komponenten'` + shadcn | URL und Systemname | fest im Code |
| `section.startsWith('content-layout-')` + shadcn | URL und Systemname | fest im Code |
| sonst | generischer Inhaltsrenderer | sicherer Standard |

## Renderer-Gruppen

1. **Generischer Standard:** `TemplateContent` + `Content` + `DesignResourceLinks`; Daten vollständig aus der DB.
2. **Spezialrenderer (shadcn-gebunden):** `FoundationsOverview`, `ColorPage`, Pattern-Katalog, Komponentenkatalog, `ContentLayoutExample`; Daten teils aus der DB, teils fest im Code.
3. **Blocknamen-Renderer:** `LayoutGuide`, `LayoutPilot`, `DataVisualizationGuide`; Auswahl über Blocknamen, Inhalte gemischt.
4. **48 Abschnitts-Reworks** (`src/docs/page-reworks/registry.ts`): nur für `system === 'shadcn'`, Auswahl über den Abschnitts-Slug; feste Demo- und Referenztexte neben DB-Inhalten.

## Datenquellen und Kopplungen

- **DB-Inhalte:** `page.content` (Text-, Study-, Specimen-, Workflow-Blöcke), `page.summary`, Templatefelder, `contract`, `demo`, `implementations`.
- **Feste Referenztexte im Code** (Auswahl, markiert mit `REFERENZINHALT`-Kommentar, wo geprüft):
  - `page-reworks/button.tsx` – „Statische Vergleiche · Live-Beispiel separat bedienbar.“, Specimen „Änderungen speichern“, „Abbrechen“, „Zur Projektübersicht“, „Hier klicken“.
  - `page-reworks/komponenten.tsx` – „Vier lokale Beispiele und Gestaltungsstudien“.
  - `page-reworks/interaktion.tsx` – „Darstellung vergleichen“, „Gestaltungsmuster · die vier Zustände sind hier fest dargestellt.“
  - `page-reworks/typografie.tsx` – „Klare Orientierung“ und weitere feste Probenlabels.
  - `page-reworks/patterns.tsx` – „Ablaufvorschau“ und feste Workflow-Daten.
  - `foundations-overview.tsx` – `interactionCopy`, feste Kartenlabels; **Nachbarschaftslogik** `firstLink(blocks[index + 1])` verbindet Studie und Ziel über die Blockreihenfolge.
  - `color-page.tsx` – feste Linktexte („Farben anwenden …“, „Zur Farbpalette“).
  - `data-visualization-guide.tsx`, `layout-guide.tsx`, `layout-pilot.tsx` – feste Beispiel- und Beschriftungstexte neben DB-Inhalten.
  - `page-type-*.tsx`, `content-layout-*.tsx`, `card-grid-*.tsx`, `stacked-section-cards.tsx`, `wide-single-card.tsx`, `narrow-single-card.tsx`, `main-sidebar.tsx`, `page-layouts.tsx`, `layout.tsx`, `release-stand.tsx`, `technische-anbindung.tsx` – feste Demo-/Vorschautexte; im Einzelnen beim Migrieren zu prüfen.
- **Systemkopplung:** `foundationsOverview`, `colorPage`, `patternCatalog`, `componentCatalogue`, `ContentLayoutExample` und alle Reworks prüfen `system === 'shadcn'`.
- **Slug-Kopplung:** `ReworkedPage` über den Abschnitts-Slug; `related`-Links fest auf `/systems/shadcn/...`.
- **Reihenfolge-Kopplung:** `foundations-overview` (Nachbarblock), `content-layout-*` (letzter Block als Quelle), Reworks mit `lines(find('blockName'))`-Reihenfolgen.

## Seitentyp-Definitionen

Vor Aufgabe 1.3 gab es drei Quellen: `pageTemplates` (4 Schlüssel), eine Inline-Allowlist in `page-tree-api.ts` (6 Schlüssel) und `pageTypeNames` in `page-tree-model.ts`. Jetzt gemeinsame Definition in `src/docs/page-types.ts` (`overview`, `foundation`, `layout`, `pattern`, `component`, `guide`); Collection, API, Seitenbaum und Vorlagen beziehen Schlüssel und Labels daraus. Schlüssel unverändert.

## Folgerungen für 1.2/1.4

- Darstellung und Seitentyp sind getrennt: `pageType` bleibt fachlich, die Darstellung wird eine eigene, versionierte Bindung.
- Der generische Renderer bleibt Standard; fehlende/deaktivierte Darstellungen fallen darauf zurück.
- Die Grundlagenübersicht muss explizite Seitenbeziehungen statt Nachbarblöcke nutzen.
- Reworks mit festen Referenztexten bleiben als referenzspezifisch gekennzeichnet; eine Firma erbt daraus keine Regeln.
