# Abnahme Etappe J

**Stand:** 2026-12-09. Diese Datei fasst die tatsächlich ausgeführten Prüfungen zusammen. Sie ersetzt keine Browser-Abnahme der redaktionellen Bootstrap-Inhalte (Etappe H).

## Erledigt

- **J.1 Format 3:** Validator, Export, Vorlagen, Admin-Download und Beispiel unterstützen Format 3; Format 1/2 bleiben lesbar. `check:bootstrap` und `check:bootstrap:db` grün.
- **J.2 Struktur/Hierarchie:** Pflicht-Seitentyp, Strukturprüfung vor Veröffentlichung, kanonische Hierarchie mit Admin-Elternfilter, `contentHash` inklusive Struktur/Katalog/Skill, `sectionKey` für freie Blöcke. Migrationen `db:canonical-hierarchy`, `db:publication-hashes`, `20261209-block-section-keys.sql`.
- **J.3 Systemunabhängigkeit:** Guard im Enforce-Modus ohne Verstösse; Darstellungen über `presentation`-Deskriptoren; Katalog ohne kuratierte Code-Map; Rechnungsbeispiel generisch unter `/systems/[system]/...`; `check:canonical-structure` und `check:page-hierarchy` neu.
- **J.4 Globale Leitfäden:** kanonische Seiten (`pageScope: global`, `pageType: guide`, Template/Notes), vier Kapitel, Suche/MCP mit `scope: global`, Admin-Auswahl mit Validierung; System-/Contract-Revisionen entfernt.
- **J.5 Autoren-Skills:** Entwurf/Veröffentlicht, Revision, automatische SHA-256-Prüfsumme, Grössen-/Dateilimits, Löschschutz, Kopier-Aktion für Built-ins, Admin-Auswahl installierter Skills, MCP-Revision, Statik-Export veröffentlichter Datenbank-Skills.
- **J.6.1 Seed-Konflikte:** Kategorien, Skills, Rollen, Katalogfelder, Darstellung und Vorlagen werden verglichen und abweichende Seeds abgelehnt.

## Etappe K – Nachprüfung

- Guard um `slug`-, Objekt-, Slug-Map- und JSX-Muster erweitert; reale Stellen (reference-selection, design-resources, related-Links, Komponenten-Sondertext, Pattern-Auswahl, Beispielkatalog) beseitigt. `check:system-independence` meldet 0.
- Format 3 verlustfrei: Skill-`status`/`revision` im Validator/Export, Skill-Import in `importTemplate`, `reference:export` normalisiert Format 3 auf ein System. Skill-Limits an `skillPackageLimits` angeglichen; Seed-Konflikt revisionstolerant.
- Kapitel-Standard wird unabhängig vom Modus aus dem nächsten Kapitel mit `authoringSkill` gelesen; Admin-Panel benennt die Auflösung ehrlich.
- Globale Leitfäden `technische-anbindung`/`release-stand` ohne System-/Revisionsinhalte.
- **Entscheidungen K.6:** Eigenständige Seiten ohne Parent bleiben als Altbestand zulässig (genau eine Startseite wird weiterhin erzwungen); `chapterRole` beschreibt die redaktionelle Rolle, nicht den Seitentyp; `accessibility` bleibt kanonischer Abschnitt, `verification` gehört zu Implementierungen. Damit wird keine bestehende Veröffentlichung gebrochen.

- **Page-Reworks entfernt (technisch):** `src/docs/page-reworks/` und `layout-pilot.tsx` sind gelöscht; die Abschnitts- und Komponentenroute laden keine Reworks mehr. Die Texte der 49 Seiten bleiben als CMS-Blöcke erhalten und werden generisch gerendert (statisch geprüft). Die Überführung dieser Blöcke in gefüllte kanonische Template-Abschnitte bleibt eine redaktionelle Aufgabe; leere Abschnitte sind zulässig.

- **Kanonische Inhaltsvorbereitung:** 82 Seiten mit bisher leeren Template-Abschnitten (49 shadcn, 33 Bootstrap) wurden als **Entwürfe** migriert: Textblöcke in kanonische Abschnitte, Rest in `notes`, Nicht-Text-Blöcke bleiben. Es wurde nichts veröffentlicht; die Freigabe bleibt redaktionell.
- **Dokumentation:** `docs/contracts/canonical-page-structure.md` neu, AGENTS- und OpenSpec-Einstieg verlinkt (14.1–14.4).

- **Bootstrap-Neuarbeitung (Entwürfe):** Alle 50 Seiten wurden mit ihrem jeweiligen Skill überarbeitet (Komponenten, Patterns, Layouts, Grundlagen je Thema, Übersichten). Alle Seiten haben gefüllte kanonische Abschnitte; Grundlagen tragen Seiten-Overrides auf den Themenskil, Kapitel die jeweiligen Standards. Es wurde nichts veröffentlicht.

## Nicht abgeschlossen

- **J.6.2 Page-Reworks als Daten:** Die 49 nicht kanonisch migrierten shadcn-Seiten (Guides, Layouts, Beispiele) werden weiterhin über `page-reworks` dargestellt. Die Überführung ist eine redaktionelle Welle mit den Autoren-Skills, keine rein technische Migration. Der Legacy-Fallback bleibt deshalb bewusst erhalten.
- **Etappe H:** Bootstrap-Inhalte sind weiterhin Entwurf und nicht redaktionell neu erarbeitet.
- **Gate J** bleibt offen, bis J.6.2 und die redaktionelle Bootstrap-Welle abgeschlossen sind.

## Ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `npm run check:system-independence` | 0 Verstösse (enforce) |
| `npm run check:canonical-structure` / `check:page-hierarchy` | PASS, 2 Systeme / 168 Seiten |
| `npm run check:bootstrap` / `check:bootstrap:db` | 11/11 bzw. PASS |
| `npm run check:seed:db` | 9/9 |
| `npm run check:reference:start` / `check:reference:db` | PASS |
| `npm run check:deletion:db`, `check:admin-export:db`, `check:publishing:db`, `check:module-configurations:db` | PASS |
| `npm run check:type-spacing:db`, `check:layout-specimens:db`, `check:component-specimens:db`, `check:color-blocks:db`, `check:component-release`, `check:external-links:db`, `check:extension-example:db`, `check:external-embed:db`, `check:contract-asset-sets:db` | PASS |
| Unit-Tests `src/**` | 169/169 |
| `npm run check:mcp:unit` | PASS |
| `npm run check:static` | PASS (288 HTML, 118 Seiten, 1 System) |
| `npm run check:mcp:static` | PASS (886 Vergleiche) |
| `npm run check:bootstrap` (nach K) | 12/12 |
| `check:reference:start`, `check:deletion:db`, `check:publishing:db`, `check:admin-export:db` (nach K) | PASS |
| Guard mit neuen Mustern | 0 Verstösse |
| Statik: externe Related-Links als Seitenquellen, `<system>` in globalen Leitfäden | im HTML belegt |
| `openspec validate --all --strict --no-interactive` | 9/9 |

## Browser-Belege (BrowserOS neo)

- `/systems/shadcn/patterns`: Patternkatalog sichtbar.
- `/systems/shadcn/farben`: Farbkapitel sichtbar.
- `/systems/shadcn/layout/content-layouts/label-value`: Layoutbeispiel sichtbar (638 px, zwei Ansichten).
- `/systems/shadcn/beispiele/rechnungen` und `RE-1048`: Liste, Filter, Rücklinks.
- `/systems/bootstrap`: 404.
- `/handbuch/wissen`, Kapitel und Leitfaden: kanonische Abschnitte, keine Systemlinks.
- Statische Ausgabe ohne Backend: `/arve/systems/shadcn/components/button` und `/arve/handbuch/wissen/auswahl-und-suche` über den Dateiserver geladen.
- Admin: Arbeitshilfen-Auswahl mit 14 vorausgewählten Einträgen; Autoren-Skill-Kopie als Entwurf; installierte Skill-Auswahl im Seitenformular.
