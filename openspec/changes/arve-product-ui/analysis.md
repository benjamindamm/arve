# Analyse: Ist-Zustand der Arve-Produktoberfläche

## Methode und Geltung

Geprüft am 9. Dezember 2026 im Arve-Repository. HEAD ist `0b5b6bb08749adcf6580e01b189841e5a1aaafcf`, Datum des letzten Commits 9. Dezember 2026. Die Arbeitskopie enthält 119 geänderte oder neue Einträge, darunter den noch nicht eingecheckten Change `canonical-page-structure`, die neuen Dateien `src/docs/scroll-area.tsx` und `src/docs/scroll-area.css` sowie zusätzliche `package.json`-Skripte. Die folgenden Befunde beschreiben daher die **Arbeitskopie**, nicht allein den HEAD-Commit.

Alle Zahlen sind Quellbefunde aus Dateizählungen und `grep`. Es wurden keine Browser-, Bundle-, Screenreader- oder Laufzeitmessungen durchgeführt. Wo eine Aussage eine Annahme oder einen Vorschlag darstellt, ist sie so gekennzeichnet.

## 1. Ausgangsstand

| Befund | Beleg |
| --- | --- |
| Kein Tailwind-Setup | Kein `tailwind.config.*`, kein `postcss.config.*`, kein `components.json` in der Projektwurzel. |
| Keine gemeinsame UI-Schicht | `src/components`, `src/components/ui` und ein `cn`-Utility existieren nicht. |
| Base UI vorhanden | `@base-ui/react` 1.9.0 ist direkte Abhängigkeit in `package.json`. |
| Tailwind nicht deklariert | `tailwindcss` 4.3.5 liegt in `node_modules` als extraneous vor; `npm ls tailwindcss` meldet es nicht als Projektabhängigkeit. `@tailwindcss/postcss` fehlt. |
| Fehlende Helfer | `class-variance-authority`, `tailwind-merge` und `lucide-react` fehlen. `clsx` 2.1.1 ist nur transitiv vorhanden. |
| Zwei Base-UI-Inseln | `src/docs/site-menu.tsx` nutzt `Menu` aus `@base-ui/react/menu`; `src/docs/scroll-area.tsx` nutzt `ScrollArea`. Beide Kommentare nennen „shadcn's Base UI composition“. |
| Viele Client-Komponenten | `grep -rl "'use client'" src --include="*.tsx"` findet 60 Dateien. Davon entfallen viele auf Inhaltsdemos (`page-reworks`, `comparisons`) und Admin. |
| Viele einzelne CSS-Importe | 88 statische `import '*.css'`-Anweisungen in TSX-Dateien; allein `src/docs/*.css` umfasst 24 Dateien. |
| Zwei Wurzel-Layouts | `src/app/(docs)/layout.tsx` und `src/app/(payload)/layout.tsx`; kein gemeinsames `src/app/layout.tsx`. Das ist die technische Grundlage für einen isolierten Tailwind-Einstieg. |

## 2. Produkt-UI-Flächen (Welle 1)

Die folgenden Flächen sind Arves eigene Produktoberfläche und für die erste Welle relevant. „Produkt-UI“ heisst: Rahmen, Navigation, Suche, Dialoge, gemeinsame Formularelemente – nicht die gerenderten Inhalte dokumentierter Systeme.

| Fläche | Dateien | heutiges Styling |
| --- | --- | --- |
| Portalrahmen | `src/app/(docs)/layout.tsx` | `docs.css`: `.site-header`, `.topbar`, `.brand`, `.skip`, `.footer` |
| Startseite | `src/app/(docs)/page.tsx` | `platform.css`: `.platform-*` mit gescopten Grün-/Papier-Tokens |
| Handbuch-Sidebar | `src/docs/documentation-nav.tsx` | `docs.css`, `handbook.css`, `scroll-area.css`, `ScrollArea` |
| Kapitel-Navigation | `src/docs/handbook-navigation.tsx` | `.handbook-chapter-*`, `.handbook-search`, `.handbook-result-*` in `handbook.css` |
| Katalogsuche | `src/docs/component-catalogue.tsx` | `component-catalogue.css` |
| Kopieren | `src/docs/copy-value.tsx`, `src/docs/copy-text-button.tsx` | `component-page.css`, `arve-guide.css` |
| Editorial-Status | `src/docs/editorial-page.tsx`, `editorial.css` | `.editorial-badge`, `.editorial-bar` |
| Startseiten-Tabs | `src/docs/arve-workflows.tsx` | `.platform-workflow-*` in `platform.css` |
| Site-Menü | `src/docs/site-menu.tsx`, `site-menu.css` | Base UI + Arve-Klassen |
| ScrollArea | `src/docs/scroll-area.tsx`, `scroll-area.css` | Base UI + Arve-Klassen |
| Arve-Handbuch-Inhalt | `src/docs/arve-guide.tsx`, `arve-guide.css` | Arve-eigene Texte; bleibt vorerst, nur gemeinsam genutzte Bausteine werden migriert |
| Weitere Arve-Leitfäden | `src/docs/authoring-skill-index.tsx`, `src/docs/data-visualization-guide.tsx` | Arve-eigene Inhalte; nicht Teil der ersten Bausteinwelle |

Nicht als Produkt-UI geführt werden die Seiteninhalte der dokumentierten Systeme, auch wenn sie unter demselben `(docs)`-Layout gerendert werden.

## 3. Abgrenzung zu Inhaltsrenderern

Ausdrücklich **nicht** Teil dieses Changes:

- `src/docs/page-reworks/` (u. a. `destruktive-aktionen.tsx`, `patterns.tsx`, `interaktion.tsx`)
- `src/docs/comparisons/`
- `src/docs/component-*` (Renderer, Studien, Specimens, Vergleiche, Katalogdaten)
- `src/docs/color-*`, `src/docs/foundation-*`, `src/docs/layout-*`, `src/docs/data-*`
- `src/docs/invoices/`
- `src/demos/`
- alle Renderer dokumentierter Systeme, System-Tokens, Systembeispiele und Kataloge

Diese Dateien bleiben bei ihrem bestehenden CSS und importieren weder `src/components/ui` noch `product-ui.css`. Die drei nativen Dialoge in `page-reworks` (`destruktive-aktionen.tsx`, `patterns.tsx`, `interaktion.tsx`) sind Inhaltsdemos und werden in dieser Welle nicht auf shadcn `Dialog` umgestellt.

## 4. Belegte Inkonsistenzen

### 4.1 Fokus

| Muster | Anzahl in `src/**/*.css` | Anzahl in der engeren Produkt-UI-Auswahl¹ |
| --- | --- | --- |
| `3px solid var(--ring)` | 18 | 8 |
| `2px solid currentColor` | 18 | 8 |
| `2px solid var(--ring)` | 2 | 0 |
| `2px solid var(--theme-…)` (Admin) | 3 | – |

¹ `docs.css`, `handbook.css`, `platform.css`, `component-page.css`, `component-catalogue.css`, `editorial.css`, `site-menu.css`, `scroll-area.css`, `arve-guide.css`, `system-home.css`, `foundations-overview.css`, `layout-guide.css`, `data-visualization-guide.css`, `native-select.css`.

Die frühere Annahme „6 × 3 px gegen 4 × 2 px“ bestätigt sich in dieser Zählung nicht. Massgeblich sind die oben genannten 18/18 im Gesamtbestand und 8/8 in der engeren Auswahl. Zusätzlich existieren Sonderfälle mit `outline-offset: -2px` im Site-Menü und sehr kleine Offsets in Inhaltsdemos.

### 4.2 Radien

In der engeren Produkt-UI-Auswahl gemessene Werte: `2px`, `4px`, `5px`, `6px`, `7px` (über `var(--radius)`), `8px`, `9px`, `12px`, `14px`, `17px`, `20px` sowie `50%` und `999px`.

Beispiele: `.system-button` nutzt `var(--radius)` (7 px), `.handbook-chapter-button` 6 px, `.handbook-chapter-dialog` 12 px, `.site-menu-popup` 8 px, `.editorial-badge` 4 px, `.card` 14 px, `.demo-section` 17 px, `.invoice-badge` 20 px. shadcn erwartet eine abgeleitete Skala aus `--radius`; Arve hat heute keine.

### 4.3 Bedienhöhen

Gemessene `min-height`-Werte in denselben Dateien: `32px`, `36px`, `40px`, `44px`, `48px`, `50px`, `58px`, `66px` (dazu Layouthöhen wie `64`, `74`, `92`, `96`, `104`, `124`, `155px`, die keine Bedienziele sind).

Beispiele: `.site-menu-trigger` 44 px, `.handbook-chapter-button` 12 px Padding ohne feste Höhe, `.catalogue-search input` 50 px, `.catalogue-tasks button` 58 px, `.system-button` 36 px, `.platform-workflow-tabs button` 66 px, `.invoice-filters input` 36 px.

### 4.4 Buttons und Inputs

Es gibt keinen gemeinsamen Button- oder Input-Baustein. Jede Fläche definiert ihr eigenes Verhalten:

- `.system-button` (`docs.css`) mit `primary`/`outline`/`:disabled`
- `.platform-primary-link` und `.platform-text-link` (`platform.css`)
- `.handbook-chapter-button`, `.handbook-return` (`handbook.css`)
- `.site-menu-trigger` (`site-menu.css`)
- `.catalogue-tasks button`, `.catalogue-choice` (`component-catalogue.css`)
- `.arve-page-tree button`, `.arve-tree-primary` (`src/admin/editor.css`, Admin)
- `.demo-input input`, `.handbook-search input`, `.catalogue-search input`, `.invoice-filters input` mit unterschiedlichen Höhen, Rändern (`var(--border)`, `#a1a1aa`, `var(--ring)`) und Fokusregeln.

### 4.5 Doppeltes „Kopieren“

`src/docs/copy-text-button.tsx` und `src/docs/copy-value.tsx` implementieren dieselbe Clipboard-Logik mit unterschiedlichen Markup-Strukturen, Fehlermeldungen und CSS-Klassen (`.guide-copy` gegen `.component-copy-value`). Beide behandeln den Fall fehlenden Clipboard-Zugriffs, aber mit abweichendem Text.

### 4.6 Dialoge

Die Produkt-UI hat zwei native `<dialog>`-Implementierungen:

- `src/docs/handbook-navigation.tsx` mit `.handbook-chapter-dialog`
- `src/admin/page-tree.tsx` mit `.arve-tree-dialog` (Admin, Welle 2)

Dazu kommen drei inhaltsinterne Dialekte in `page-reworks` (`destruktive-aktionen.tsx`, `patterns.tsx`, `interaktion.tsx`), die nicht migriert werden. Fokusführung, Escape-Verhalten, Backdrop und Scroll-Sperre werden jeweils von Hand ergänzt oder dem nativen Dialog überlassen.

### 4.7 Badges und Statusflächen

- `.editorial-badge` (`editorial.css`): 4 px Radius, 0.8 rem, farbiger Punkt.
- `.arve-tree-tag` (`src/admin/editor.css`): 4 px Radius, 0.75 rem, Admin.
- `.invoice-badge` (`docs.css`): 20 px Pill-Radius, eigene Statusfarben (Inhaltsdemo, nicht Welle 1).
- Katalog- und Seitenstatus in `page-reworks` (z. B. `.sf-status`): 5 px Radius (Inhaltsdemo, nicht Welle 1).

Es gibt damit mindestens drei visuell unterschiedliche Badge-Familien; ein gemeinsamer `Badge`-Baustein fehlt.

### 4.8 Suchfelder

| Feld | Höhe | Rand | Fokus |
| --- | --- | --- | --- |
| Katalogsuche | 50 px | `var(--border, #ccc)` | 3 px `var(--ring)`, Offset 3 px |
| Handbuchsuche | 44 px | `#a1a1aa` | 3 px `var(--ring)`, Offset 3 px |
| Rechnungsfilter | 36 px | `var(--ring)` | 3 px `var(--ring)`, Offset 3 px |
| Admin-Seitensuche | Payload-Default | `--theme-elevation-250` | 2 px `--theme-elevation-800` |

Die Suchfelder unterscheiden sich damit in Höhe, Randfarbe, Fokus und Kontext. Ein gemeinsamer `Input` plus `Field` würde die drei Produkt-UI-Felder vereinheitlichen; der Admin bleibt ausgenommen.

## 5. Teilweise vorhandene shadcn-Nähe

- Die Tokens `--background`, `--foreground`, `--muted`, `--border`, `--primary`, `--primary-foreground`, `--ring` heissen wie bei shadcn. Die Werte sind jedoch Arve-eigene (neutrales Zink, `#52525b` als Ring) und nicht die shadcn-Standardpalette.
- `site-menu.tsx` und `scroll-area.tsx` übernehmen bereits die Base-UI-Komposition von shadcn, aber ohne `cn`, ohne `cva` und ohne `data-slot`-Konvention an allen Teilen.
- Der Grün-/Papier-Akzent ist kein globales Token, sondern auf `.platform-home` gescoped. Ein Primitive-Layer darf ihn deshalb nicht fest verdrahten.

## 6. Technische Randbedingungen

| Randbedingung | Beleg / Folge |
| --- | --- |
| Getrennte Layouts | Tailwind kann ausschliesslich im `(docs)`-Layout geladen werden; der Admin bleibt aussen vor. |
| Unlayered CSS | Fast alle bestehenden Regeln sind unlayered und haben Vorrang vor Tailwinds `utilities`-Layer. Migration muss alte Regeln entfernen. |
| Print | Nur `handbook.css` enthält `@media print`; ein globales Preflight könnte Ausdrucke verändern. |
| Statischer Export | `npm run build:static` baut eine Kopie unter `.runtime/static-site` mit `ARVE_STATIC_EXPORT=1` und Basis-Pfad `/arve`; `npm run check:static` prüft die Ausgabe. |
| Kein `test:unit`, kein `lint` | `package.json` enthält diese Skripte nicht. Prüfungen müssen aus den vorhandenen `typecheck`- und `check:*`-Skripten gewählt werden. |
| Admin-Tokens | Der Admin nutzt `--theme-elevation-*`, nicht die semantischen Produkt-Tokens. Eine spätere Admin-Welle braucht einen Adapter oder eigene Bausteine. |
| Kein visuelles Baseline-Set | Es gibt keine Screenshot- oder Bundle-Baseline. Vor/nach-Vergleiche bleiben manuell, bis eine Prüfung beschlossen wird. |

## 7. Beobachtung ausserhalb des Auftrags

`src/docs/documentation-nav.tsx` filtert heute drei feste shadcn-Pfade heraus:

```ts
['/systems/shadcn/icons-bewegung', '/systems/shadcn/felder-und-fehlermeldungen', '/systems/shadcn/systemzustaende']
```

Das ist eine Systemkennung im Laufzeitcode und verstösst gegen die Hausordnung. Sie ist **nicht** Gegenstand dieses Changes und wird hier nur benannt, damit sie nicht als Produkt-UI-Argument missverstanden oder still mitmigriert wird. Zuständig ist der Change `canonical-page-structure` (Systemunabhängigkeit und Guard).

## 8. Offene Belege

- Keine Bundle-Grössen vor/nach der Einführung von Tailwind und Base-UI-Komponenten.
- Keine Screenreader- oder automatisierte Accessibility-Prüfung.
- Keine visuelle Regression über die drei Zielbreiten 320/768/1200 px wurde im Rahmen dieser Analyse gemessen. Ab diesem Change ist die Vorher-/Nachher-Screenshot-Prüfung je migrierter Fläche verpflichtend; eine automatisierte Baseline bleibt offen.
- Keine Messung, wie stark das PostCSS-Plugin die Admin-CSS-Ausgabe berührt; das ist eine Prüfaufgabe der Fundament-Etappe.
- Die genaue Tailwind-v4-Syntax für Quelleneinschränkung (`@source`/`@source not`) ist gegen die tatsächlich deklarierte Version zu prüfen; heute ist keine Version deklariert.
