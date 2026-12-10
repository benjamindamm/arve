## Why

Arves eigene Produktoberfläche – Portalrahmen, Startseite, Handbuch-Navigation, Suche, Dialoge, Katalogsuche und gemeinsame Formularelemente – ist heute ohne gemeinsame UI-Schicht gebaut. Im Arbeitsstand sind 60 als Client markierte Komponenten vorhanden; Buttons, Inputs, Dialoge, Badges und Statusflächen entstehen je Fläche neu. Die Folge sind belegbare Inkonsistenzen: Fokusregeln sind in `src/**/*.css` 18-mal als `3px solid var(--ring)` und 18-mal als `2px solid currentColor` umgesetzt, Radien reichen in der Produkt-UI von 2 bis 20 px, Bedienhöhen von 32 bis 66 px, und „Kopieren“ existiert doppelt in `src/docs/copy-text-button.tsx` und `src/docs/copy-value.tsx`. Ein gemeinsames Primitive-Layer fehlt vollständig: es gibt kein `src/components/ui`, kein `components.json`, kein `cn`-Utility und kein Tailwind-Setup. `tailwindcss` liegt lediglich als nicht deklarierter, extraneous Eintrag in `node_modules`.

Die Hausordnung erlaubt Arves Produktoberfläche ausdrücklich, shadcn/ui als interne UI-Bibliothek zu nutzen; dokumentierte Design-Systeme dürfen die Produktschicht nicht stylen. Der Change `canonical-page-structure` hat diese Schicht als Zielarchitektur festgehalten, aber bewusst **nicht beauftragt** und für jenen Auftrag Tailwind/Radix/shadcn ausgeschlossen. Diese Aussage bleibt für jenen Auftrag historisch korrekt. Der vorliegende Change löst nun die damals offen gelassene Statusentscheidung ein.

Der Produktverantwortliche hat entschieden:

1. Arves Produktoberfläche nutzt shadcn/ui-Komponenten als Quellcode in einer internen Schicht.
2. Technische Basis ist **Base UI** (`@base-ui/react`, bereits als direkte Abhängigkeit in Version 1.9.0 vorhanden), **kein Radix**. Übernommen wird die Base-UI-Variante der shadcn-Registry.
3. **Tailwind CSS v4** wird Styling-Basis für Arves eigene Produkt-UI. Bestehendes Plain-CSS bleibt während der Migration bestehen und wird komponentenweise abgelöst. Tailwind darf weder dokumentierte Design-System-Inhalte noch den Payload-Admin stylen.
4. Erste Migrationswelle sind **Portal und Handbuch**. Payload-Admin und MCP-App sind spätere, separate Wellen.
5. Es wird nicht stumpf ersetzt: shadcn/ui kommt nur dort zum Einsatz, wo es Konsistenz, Zustände, Tastaturverhalten oder Wartbarkeit nachweisbar verbessert.

## What Changes

- Eine interne UI-Schicht `src/components/ui` einführen. Die Komponenten werden als Quellcode aus der Base-UI-Variante der shadcn-Registry übernommen, auf Arve-Tokens angepasst und von Arve gepflegt. Es entsteht keine Laufzeitabhängigkeit von einem shadcn-Paket und keine Radix-Abhängigkeit.
- Tailwind CSS v4 über `@tailwindcss/postcss` einführen. Der Tailwind-Einstieg wird ausschliesslich vom `(docs)`-Layout importiert, nie vom `(payload)`-Layout. Dokumentierte Design-System-Renderer, Beispielseiten und der Payload-Admin bleiben bei ihrem bestehenden CSS.
- Das globale Preflight nicht ungeprüft einführen. Empfohlen ist ein Einstieg ohne Preflight (nur Theme- und Utilities-Layer) plus gezielte, komponentenlokale Basis-Normalisierung; die Entscheidung wird vor Etappe A bestätigt und mit einer Browser- und Print-Abnahme belegt.
- `@theme`/CSS-Variablen auf die vorhandenen Arve-Tokens abbilden: `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--primary`, `--primary-foreground`, `--ring`, den Grün-Akzent `#23483c`, das Papier `#f5f5ef` und eine Produkt-Radiusskala von 4–6 px. Die shadcn-Standardpalette und -Skala werden nicht übernommen.
- `cn` über `clsx` und `tailwind-merge`, Varianten über `class-variance-authority` einführen. `tailwind-merge` und `class-variance-authority` fehlen heute ganz; `clsx` liegt nur transitiv vor. Icons (lucide) werden nur bei belegtem Bedarf ergänzt, nicht vorab.
- Die Migration komponentenweise vollziehen: alte unlayered CSS-Regeln für ein migriertes Element werden im selben Schritt entfernt, statt Tailwind-Utilities und Altregeln dauerhaft parallel zu führen. Grund: unlayered CSS überschreibt Tailwind-Utilities.
- Jeden sichtbaren Umbau durch Vorher-/Nachher-Screenshots bei 320, 768 und 1200 px absichern. Ohne Vorher-Screenshot beginnt kein Umbau; eine unbeabsichtigte Layout-, Abstands-, Umbruch- oder Fokusänderung blockiert den Abschluss der Etappe.
- Erste Welle konkret migrieren: gemeinsame Bausteine Button, Input, Field und Badge; danach Dialog, Tabs und Toggle Group; anschliessend die beiden Kopieren-Implementierungen, die Handbuchsuche mit Kapitel-Button und Kapitel-Dialog, die Katalogsuche, das Editorial-Badge, die Startseiten-Tabs und das Site-Menü. `ScrollArea` bleibt Base UI und wird an dieselben Konventionen angeglichen.
- Native `<details>` in Langtext- und Inhaltsbereichen nicht pauschal durch JS-Accordions ersetzen. shadcn `Collapsible`/`Accordion` kommen nur bei echtem Bedarf an gesteuertem Zustand oder Animation zum Einsatz. Keine vollständige shadcn-`Sidebar`-App-Shell; die Handbuch-Sidebar ist Inhaltsnavigation.
- Statischen Export, Print und No-JS-Robustheit erhalten. Interaktive Inseln bleiben klein und client-only; Tailwind wird zur Buildzeit kompiliert, nicht zur Laufzeit injiziert.
- Die Abgrenzung als Prüfung absichern: keine design-system-spezifischen Verzweigungen, keine Tailwind-Utilities in Inhaltsrenderern, kein Tailwind-Einstieg im Admin-Layout.

## Nicht-Ziele

- Kein Umbau des Payload-Admin-Chromes. Eigene Admin-Views (`src/admin/**`) und der Payload-Admin bleiben in dieser Welle unverändert.
- Keine Migration der MCP-App, der Agent-UI oder der separaten MCP-HTML-Ausgaben.
- Keine Änderung an Inhaltsrenderern und Beispielen: `src/docs/page-reworks/`, `src/docs/comparisons/`, `src/docs/component-*`, `src/docs/color-*`, `src/docs/foundation-*`, `src/docs/layout-*`, `src/docs/data-*`, `src/docs/invoices/`, `src/demos/` sowie alle Renderer dokumentierter Systeme bleiben unangetastet.
- Keine Änderung an dokumentierten Design-System-Inhalten, System-Tokens, Systemrenderern, Katalogen oder Systemversionen.
- Keine Einführung von Radix. Keine Laufzeitabhängigkeit von shadcn/ui als Paket.
- Kein globales Tailwind-Preflight ohne belegte Prüfung; kein `!important` als Konfliktlösung.
- Keine pauschale Migration aller CSS-Seiten und kein paralleles Führen von Alt- und Neu-Styling für dasselbe Element.
- Keine vollständige shadcn-App-Shell (Sidebar, Command-Palette, Theme-Umschalter) ohne eigenen Bedarf.
- Keine Ersetzung nativer `<details>` durch gesteuerte Accordions ohne belegten Bedarf.
- Keine neue Icon-Bibliothek vor dem ersten belegten Bedarf.
- Keine Änderung an Datenbank, Schema, Migrationen, Seeds, Exportformaten oder MCP-Projektionen.
- Keine Barrierefreiheits- oder Release-Abnahme; keine Veröffentlichung, kein Commit und keine Dependency-Installation im Rahmen dieses Entwurfs.

## Capabilities

### New Capabilities

- `product-ui`: Neutrale Arve-Produktoberfläche auf Basis von Base UI, einer internen `src/components/ui`-Schicht und Tailwind v4; gemeinsame Bausteine, Token-Konformität, Fokus- und Tastaturverhalten, 44-px-Ziele, Isolation gegenüber dokumentierten Systemen und dem Admin sowie Erhalt von statischem Export und Print.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Der Change `canonical-page-structure` führt die Fähigkeit `arve-product-ui` bisher nur konzeptionell und ausdrücklich als „nicht beauftragt“. Dieser Change beauftragt sie als eigenständigen Change unter der Fähigkeit `product-ui`; jene früheren Aussagen werden nicht still überschrieben und bleiben für ihren Auftrag gültig. Bei einer späteren Archivierung sind die beiden Fähigkeitsbeschreibungen zusammenzuführen.

## Impact

- Abhängigkeiten: `tailwindcss` und `@tailwindcss/postcss` als Entwicklungsabhängigkeiten (Build-Werkzeuge); `class-variance-authority`, `tailwind-merge` und `clsx` als direkte Laufzeitabhängigkeiten der UI-Schicht; `lucide-react` wird für den aktuellen Bedarf nicht benötigt: Das vorhandene Lucide-`search.svg` wird inline übernommen. Heute ist `@base-ui/react` 1.9.0 vorhanden, `tailwindcss` 4.3.5 nur als extraneous Eintrag in `node_modules`, `clsx` 2.1.1 nur transitiv; `@tailwindcss/postcss`, `class-variance-authority` und `tailwind-merge` fehlen.
- Build: neues `postcss.config.mjs`, neuer Tailwind-Einstieg im `(docs)`-Layout, neue Dateien unter `src/components/ui/**`. Das PostCSS-Plugin wirkt auf die CSS-Verarbeitung des Next-Builds; die Admin-Ausgabe muss unverändert bleiben und wird geprüft.
- Portal: `src/app/(docs)/layout.tsx`, `src/app/(docs)/page.tsx` und die zugehörigen CSS-Dateien `docs.css`, `handbook.css`, `platform.css`.
- Produkt-UI-Inseln: `src/docs/documentation-nav.tsx`, `src/docs/handbook-navigation.tsx`, `src/docs/component-catalogue.tsx`, `src/docs/copy-value.tsx`, `src/docs/copy-text-button.tsx`, `src/docs/editorial-page.tsx`, `src/docs/arve-workflows.tsx`, `src/docs/site-menu.tsx`, `src/docs/scroll-area.tsx` und deren CSS.
- Unverändert: Payload-Admin, `src/app/(payload)/**`, `src/admin/**`, MCP, Datenbank, Inhalte, URLs, IDs, Freigaben und Exportformate.
- Prüfungen: `npm run typecheck`, `npm run build:static` mit `npm run check:static`, `npm run check:system-independence` und `openspec validate --all --strict --no-interactive`. Das Repository hat kein `test:unit` und kein `lint`; passende Prüfungen werden aus `package.json` gewählt. Details: [design.md](design.md), [analysis.md](analysis.md), [specs/product-ui/spec.md](specs/product-ui/spec.md), [tasks.md](tasks.md). Status: **Etappen A–C sowie D.2 und D.5 umgesetzt und geprüft; D.1, D.3, D.4, D.6–D.8 und E offen.** Keine Veröffentlichung und kein Commit ohne Auftrag.
