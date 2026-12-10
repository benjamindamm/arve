# Arve-Produktoberfläche: Base UI, Tailwind v4 und shadcn/ui als interne Schicht

## Context

Geprüft am 9. Dezember 2026 im Arve-Repository. HEAD ist `0b5b6bb08749adcf6580e01b189841e5a1aaafcf`; die Arbeitskopie enthält zusätzlich den noch nicht eingecheckten Change `canonical-page-structure`, die neuen Dateien `src/docs/scroll-area.tsx`/`.css` sowie geänderte `package.json`-Skripte. Beobachtungen sind Quellbefunde, keine Laufzeit- oder Bundle-Messung. Die vollständige Zahlengrundlage steht in [analysis.md](analysis.md).

**Umsetzungsstand nach Etappe A (9. Dezember 2026):** `tailwindcss` 4.3.5, `@tailwindcss/postcss` 4.3.5, `class-variance-authority` 0.7.1, `tailwind-merge` 3.7.3 und `clsx` 2.1.1 sind deklariert. `postcss.config.mjs`, `src/app/(docs)/product-ui.css`, `src/components/ui/lib/utils.ts` und `src/components/ui/README.md` bestehen. Vorher-/Nachher-Screenshots der Startseite, einer Systemseite, des Handbuchs und des Admin-Logins sind bei 320/768/1200 px byte-identisch; `build:static` und `check:static` sind grün.

**Umsetzungsstand nach Etappe C (9. Dezember 2026):** Button, Input, Field, Badge, Dialog, Tabs, Toggle Group und Toggle bestehen; 13 Tests sind grün. Tabs, Toggle Group und Dialog wurden zusätzlich per Chrome DevTools Protocol mit echten Tastatureingaben geprüft. Der Variantenname `outline` liegt in `variant-keys.ts` ausserhalb von `@source`, damit Tailwind keine globale `.outline`-Utility erzeugt, die bestehende Inhaltsklassen wie `system-button outline` verändern würde. Bestehende Seiten bleiben bei 320/768/1200 px byte-identisch; die Rechnungsseite ist visuell unverändert.

**Umsetzungsstand nach D.2 (9. Dezember 2026):** Kapitel-Button, Handbuchsuche und Kapitel-Dialog nutzen Button, Input, Field, Dialog und ScrollArea. Kopf, Suche und Fuss bleiben fest, der Baum scrollt mit sichtbarer Schiene. Alte Dialog-/Suchregeln sind entfernt. Tastatur und Fokus-Rückgabe sind im Browser geprüft. Der Dialoginhalt wird clientseitig gerendert; die Kapitel-Links fehlen im initialen HTML (`internalLinks` 57'663 → 44'943). Ohne JavaScript war der Dialog vorher ebenfalls nicht bedienbar; der statische Export bleibt `PASS`. Ein server-gerenderter Navigationsweg bleibt offen.

**Umsetzungsstand nach D.5 (9. Dezember 2026):** Die Startseiten-Tabs nutzen Tabs/TabsList/TabsTrigger/TabsContent. Die bestehenden `platform-workflow-*`-Regeln bleiben für das Aussehen zuständig; `h-auto` und `line-height: normal` erhalten Höhe und Umbruch, `keepMounted` behält alle drei Panels im HTML. Vollseiten-Screenshots bei 320/768/1200 px sind **pixelgleich** (0 geänderte Pixel). Pfeiltasten, Home/End und Wrap-around sind per CDP geprüft. Keine sichtbare Verschlechterung, nur die übernommene Tastatur- und Zustandslogik von Base UI.

**Umsetzungsstand nach Etappe E (10. Dezember 2026):** Welle 1 ist abgeschlossen. Kopieren nutzt einen gemeinsamen `CopyButton`/`useCopy`; Katalogsuche nutzt `Field`/`Input`/`ToggleGroup`; das Editorial-Badge nutzt `Badge`; Site-Menü und ScrollArea sind auf `cn`, `data-slot` und Tailwind umgestellt, ihre separaten CSS-Dateien sind entfernt; Portalrahmen, Skip-Link, Header und Footer sind migriert. `check:product-ui-boundary` und ein Systemunabhängigkeits-Fixture sind aktiv. Vorher/Nachher bei 320/768/1200 px: Startseite und Handbuch pixelgleich, Komponentenseite 0.999, Katalog bewusst verändert. Details und Grenzen: [acceptance.md](acceptance.md).

| Quelle | Beobachtung |
| --- | --- |
| `package.json` | `@base-ui/react` 1.9.0 ist eine direkte Abhängigkeit. Kein `tailwindcss`, kein `@tailwindcss/postcss`, kein `class-variance-authority`, kein `tailwind-merge`, kein `clsx` als direkte Abhängigkeit. |
| `node_modules` | `tailwindcss` 4.3.5 und `@spartan-ng/brain` liegen als extraneous vor, sind also nicht deklariert. `clsx` 2.1.1 ist nur transitiv vorhanden. |
| Projektwurzel | Kein `components.json`, kein `postcss.config.*`, kein `tailwind.config.*`, kein `src/components` und kein `src/components/ui`. |
| `src/docs/site-menu.tsx`, `src/docs/scroll-area.tsx` | Zwei Base-UI-Inseln. Beide Kommentare nennen ausdrücklich „shadcn's Base UI composition“, sind aber mit bestehenden Arve-Klassen und -Tokens gestaltet. |
| `src/app/(docs)/layout.tsx`, `src/app/(payload)/layout.tsx` | Zwei getrennte Wurzel-Layouts mit eigenem `<html>`/`<body>`; es gibt kein gemeinsames `src/app/layout.tsx`. Der `(docs)`-Baum importiert `docs.css`, `handbook.css` und weitere CSS-Dateien; der `(payload)`-Baum importiert `@payloadcms/next/css`, `admin/editor.css` und Payload-eigene Admin-CSS. |
| `src/app/(docs)/docs.css` | Semantische Tokens heissen bereits `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--primary`, `--primary-foreground`, `--ring`. `--ring` ist global `#52525b`, `--radius` ist `7px`. |
| `src/app/(docs)/platform.css` | Der Grün-/Papier-Akzent (`--arve-green: #23483c`, `--arve-paper: #f5f5ef`) ist auf `.platform-home` gescoped und überschreibt dort `--ring`. Die Werte sind nicht global. |
| `src/app/(payload)/layout.tsx` | Der Admin nutzt Payloads `--theme-elevation-*`-Tokens und eigenes CSS. Er ist keine Produkt-UI-Fläche im Sinne dieses Changes. |

## Goals / Non-Goals

Ziel ist eine gemeinsame, wartbare Produkt-UI für Portal und Handbuch: ein Primitive-Layer mit konsistenten Zuständen, Fokus- und Tastaturverhalten, nachvollziehbaren Grössen und einer Token-Anbindung an das bestehende Arve-Erscheinungsbild. Die Einführung erfolgt inkrementell, komponentenweise und ohne optische Regression der dokumentierten Design-System-Inhalte.

Nicht Ziel ist eine vollständige Neuentwicklung des Portals, eine Migration des Payload-Admin-Chromes, der MCP-App oder der Inhaltsrenderer. Kein globales CSS-Reset ohne Prüfung, keine shadcn-Standardpalette, keine shadcn-App-Shell, keine pauschale Ablösung nativer `<details>` und keine parallele Pflege von Alt- und Neu-Styling für dasselbe Element.

## Decisions

### 1. Zwei Ebenen bleiben getrennt

| Ebene | Umfang | Styling |
| --- | --- | --- |
| **Arve-Produktoberfläche** | Portalrahmen, Startseite, Handbuch-Navigation und -Suche, Dialoge, Katalogsuche, gemeinsame Formularelemente, Badges | Tailwind v4 + `src/components/ui` |
| **Dokumentierte Design-Systeme** | Seiteninhalte, System-Tokens, Beispiele, Kataloge, Systemrenderer, `page-reworks`, `comparisons`, `component-*`, `color-*`, `foundation-*`, `layout-*`, `data-*`, `invoices` | bestehendes CSS, unverändert |
| **Payload-Admin** | Payload-Chrome und eigene Admin-Views | Payload-CSS + `--theme-elevation-*`, unverändert |

Die Grenze verläuft über den Rendering-Kontext, nicht über den Dateinamen allein: Eine Produkt-UI-Komponente darf als Insel in einer Systemseite stehen (z. B. Katalogsuche), aber ein Inhaltsrenderer darf weder `src/components/ui` importieren noch Tailwind-Utilities verwenden. Die Produktschicht kennt keine Systemkennung; `system === 'shadcn'` und feste `/systems/<slug>`-Pfade bleiben verboten.

### 2. Base UI ist die Primitive-Basis, shadcn/ui wird als Quellcode übernommen

- Primitives kommen aus `@base-ui/react` (Menu, Dialog, Tabs, Toggle Group, Scroll Area, Field usw.). Base UI ist bereits installiert und wird nicht durch Radix ergänzt.
- shadcn/ui ist keine Laufzeitabhängigkeit. Aus der Base-UI-Variante der Registry werden einzelne Komponenten als Quelltext übernommen, auf Arve-Tokens und -Bedürfnisse angepasst und unter `src/components/ui` gepflegt.
- Jede übernommene Datei behält `data-slot`-Attribute und die komponierbare API, damit shadcn-Dokumentation und Registry-Updates lesbar bleiben. Anpassungen werden lokal dokumentiert.
- Produktspezifische Kompositionen (z. B. „Wert kopieren“) gehören nicht in das Primitive-Layer, sondern bleiben in `src/docs/` und verwenden die Bausteine.

Vorgeschlagene Struktur (Entwurf, keine Implementierung):

```text
src/components/ui/
  button.tsx
  input.tsx
  field.tsx
  badge.tsx
  dialog.tsx
  tabs.tsx
  toggle-group.tsx
  lib/utils.ts        # cn = twMerge(clsx(...))
```

### 3. Tailwind v4 wird nur im `(docs)`-Baum geladen

- Neuer Einstieg `src/app/(docs)/product-ui.css`, importiert ausschliesslich von `src/app/(docs)/layout.tsx`.
- `postcss.config.mjs` mit `@tailwindcss/postcss`. Das Plugin ist eine globale Build-Transformation; der Tailwind-Einstieg bleibt trotzdem auf den `(docs)`-Baum begrenzt.
- Das `(payload)`-Layout importiert weder `product-ui.css` noch `src/components/ui`. Der Admin erhält keine Tailwind-Utilities und kein Preflight.
- Die Quellenerkennung wird explizit auf Produkt-UI-Dateien begrenzt; Dokumentationsrenderer und `src/docs/page-reworks/**` werden ausgeschlossen. Mit Tailwind 4.3.5 geprüft: `source(none)` verhindert automatische Scans, `@source` ergänzt erlaubte Dateien, `@source not` schliesst Testdateien aus.

Grund für den getrennten Einstieg: Tailwind-Utilities sind additiv. Würde der Einstieg global geladen, entstünden Utilities für Klassen, die in Dokumentationsinhalten zufällig vorkommen, und ein Preflight könnte bestehende unlayered Regeln und Print-Stile verändern. Der getrennte Layout-Import hält den Admin und die Inhaltsseiten aus dem generierten Stylesheet heraus.

### 4. Kein globales Preflight als Startentscheidung

Umgesetzt ist der Einstieg ohne Preflight:

```css
/* src/app/(docs)/product-ui.css – Entwurf */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
```

Begründung: Das bestehende CSS ist überwiegend unlayered und enthält eigene Reset-, Typografie-, Tabellen- und Print-Regeln. Ein globales Preflight würde Elementselektoren (`button`, `input`, `h1`, `ul`, `dialog`, `table` …) und Ränder neu setzen. Die dokumentierten Systemseiten und Print-Ausgaben sollen unverändert bleiben. Stattdessen bringen die migrierten Komponenten ihre Basis-Normalisierung selbst mit (z. B. `box-sizing`, `font: inherit`, `border: 0` nur am eigenen Element).

Ein späteres Preflight ist möglich, braucht aber einen eigenen Nachweis: vollständige Browser-Abnahme der Systemseiten bei 320/768/1200 px, Print-Abnahme und `npm run check:static`. Diese Entscheidung bleibt offen (siehe unten).

### 5. Cascade Layers und Koexistenz: komponentenweise ablösen, nicht parallel führen

Tailwind v4 legt Theme und Utilities in Layer. Unlayered CSS – und damit nahezu das gesamte bestehende Arve-CSS – hat Vorrang vor gelayerten Utilities. Daraus folgen drei Regeln:

1. Eine migrierte Komponente bekommt ihre Utilities, und die alten Regeln für genau diese Komponente werden im selben Schritt entfernt.
2. Kein `!important`, um Altregeln zu überstimmen. Ein `!important` würde die Wartbarkeit an die Stelle der Konsistenz setzen.
3. Globale Elementselektoren werden nur angefasst, wenn sie nachweislich nur die migrierte Fläche betreffen. Alles andere bleibt, bis die zugehörige Komponente migriert ist.

**Umgesetzt in Etappe B:** Die globalen Basisregeln `a { color; text-decoration }`, `a/button/select:focus-visible`, `button, select { font: inherit }` und `p { line-height }` liegen jetzt in `@layer base` (`docs.css`). Sie gelten weiterhin für alle Inhalte, verlieren aber gegen Produkt-Utilities. Content-Regeln bleiben unlayered und überschreiben die Basis wie bisher. Startseite, Systemseite, Handbuch und Admin blieben danach bei 320/768/1200 px byte-identisch.

Die Migration ist damit ein Ersetzen, kein Überlagern. Ein dauerhaftes Nebeneinander von `.site-menu-trigger`-Regeln und `className="..."` würde die Priorität unvorhersehbar machen.

### 6. Token-Mapping auf Arve, nicht auf shadcn-Standardwerte

`@theme inline` bindet Tailwind-Farbnamen an die bestehenden CSS-Variablen. `inline` ist nötig, damit gescopte Overrides (z. B. `.platform-home`) wirken und nicht zur Buildzeit eingefroren werden.

| Tailwind-Nutzung | Arve-Token | Quelle |
| --- | --- | --- |
| `bg-background`, `text-foreground` | `--background`, `--foreground` | `src/app/(docs)/docs.css` |
| `bg-muted`, `text-muted-foreground` | `--muted`, `--muted-foreground` | `src/app/(docs)/docs.css` |
| `border-border` | `--border` | `src/app/(docs)/docs.css` |
| `bg-primary`, `text-primary-foreground` | `--primary`, `--primary-foreground` | `src/app/(docs)/docs.css` |
| `outline-ring`, `ring-ring` | `--ring` | `src/app/(docs)/docs.css`, lokal in `platform.css` überschrieben |
| `bg-brand` (nur wo ausdrücklich gewünscht) | `--arve-green` `#23483c` | `src/app/(docs)/platform.css`, gescoped |
| `bg-paper` (nur wo ausdrücklich gewünscht) | `--arve-paper` `#f5f5ef` | `src/app/(docs)/platform.css`, gescoped |
| `rounded-sm`, `rounded-md`, `rounded-lg` | Produkt-Radiusskala 4/5/6 px | neu in `@theme` |

Wichtige Abgrenzungen:

- Die shadcn-Standardpalette (Zinc/Neutral als `--primary`) und die shadcn-Radiuskette (`calc(var(--radius) - 4px)` usw.) werden nicht übernommen. `--radius: 7px` bleibt für noch nicht migriertes CSS bestehen; die Produkt-Radiusskala ist ein eigener Satz aus 4/5/6 px.
- Grün und Papier sind heute auf `.platform-home` gescoped. Die Primitives dürfen sie nicht fest verdrahten. Ob Grün der globale Produkt-Primary wird oder ein seitenbezogener Akzent bleibt, ist eine offene Produktentscheidung; bis dahin bleiben `--primary`/`--ring` global neutral und die Startseite behält ihren gescopten Akzent.
- Kein Dark Mode in dieser Welle. Die Tokens bleiben so strukturiert, dass ein späterer Modus möglich ist.

### 7. Komponentenkonventionen: `cn`, Varianten, Fokus, Grössen

- `cn(...inputs)`: `twMerge(clsx(inputs))` in `src/components/ui/lib/utils.ts`. `clsx` und `tailwind-merge` werden direkte Abhängigkeiten.
- Varianten mit `class-variance-authority`; `variant` und `size` sind benannte Achsen, keine Ad-hoc-Props.
- `data-slot="..."` an jedem Bestandteil, damit Tests und spätere Anpassungen stabil adressieren.
- Fokus: eine Regel für die Produkt-UI. Vorgeschlagen wird `outline: 3px solid var(--ring)` mit `outline-offset: 3px` (die bestehende Mehrheit in `src/**/*.css` nutzt 3 px Ring und 3 px Offset; `2px currentColor` wird abgelöst). Die Regel wird als gemeinsame Utility-Konstante oder Klassenkombination gepflegt, nicht je Komponente neu geschrieben.
- Grössen: eigenständige Aktionen und Formularelemente erhalten mindestens 44 px Bedienhöhe. Dichte Icon-Buttons und Werkzeugleisten dürfen 36 px nutzen, wenn 44 px das Layout nachweislich sprengen; die Ausnahme wird im Code kommentiert und im Browser geprüft. Inline-Textlinks sind keine 44-px-Ziele, brauchen aber ausreichend Abstand.
- Icons: bestehende Inline-SVGs bleiben. Für das Kapitel-Icon wird das vorhandene Lucide-`search.svg` inline als `src/components/ui/icons.tsx` übernommen; `lucide-react` bleibt vorerst nicht deklariert. Bei breiterem Icon-Bedarf wird die Bibliothek als eigener Schritt ergänzt.

### 8. Migrationswellen

| Welle | Umfang | Status |
| --- | --- | --- |
| **1** | Fundament, Button/Input/Field/Badge, Dialog/Tabs/Toggle Group, Kopieren, Handbuchsuche und Kapitel-Button, Katalogsuche, Editorial-Badge, Startseiten-Tabs, Site-Menü, ScrollArea-Angleichung | Etappen A–E umgesetzt; Welle 1 abgeschlossen |
| **2** | Eigene Admin-Views (`src/admin/**`) und ein Token-Adapter von semantischen Produkt-Tokens auf Payloads `--theme-elevation-*` | nicht beauftragt |
| **3** | MCP-App, Agent-UI und separate MCP-HTML-Ausgaben | nicht beauftragt |

Der Payload-Admin-Chrome bleibt dauerhaft Payload. Welle 2 betrifft nur eigene Admin-Oberflächen und braucht einen eigenen Auftrag sowie eine eigene Token- und Isolationsprüfung.

### 9. Statischer Export, Print und No-JS bleiben Abnahmekriterien

- Tailwind wird zur Buildzeit kompiliert; es gibt keine Laufzeit-Injektion und keinen neuen Client-Provider.
- Interaktive Inseln bleiben `'use client'`, klein und auf die jeweilige Aufgabe begrenzt. Der statische Export (`npm run build:static`) muss unverändert durchlaufen.
- Print bleibt Aufgabe der bestehenden Print-Regeln. Ein globales Preflight ist deshalb besonders riskant; `@media print` in `handbook.css` und die Print-Ausblendung des Editorial-Badges werden geprüft.
- Native `<details>` bleiben in Inhalten und Langtext. Ein gesteuertes Accordion ersetzt sie nur bei belegtem Bedarf an Zustand, Animation oder Tastatursteuerung, die `<details>` nicht leistet.
- Keine vollständige shadcn-Sidebar. Die Handbuch-Sidebar ist Inhaltsnavigation und nutzt weiterhin die vorhandene Struktur.

### 10. Guard und Prüfungen

- `npm run check:system-independence` bleibt scharf für Systemkennungen. Erlaubt werden müssen `@base-ui/react`, `src/components/ui/**`, `clsx`, `tailwind-merge`, `class-variance-authority` und Tailwind-Klassen; verboten bleiben `system === ...`, feste `/systems/<slug>`-Pfade und slugbasierte Auswahl.
- Vorgeschlagen wird eine zusätzliche, kleine Prüfung `check:product-ui-boundary`: Sie stellt sicher, dass `product-ui.css` nur vom `(docs)`-Layout importiert wird und dass keiner der ausgeschlossenen Inhaltsrenderer `src/components/ui` importiert.
- Da das Repository kein `test:unit` und kein `lint` hat, sind die passenden Prüfungen `npm run typecheck`, `npm run check:system-independence`, `npm run build:static` mit `npm run check:static`, bei Bedarf `npm run check:mcp:static` und `openspec validate --all --strict --no-interactive`. Neue Unit-Tests laufen mit `node --import tsx --test <datei>`.

### 11. Visuelle Abnahme: Vorher-Screenshot ist Pflicht

Vor jedem Umbau einer Seite oder eines sichtbaren Produkt-UI-Bereichs wird der unveränderte Zustand bei 320, 768 und 1200 px fotografiert. Nach dem Umbau wird derselbe Zustand erneut aufgenommen und gegen den Vorher-Screenshot verglichen. Der Vergleich prüft mindestens Layout, Abstände, Umbruch, Lesbarkeit und Fokus. Eine Abweichung blockiert die Etappe, bis sie korrigiert oder ausdrücklich begründet ist.

- Werkzeug: Headless Chromium oder ein gleichwertiges, lokal verfügbares Werkzeug. Es wird keine neue Testabhängigkeit allein für Screenshots eingeführt.
- Ablage: gitignoriert unter `.runtime/product-ui-screens/<etappe>/<fläche>-<vorher|nachher>-<breite>.png` oder extern. Screenshots sind Prüfmittel, keine Repository-Artefakte.
- Gilt für jede sichtbare Migration, auch für Dialoge, Tabs, Menüs und einzelne Bausteine, sobald sie in einer Seite erscheinen.
- Der Vorher-Screenshot wird vor der ersten Codeänderung derselben Fläche aufgenommen; ein späteres „Erinnern“ aus dem Diff ersetzt ihn nicht.
- Print wird dort zusätzlich fotografiert, wo eine Print-Regel betroffen ist.

## Alternatives

| Alternative | Bewertung |
| --- | --- |
| **Radix + Tailwind + shadcn/ui** | Verworfen. `@base-ui/react` ist bereits direkte Abhängigkeit und wird in zwei Inseln genutzt. Radix würde einen zweiten Primitive-Stack, zusätzliche Abhängigkeiten und eine Doppelpflege von Fokus-/Dialogverhalten einführen. Die Base-UI-Variante der shadcn-Registry deckt die benötigten Komponenten ab. |
| **Base UI ohne Tailwind, weiter mit Plain CSS** | Verworfen für die Produkt-UI. Es würde die belegten Inkonsistenzen bei Fokus, Radien, Höhen und Zuständen nicht beheben und keine gemeinsame Varianten-API schaffen. Für Inhaltsrenderer bleibt Plain CSS richtig. |
| **shadcn/ui als npm-Paket oder kopierte Komplettbibliothek** | Verworfen. shadcn ist als Quellcode-Modell gedacht; ein Paket würde Anpassungen erschweren und eine fremde Release-Kadenz einführen. Übernommen werden nur tatsächlich benötigte Komponenten. |
| **Volle Migration in einer Welle** | Verworfen. Unlayered CSS, Print und statischer Export machen eine pauschale Umstellung riskant. Die komponentenweise Migration hält jede Etappe prüfbar. |
| **shadcn-App-Shell inkl. Sidebar und Command-Palette** | Verworfen. Die Handbuch-Sidebar ist Inhaltsnavigation, keine Produkt-App-Navigation. Eine Shell würde Verhalten und Layout ohne belegten Bedarf ersetzen. |
| **Globales Preflight sofort** | Verworfen als Startentscheidung. Das Risiko für bestehende Dokumentations- und Print-Stile ist unbelegt; zuerst ohne Preflight einführen und gezielt normalisieren. |
| **CSS Modules oder vanilla-extract statt Tailwind** | Verworfen. Kein shadcn-Ökosystem, keine gemeinsame Varianten-/Zustandssprache und mehr manuelle Pflege für dieselben Utilities. |

## Risks

| Risiko | Wirkung | Gegenmassnahme |
| --- | --- | --- |
| Unlayered Altregeln überschreiben Utilities | Migrierte Komponenten sehen unverändert oder widersprüchlich aus | Alte Regeln im selben Schritt entfernen; Browser-Abnahme je Komponente; kein `!important` |
| Unbemerkte Layout-Regression | Eine Seite bricht trotz grüner Typprüfung | Vorher-Screenshot bei 320/768/1200 px vor jedem Umbau, Nachher-Vergleich als Gate |
| Generierte Utility trifft bestehende Inhaltsklasse | z. B. `.outline` gegen `system-button outline`; Bestand ändert sich ungewollt | Variantennamen, die Tailwind-Utilities sind, liegen in einer nicht gescannten Datei; bei Verwendung den geschützten Schlüssel importieren; Kollisionsscan und Screenshot-Abnahme |
| Dialoginhalt fehlt im initialen HTML | Kapitel-Links sind nicht crawlbar; `internalLinks` sinkt | Bewusster Trade-off des clientseitigen Dialogs; alter Dialog war ohne JS ebenfalls nicht bedienbar; server-gerenderter Navigationsweg bleibt offen |
| PostCSS-Plugin verändert die Admin-CSS-Ausgabe | Admin optisch oder funktional verändert | Tailwind-Einstieg nur im `(docs)`-Layout; Admin-Build und Admin-Seite prüfen; `check:static` bleibt adminfrei |
| Preflight bricht Dokumentations- oder Print-Stile | Inhalte und Ausdrucke verändert | Start ohne Preflight; komponentenlokale Normalisierung; Print-Abnahme |
| Zwei Token-Welten (neutral global, grün gescoped) | Primitives wirken auf der Startseite anders als im Handbuch | Semantische Rollen in Primitives; Akzent nur gescoped; offene Entscheidung zur globalen Primärfarbe |
| shadcn-Registry-Drift | Übernommene Dateien weichen von Upstream ab | Bewusste Vendoring-Liste, lokale Anpassungen dokumentieren, keine automatischen Updates |
| Base-UI-API-Änderungen | Kleinere Breaks beim Versionssprung | Komponentenversion pinnen, Update als eigene Aufgabe |
| 44-px-Ziele sprengen dichte Layouts | Katalog, Sidebar oder Tabellen werden unbrauchbar | Ausnahmen nur mit Kommentar und Browser-Nachweis; Inline-Links ausnehmen |
| Fokus-Regel kollidiert mit bestehenden `currentColor`-Regeln | Inkonsistenter Fokus während der Migration | Eine Produkt-UI-Regel; migrierte Flächen verlieren ihre Altregel; Tastatur-Abnahme |
| Statischer Export mit Basis-Pfad `/arve` | Assets oder Styles fehlen in der statischen Ausgabe | `build:static` und `check:static` in jeder Etappe; Base-Pfad nicht ändern |
| Scope-Ausweitung in Inhaltsrenderer | Dokumentierte Systeme werden unbeabsichtigt umgestaltet | Ausgeschlossene Pfade in [analysis.md](analysis.md); Boundary-Check; Review-Kriterium |
| Bundle-Wachstum durch Tailwind und Base UI | Grössere Client-Bundles | Nur benötigte Utilities/Komponenten; Messung vor/nach Welle 1 als Aufgabe |

## Offene Entscheidungen

1. **Preflight-Strategie:** Start ohne Preflight (Empfehlung) oder gezieltes, dokumentiertes Preflight-Subset. Braucht eine Browser- und Print-Abnahme.
2. **Vendoring-Methode:** manuelles, kontrolliertes Übernehmen einzelner Registry-Dateien (Empfehlung) oder shadcn-CLI mit `components.json`. Die CLI ist ein Entwicklungswekzeug, keine Laufzeitabhängigkeit; sie darf nicht ungeprüft zusätzliche Pakete oder Pfade einführen.
3. **Icon-Bibliothek:** für den aktuellen Bedarf geklärt: bestehendes Lucide-SVG inline; `lucide-react` erst bei breiterem Bedarf.
4. **Globale Primärfarbe:** neutral wie heute oder Grün `#23483c` als produktweite Primärfarbe. Die Entscheidung beeinflusst `--primary`/`--ring` und damit alle migrierten Flächen.
5. **Admin-Token-Adapter:** ob Welle 2 die semantischen Produkt-Tokens auf `--theme-elevation-*` abbildet oder eigene Admin-Bausteine erhält. Nicht Teil dieses Changes.
6. **Dark Mode:** nicht in dieser Welle; Token-Struktur soll ihn später ermöglichen.
7. **Automatisierte visuelle Regression:** Es gibt heute keine Baseline. Ob eine Screenshot-Prüfung eingeführt wird, ist offen; bis dahin bleibt die Browser-Abnahme manuell.
