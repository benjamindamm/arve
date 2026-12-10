# Abnahme: Arve-Produkt-UI Welle 1

Stand: 10. Dezember 2026. Dieser Bericht schliesst die Etappen A–E des Changes
`arve-product-ui` ab. Welle 2 (eigene Admin-Views) und Welle 3 (MCP/Agent-UI)
bleiben ausdrücklich ausserhalb.

## Ergebnis

Welle 1 ist umgesetzt:

- **Fundament:** Tailwind v4 über `@tailwindcss/postcss`, `product-ui.css` nur im
  `(docs)`-Layout, `cn`, `cva` und die interne Schicht `src/components/ui`.
- **Bausteine:** Button, Input, Field, Badge, Dialog, Tabs, Toggle, ToggleGroup,
  ScrollArea.
- **Flächen:** Handbuchsuche und Kapitel-Dialog, Startseiten-Tabs, Kopieren,
  Katalogsuche, Editorial-Badge, Site-Menü, ScrollArea, Portalrahmen/Skip-Link/
  Header/Footer.
- **Grenze:** `check:product-ui-boundary` erzwingt, dass Inhaltsrenderer die
  UI-Schicht nicht importieren und der Admin `product-ui.css` nicht lädt.
- **Dokumentation:** `src/components/ui/README.md` beschreibt Bausteine,
  Varianten, Grössen, Fokus, Token-Mapping und die Quellenerkennung.

## Tatsächlich ausgeführte Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| `npm run typecheck` | PASS |
| UI- und Fixture-Tests (13 bestehende + 6 neue) | PASS |
| `npm run check:system-independence` inkl. Fixture | PASS, 0 Verstösse |
| `npm run check:product-ui-boundary` inkl. 4 Fixtures | PASS, 0 Verstösse |
| `npm run build:static` mit `ARVE_BASE_PATH=/arve` | PASS |
| `npm run check:static` | PASS, 372 HTML, 3188 Assets, `nonStaticLocalFrames: 0` |
| `npm run check:mcp:static` | PASS |
| `openspec validate --all --strict --no-interactive` | PASS, 9 Changes |

## Browser-Abnahme

Vorher/Nachher bei 320/768/1200 px, Ablage unter
`.runtime/product-ui-screens/final/` (gitignoriert). Vergleich per SSIM:

| Fläche | 320 px | 768 px | 1200 px |
| --- | --- | --- | --- |
| Startseite | 1.000000 | 1.000000 | 1.000000 |
| Handbuch-Wissen | 1.000000 | 1.000000 | 1.000000 |
| Komponentenseite Button | 0.999277 | 0.999683 | 0.999784 |
| Komponentenkatalog | 0.768193 | 0.836742 | 0.900824 |

Die Startseite und die Handbuchseite sind pixelgleich. Die Komponentenseite
unterscheidet sich nur minimal durch das migrierte Editorial-Badge und die
Copy-Buttons. Der Katalog ändert sich bewusst: Suchfeld und Aufgabenfilter
nutzen jetzt `Field`/`Input`/`ToggleGroup`; die Aufgabenkarten behalten Inhalt,
Reihenfolge und Bedeutung.

Zusätzlich im echten Browser (Playwright/Chromium und Firefox headless) geprüft:

- Kapitel-Dialog: `button` mit Namen „Kapitel öffnen“ vorhanden, Dialog öffnet,
  Fokus liegt im Suchfeld, Escape schliesst, Fokus kehrt zum Trigger zurück.
- Site-Menü: Menü öffnet per Klick und per Enter, 6 Einträge, `aria-expanded`
  wechselt korrekt, Escape schliesst.
- Katalogfilter: „Weitere Komponenten“ wird gedrückt (`data-pressed`), „Alle“
  wird freigegeben; Ergebniszählung bleibt sichtbar.
- ScrollArea: sichtbare Schiene, Tastaturfokus auf dem Viewport.
- Print: PDF für Handbuch und Komponentenseite mit Chromium erzeugt; der
  Inhaltsfluss ist vorhanden, die bestehende `@media print`-Regel blendet die
  Sidebar aus.

## Nicht geprüft / Grenzen

- **Echter Screenreader:** nicht mit NVDA/VoiceOver geprüft. Die Stichprobe
  umfasst Rollen, zugängliche Namen, Fokusführung, Escape und `aria-expanded`.
- **Print-Pixelvergleich:** PDF erzeugt, aber nicht gegen eine Vorher-PDF
  verglichen. Die Print-Regeln wurden nicht verändert.
- **Automatisierte visuelle Regression:** Kein Baseline-Set im Repository;
  Vorher/Nachher liegt nur lokal unter `.runtime`.
- **Bundle-Vergleich:** Kein Vorher-Bundle archiviert. Die aktuelle Ausgabe ist
  gebaut und geprüft, aber ein belastbarer Vorher/Nachher-Vergleich fehlt.
- **Admin und Inhaltsrenderer:** bewusst unverändert; die Grenze ist per Check
  abgesichert.
- **Kapitel-Dialog im initialen HTML:** Der Dialoginhalt wird clientseitig
  gerendert. Die Kapitel-Links fehlen deshalb im initialen HTML
  (`internalLinks` 41339 → 41310 im letzten Lauf). Das war bereits bei D.2 ein
  bewusster Trade-off; der alte native Dialog war ohne JavaScript ebenfalls
  nicht bedienbar.

## Verbleibende Wellen

- Welle 2: eigene Admin-Views (`src/admin/**`) und Token-Adapter auf
  `--theme-elevation-*`. Nicht beauftragt.
- Welle 3: MCP-App, Agent-UI und separate MCP-HTML-Ausgaben. Nicht beauftragt.
