# Kanonischer Seitenaufbau

Verbindlich für jedes dokumentierte Design-System. Die Struktur ist gleich; Inhalte sind freiwillig und dürfen leer bleiben.

## Seitentypen und Abschnitte

Die Registry in `src/docs/page-structure.ts` definiert sechs Seitentypen mit fester Abschnittsfolge: `overview`, `foundation`, `guide`, `layout`, `pattern`, `component`. Jeder Abschnitt hat einen stabilen Schlüssel, eine Beschriftung und eine optionale Kurzhilfe. `notes`/„Weitere Hinweise“ ist der einzige universelle Zusatzabschnitt.

- Pflicht sind nur Identität und Struktur: Titel, URL-Kennung, Design-System und Seitentyp.
- Inhaltliche Abschnitte sind optional; leere Felder werden nicht gerendert und blockieren keine Veröffentlichung.
- Unbekannte Seitentypen, fremde Abschnittsbereiche und Blöcke mit unbekanntem `sectionKey` werden vor der Veröffentlichung abgelehnt.
- Freie Blöcke sind für Beispiele, Proben und Darstellungen gedacht; `sectionKey` ordnet sie einem kanonischen Abschnitt zu. Ungebundene Blöcke bleiben als Altbestand in bisheriger Reihenfolge.

## Hierarchie und URLs

Genau eine Startseite je System (`structureRole: home`), darunter Kapitel, optional Unterkapitel nur unter dem Layout-Kapitel, darunter Inhaltsseiten. Die Einordnung kommt aus `structureRole`, `chapterRole` und `parent`, nicht aus Slugs oder Systemkennungen. `pathMode` steuert die URL; bestehende URLs bleiben stabil.

## Autoren-Skills

Die Bindung ist optional: Seiten-Override → Kapitel-Standard → Seitentyp-Standard → bewusst gelöst (`authoringSkillMode: inherit|override|detached`). Die Matrix steht in [page-types-and-skills.md](../handbook/authoring/page-types-and-skills.md). Datenbank-Skills sind versioniert, veröffentlichbar und über MCP/Statik lesbar; Built-in-IDs bleiben unveränderlich.

## Globale Leitfäden

Allgemeine Arve-Leitfäden liegen als Code-Registry (`pageScope: global`) unter `/handbuch/wissen`, mit derselben Abschnittsfolge, aber ohne Design-System, Systemversion oder Systemmodule. Systemseiten verweisen kuratiert über `system.guidance`; keine Kopie, keine zweite URL.

## Darstellung, Fuss und Katalog

Gebundene Darstellungen (`presentation.key` + exakte Version) dürfen das Aussehen bestimmen, müssen aber dieselbe Struktur verwenden und leere Abschnitte auslassen. Der feste Fuss „Quelle und Stand“ zeigt System-/Bibliotheksversionen; der Header nur den redaktionellen Stand. Der Komponentenkatalog kommt aus CMS-Kategorien und optionalen Seitenfeldern; ohne Kategorie erscheint eine Komponente unter „Weitere Komponenten“.

## Seeds und Prüfungen

Der Referenz-Seed nutzt Format 3 (Systeme, Kategorien, Autoren-Skills, Hierarchie, Darstellungen, `_status`); Format 1/2 bleiben lesbar. Export/Import ist idempotent und überschreibt keine bestehenden Inhalte. Entwürfe erscheinen nicht in Portal, Statik oder MCP.

Prüfungen: `check:canonical-structure`, `check:page-hierarchy`, `check:system-independence` (enforce), `check:static`, `check:mcp:static`, `check:bootstrap`, `check:seed:db`.
