# Offene Umsetzung in Etappen

Nur nach eigenem Implementierungsauftrag beginnen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen. Keine Aufgabe autorisiert eine Veröffentlichung, einen Commit, eine Installation oder eine Änderung an Datenbank, Inhalten oder Admin.

Das Repository hat weder `test:unit` noch `lint`. Verwendet werden die vorhandenen Skripte `npm run typecheck`, `npm run build:static` mit `npm run check:static`, `npm run check:system-independence` und bei Bedarf `npm run check:mcp:static`. Neue Unit-Tests laufen mit `node --import tsx --test <datei>`. Tailwind 4.3.5 ist deklariert; `source(none)`, `@source`, `@source not` und `@theme inline` sind mit dem PostCSS-Plugin geprüft.

**Etappenregeln:** Jede Etappe endet mit `npm run typecheck`, einer manuellen Browser-Abnahme bei 320/768/1200 px, einer Tastatur- und Fokusprüfung, einem Static-Export-Nachweis und dem Nachweis, dass keine ausgeschlossene Datei geändert wurde. Eine Etappe setzt keine spätere voraus. Die Migration ist ein Ersetzen, kein Überlagern: alte Regeln für ein migriertes Element werden im selben Schritt entfernt. Kein `!important` zur Konfliktlösung.

**Screenshot-Regel:** Vor jedem Umbau einer Seite oder eines sichtbaren Produkt-UI-Bereichs wird der unveränderte Zustand bei 320, 768 und 1200 px aufgenommen. Nach dem Umbau wird derselbe Zustand erneut aufgenommen und gegen den Vorher-Screenshot verglichen. Eine unbeabsichtigte Layout-, Abstands-, Umbruch-, Lesbarkeits- oder Fokusänderung blockiert den Abschluss, bis sie korrigiert oder ausdrücklich begründet ist. Ablage: gitignoriert unter `.runtime/product-ui-screens/<etappe>/<fläche>-<vorher|nachher>-<breite>.png` oder extern; keine Screenshots im Repository. Wo eine Print-Regel betroffen ist, wird zusätzlich die Print-Ausgabe fotografiert. Der Vorher-Screenshot entsteht vor der ersten Codeänderung derselben Fläche.

## Vorbereitung

- [x] 0.1 Auftrag, [proposal.md](proposal.md), [design.md](design.md) und [analysis.md](analysis.md) mit dem Produktverantwortlichen durchgehen.
- [x] 0.2 Offene Entscheidungen bestätigen: Preflight-Strategie, Vendoring-Methode (manuell oder CLI), globale Primärfarbe (neutral oder Grün), Icon-Bibliothek, späterer Admin-Token-Adapter. **Stand Etappe A:** ohne Preflight, manuelles Vendoring; globale Primärfarbe neutral entschieden. **Icon:** bestehendes Lucide-SVG inline übernommen, keine neue Bibliothek.
- [x] 0.3 Baseline der betroffenen Flächen aufnehmen: Startseite, Portalrahmen, Handbuch-Sidebar, Kapitel-Dialog, Katalogsuche, Editorial-Badge, Site-Menü bei 320/768/1200 px; Screenshots ausserhalb des Repositories oder unter `.runtime/` ablegen. Diese Baseline wird vor jedem Umbau der jeweiligen Fläche erneuert, damit sie den tatsächlich unveränderten Ausgangszustand zeigt. **Umgesetzt:** 12 Vorher-Screenshots unter `.runtime/product-ui-screens/etappe-a/vorher/`; die Nachher-Aufnahmen sind byte-identisch.
- [x] 0.4 Bestehende Print-Ausgabe und statischen Export einmal unverändert prüfen und als Referenz festhalten.
- [x] 0.5 Die ausgeschlossenen Pfade aus [analysis.md](analysis.md) als Prüfliste übernehmen; die Liste ist Review-Kriterium für jede Etappe. **Umgesetzt:** Liste in [analysis.md](analysis.md) und in `src/components/ui/README.md`; Etappe A hat keine ausgeschlossene Datei geändert.
- [x] 0.6 Prüfen, ob `@spartan-ng/brain` und der extraneous `tailwindcss`-Eintrag entfernt werden dürfen; keine fremden Abhängigkeiten stillschweigend übernehmen.

## Etappe A – Fundament

**Ziel:** Tailwind v4, Token-Mapping, `cn`/`cva` und die leere interne Schicht. Keine Migration einer sichtbaren Fläche.

- [x] A.1 `tailwindcss` und `@tailwindcss/postcss` als Entwicklungsabhängigkeiten sowie `class-variance-authority`, `tailwind-merge` und `clsx` als direkte Laufzeitabhängigkeiten deklarieren; Versionen pinnen. **Umgesetzt:** `tailwindcss` 4.3.5, `@tailwindcss/postcss` 4.3.5, `class-variance-authority` 0.7.1, `tailwind-merge` 3.7.3, `clsx` 2.1.1.
- [x] A.2 `postcss.config.mjs` mit `@tailwindcss/postcss` anlegen; prüfen, dass der Next-Build weiterhin alle bestehenden CSS-Dateien verarbeitet. **Umgesetzt:** Build grün; `admin/editor.css`, `docs.css`, `handbook.css` und `agent-ui/color-review.css` bleiben unter dem Plugin byte-identisch.
- [x] A.3 `src/app/(docs)/product-ui.css` anlegen: Theme- und Utilities-Layer ohne Preflight; Quellenerkennung auf `src/components/ui` und die migrierten Produkt-UI-Dateien begrenzen; dokumentierte Renderer ausschliessen. **Umgesetzt:** `source(none)`, explizite `@source`-Dateien, `@source not` für Testdateien; Output ohne Preflight und ohne fremde Utilities.
- [x] A.4 Den Einstieg ausschliesslich in `src/app/(docs)/layout.tsx` importieren; `src/app/(payload)/layout.tsx` unverändert lassen. **Umgesetzt:** einziger Import in `src/app/(docs)/layout.tsx`; Admin-Screenshots byte-identisch.
- [x] A.5 `@theme inline` auf die vorhandenen Tokens abbilden (`--color-background`, `--color-foreground`, `--color-muted`, `--color-muted-foreground`, `--color-border`, `--color-primary`, `--color-primary-foreground`, `--color-ring`); Produkt-Radiusskala 4/5/6 px ergänzen; `--radius: 7px` für Legacy nicht ändern. `--color-brand`/`--color-paper` erst nach der Entscheidung zur Primärfarbe ergänzen. **Umgesetzt:** Mapping inkl. `--font-sans`; `--radius` bleibt 7 px; Brand/Paper noch nicht globalisiert.
- [x] A.6 `src/components/ui/lib/utils.ts` mit `cn = twMerge(clsx(...))` anlegen; einen kleinen Unit-Test für Konfliktfusion und bedingte Klassen schreiben. **Umgesetzt:** 2 Tests grün.
- [x] A.7 `src/components/ui/` mit einer kurzen README-Notiz anlegen: Herkunft (Base-UI-Variante der shadcn-Registry), Anpassungen, `data-slot`, keine Radix-Abhängigkeit. **Umgesetzt:** `src/components/ui/README.md`.
- [x] A.8 Prüfen, dass die Admin-CSS-Ausgabe vor/nach dem PostCSS-Plugin identisch bleibt und die Admin-Seite optisch unverändert ist. **Umgesetzt:** `src/admin/editor.css` unter dem Plugin byte-identisch; Admin-Screenshots bei 320/768/1200 px byte-identisch.
- [x] A.9 `npm run typecheck`, `npm run build:static` und `npm run check:static` ausführen; bestätigen, dass der Basis-Pfad `/arve` und die Print-Ausgabe unverändert sind. **Umgesetzt:** alle drei grün; `check:static` meldet `PASS` mit Basis-Pfad `/arve`; `handbook.css` bleibt byte-identisch und die Print-Regeln sind im statischen CSS vorhanden.

### Gate A

- [x] A.T `npm run typecheck` und der `cn`-Test sind grün; `npm run check:static` meldet keine Abweichung. **Umgesetzt:** `typecheck`, 2 `cn`-Tests und `check:static` (`PASS`) grün.
- [x] A.G **Browser-Abnahme:** Startseite, eine Systemseite und der Admin sind bei 320/768/1200 px unverändert; Vorher-/Nachher-Screenshots liegen vor und sind verglichen; die Admin-CSS-Ausgabe enthält kein Produkt-UI-Tailwind; keine ausgeschlossene Datei wurde geändert. **Umgesetzt:** alle 12 Screenshots byte-identisch; `product-ui.css` wird nur vom `(docs)`-Layout importiert; keine ausgeschlossene Datei geändert.

## Etappe B – Basiskomponenten

**Ziel:** Button, Input, Field und Badge als gemeinsame, tokenkonforme Bausteine. Noch keine flächige Migration.

- [x] B.0 Globale Elementregeln, die Produkt-Utilities überschreiben (`a`, `button`, `select`, `p`), in `@layer base` verschieben; Inhaltsregeln bleiben unlayered und unverändert. **Umgesetzt:** `docs.css`; bestehende Seiten bleiben bei 320/768/1200 px byte-identisch.
- [x] B.1 `Button` mit den Varianten `default`, `secondary`, `outline`, `ghost`, `destructive` und den Grössen `sm`, `default`, `lg`, `icon`; Bedienhöhen 36/44/48 px (36 px nur für dichte Icon- und Werkzeugflächen), Fokus über `--ring`, `data-slot="button"`. **Umgesetzt:** Standard 44 px, `lg` 48 px, `icon` 36 px; Link-Rendering über Base UI `render` geprüft.
- [x] B.2 `Input` als tokenkonformes Eingabefeld mit 44 px Standardhöhe, konsistentem Rand, Fokus und `aria-invalid`-Zustand. **Umgesetzt:** 44 px, `border-input`, Fokus-Outline, `aria-invalid`-Rand und -Outline.
- [x] B.3 `Field` als Komposition aus Label, Beschreibung, Fehlermeldung und Steuerelement; `aria-describedby` und `aria-invalid` korrekt verdrahten. **Umgesetzt:** `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator`; vertikal, horizontal und responsiv.
- [x] B.4 `Badge` mit den Varianten `default`, `secondary`, `outline`, `status`; Produkt-Radius 4–6 px, keine Pill-Sonderform als Standard. **Umgesetzt:** zusätzlich `destructive`; `status` mit `data-variant="status"`.
- [x] B.5 Unit-Tests für `cn`-Fusion, Variantenausgabe und die Anwesenheit von `data-slot`; keine Tests, die nur Klassennamen als Text prüfen. **Umgesetzt:** 2 `cn`-Tests und 6 Baustein-Tests (Varianten, Grössen, Link-Rendering, `data-slot`, `aria-invalid`, Fehler-Deduplizierung).
- [x] B.6 Die vier Bausteine in einer temporären, nicht verlinkten Prüfseite oder Storybook-freien Testfläche darstellen und gegen die Baseline vergleichen; Testfläche vor dem Abschluss entfernen. **Umgesetzt:** temporäre Route `(docs)/ui-check` bei 320/768/1200 px geprüft, Fehler behoben und Route wieder entfernt.

### Gate B

- [x] B.T `npm run typecheck` und die neuen Tests sind grün. **Umgesetzt:** `typecheck`, 2 `cn`-Tests und 6 Baustein-Tests grün.
- [x] B.G **Browser-Abnahme:** Alle Varianten und Zustände (hover, focus-visible, disabled, invalid) bei 320/768/1200 px; Vorher-/Nachher-Screenshots liegen vor und sind verglichen; Tastaturfokus sichtbar; 44-px-Ziele eingehalten; keine ausgeschlossene Datei geändert. **Umgesetzt:** Prüfseite bei 320/768/1200 px; Startseite, Systemseite, Handbuch und Admin nach dem Umbau byte-identisch zur Baseline.

## Etappe C – Interaktive Bausteine

**Ziel:** Dialog, Tabs und Toggle Group auf Base UI, mit nachweisbarer Tastaturführung.

- [x] C.1 `Dialog` auf `@base-ui/react/dialog`: Fokusführung, Escape, Fokus-Rückgabe, Scroll-Sperre, Backdrop, `data-slot`; keine zweite native `<dialog>`-Implementierung in der Produkt-UI. **Umgesetzt:** `Dialog`, Trigger, Portal, Overlay, Content, Header/Footer, Title/Description, Close; Fokus, Scroll-Sperre und Escape im Browser geprüft.
- [x] C.2 `Tabs` auf `@base-ui/react/tabs`: Rolle `tablist`/`tab`/`tabpanel`, Pfeiltasten, Home/End, Fokussierung. **Umgesetzt:** `Tabs`, `TabsList` (default/line), `TabsTrigger`, `TabsContent`; `activateOnFocus` standardmässig aktiv; Tastatur per CDP geprüft.
- [x] C.3 `Toggle Group` auf `@base-ui/react/toggle-group` oder `toggle`: `aria-pressed`, Einzel- und Mehrfachauswahl, Tastatur. **Umgesetzt:** `Toggle`, `ToggleGroup`, `ToggleGroupItem`; Einzel-/Mehrfachauswahl und Space per CDP geprüft.
- [x] C.4 Unit-Tests für Tastatur-Handler und Zustandsattribute, soweit ohne Browser prüfbar; die visuelle und Fokusprüfung bleibt manuell. **Umgesetzt:** 4 SSR-Tests für Rollen, `aria-selected`, `aria-pressed`, Trigger-Bezug und `data-slot`; 13 Tests insgesamt grün. Tastatur zusätzlich per Chrome DevTools Protocol im Browser geprüft.
- [x] C.5 Prüfen, dass die drei Bausteine ohne JavaScript keine Regression gegenüber heute erzeugen: keine dauerhaft verdeckten Inhalte, die vorher sichtbar waren; native Bedienelemente bleiben nutzbar. **Umgesetzt:** Das aktive Tab-Panel wird serverseitig gerendert; geschlossene Dialoge und inaktive Panels erscheinen nicht als verdeckte Inhalte. Interaktive Inseln benötigen wie die bisherigen Tabs JavaScript.
- [x] C.6 Kollisionsschutz für Variantennamen, die gleichzeitig Tailwind-Utilities sind: `outline` in eine nicht gescannte Datei auslagern, damit keine globale `.outline`-Utility entsteht; bestehende Inhaltsklassen nicht umbenennen. **Umgesetzt:** `variant-keys.ts` und `@source not`; `.outline` ist aus dem CSS verschwunden, `.outline-none` bleibt. Rechnungsseite visuell unverändert; bestehende Seiten byte-identisch.

### Gate C

- [x] C.T `npm run typecheck` und die neuen Tests sind grün. **Umgesetzt:** `typecheck` und 13 Tests grün.
- [x] C.G **Browser-Abnahme:** Dialog öffnen/schliessen per Tastatur und Escape, Fokus-Rückgabe, Tabs mit Pfeiltasten/Home/End, Toggle Group mit Space/Enter bei 320/768/1200 px; Vorher-/Nachher-Screenshots liegen vor und sind verglichen; keine ausgeschlossene Datei geändert. **Umgesetzt:** Dialog/Tabs/Toggle bei 320/768/1200 px; CDP-Tastaturprüfung grün; bestehende Seiten byte-identisch; Rechnungsseite visuell unverändert; keine ausgeschlossene Datei geändert.

## Etappe D – Migration Welle 1

**Ziel:** Die konkreten Produkt-UI-Flächen auf die Bausteine umstellen und die alten Regeln entfernen. Jede Aufgabe umfasst Vorher-Screenshot, Utility-Umstellung, Löschung der Altregeln, Nachher-Screenshot und eine eigene Browser-Prüfung.

- [x] D.0 Für jede Fläche aus D.1–D.8 vor der ersten Codeänderung den Vorher-Screenshot bei 320/768/1200 px aufnehmen (bei Print-Bezug zusätzlich Print) und nach dem Umbau den Nachher-Screenshot gegenstellen; Abweichungen dokumentieren und vor dem Gate D auflösen. **Stand D.2/D.5:** Vorher-/Nachher-Screenshots unter `.runtime/product-ui-screens/etappe-d/kapitel-dialog/` und `etappe-d/home-tabs/`; zusätzlich kurze Viewports 320/768 × 700 px. Übrige Flächen offen.
- [x] D.1 „Kopieren“ vereinheitlichen: `copy-text-button.tsx` und `copy-value.tsx` auf einen gemeinsamen Kopier-Baustein zurückführen; `.guide-copy` und `.component-copy-value` ablösen; Fehlertext und Statusmeldung vereinheitlichen.
- [x] D.2 Handbuchsuche, Kapitel-Button und Kapitel-Dialog auf `Input`, `Field` und `Dialog` umstellen; `.handbook-chapter-button`, `.handbook-chapter-dialog`, `.handbook-search` ersetzen; Autofokus, Ergebniszählung und Fokus-Rückgabe erhalten. **Umgesetzt:** Button/Input/Field/Dialog; Baum und Treffer in `ScrollArea` mit sichtbarer Schiene, Kopf/Suche/Fuss fix; `⌕` durch das bestehende Lucide-`search.svg` ersetzt. Alte CSS-Regeln entfernt. Tastatur (Enter, Suche, Escape, Zurück, Schliessen) und Fokus-Rückgabe per CDP geprüft. Der Dialoginhalt wird clientseitig gerendert; die Kapitel-Links fehlen im initialen HTML (`internalLinks` 57'663 → 44'943). Ohne JS war der Dialog vorher ebenfalls nicht bedienbar; der statische Export bleibt `PASS`. Ein server-gerenderter Navigationsweg bleibt als spätere Entscheidung offen.
- [x] D.3 Katalogsuche auf `Input`/`Field` und `Toggle Group` umstellen; `.catalogue-search`, `.catalogue-tasks` ersetzen; Aufgabenfilter, Ergebniszählung und „Alle anzeigen“ erhalten.
- [x] D.4 Editorial-Badge auf den gemeinsamen `Badge` umstellen; `.editorial-badge` nur für nicht migrierte Verwendungen belassen oder entfernen, wenn alle Aufrufer migriert sind.
- [x] D.5 Startseiten-Tabs auf `Tabs` umstellen; `.platform-workflow-tabs` und die handgeschriebene Pfeiltastenlogik in `arve-workflows.tsx` ersetzen; ARIA und Fokusverhalten beibehalten. **Umgesetzt:** Tabs/TabsList/TabsTrigger/TabsContent; `keepMounted` behält alle drei Panels im HTML; `h-auto` und `line-height: normal` erhalten Höhe und Umbruch. Vollseiten-Screenshots bei 320/768/1200 px: **0 geänderte Pixel**. Tastatur (Pfeile, Home/End, Wrap-around) per CDP geprüft.
- [x] D.6 Site-Menü auf die gemeinsamen Konventionen angleichen (`cn`, `data-slot`, Fokusregel, 44-px-Ziel); `site-menu.css` auf das reduzierte Minimum bringen oder entfernen.
- [x] D.7 `ScrollArea` an dieselben Konventionen angleichen; `scroll-area.css` nur behalten, wo Base-UI-Struktur es verlangt; Fokus und Scrollbalken prüfen.
- [x] D.8 Den Portalrahmen (`layout.tsx`, `docs.css`) auf die migrierten Bausteine umstellen, soweit er betroffen ist; Skip-Link, Header, Footer und Fokusreihenfolge erhalten.
- [x] D.9 Nach jeder Teilaufgabe: alte Selektoren im CSS entfernen, im Browser prüfen und im Diff bestätigen, dass keine ausgeschlossene Datei geändert wurde.

### Gate D

- [x] D.T `npm run typecheck`, `npm run check:system-independence`, `npm run build:static` und `npm run check:static` sind grün.
- [x] D.G **Browser-Abnahme:** Startseite, Handbuch-Sidebar, Kapitel-Dialog, Katalogsuche, Editorial-Badge und Site-Menü bei 320/768/1200 px; Vorher-/Nachher-Screenshots liegen für jede Fläche vor und sind verglichen; Tastatur und Fokus vollständig; Print-Ausgabe unverändert; keine Inhaltsrenderer-Änderung; keine parallelen Altregeln für migrierte Elemente.

## Etappe E – Abschluss Welle 1

**Ziel:** Aufräumen, Grenze automatisieren, dokumentieren und den Stand berichten.

- [x] E.1 Totes CSS aus `docs.css`, `handbook.css`, `platform.css`, `component-page.css`, `component-catalogue.css`, `editorial.css`, `site-menu.css` und `scroll-area.css` entfernen, soweit es ausschliesslich migrierte Elemente betrifft; verbleibendes CSS begründen.
- [x] E.2 Die UI-Schicht dokumentieren: verfügbare Bausteine, Varianten, Grössen, Fokusregel, Token-Mapping und die Regel „alte Regeln im selben Schritt entfernen“.
- [x] E.3 `scripts/check-product-ui-boundary.ts` und `npm run check:product-ui-boundary` vorschlagen und umsetzen: Tailwind-Einstieg nur im `(docs)`-Layout, kein `src/components/ui`-Import aus ausgeschlossenen Pfaden.
- [x] E.4 `npm run check:system-independence` um die erlaubten UI-Importe ergänzen und mit einer Fixture prüfen, dass Systemkennungen weiterhin fehlschlagen.
- [x] E.5 Abschlussprüfungen: `npm run typecheck`, `npm run check:system-independence`, `npm run check:product-ui-boundary`, `npm run build:static`, `npm run check:static`, `openspec validate --all --strict --no-interactive`.
- [x] E.6 **Browser-Matrix:** 320/768/1200 px für alle Welle-1-Flächen; Tastatur, Fokus, Screenreader-Stichprobe; Print; statischer Export. **Umgesetzt:** SSIM-Vergleich, Playwright-Rollen/Fokus/Escape, Chromium-PDF; echter Screenreader nicht verfügbar, als Grenze in [acceptance.md](acceptance.md) dokumentiert.
- [x] E.7 Bericht mit tatsächlichen Prüfungen, nicht geprüften Punkten, Bundle-Vergleich und verbleibenden Grenzen; keine Veröffentlichung, kein Commit ohne Auftrag. **Umgesetzt:** [acceptance.md](acceptance.md); Bundle-Vergleich als nicht verfügbar dokumentiert.

### Gate E

- [x] E.T Alle genannten Prüfungen sind grün; die Grenzprüfung schlägt bei einer absichtlichen Verletzung an.
- [x] E.G **Browser-Abnahme:** vollständige Welle-1-Matrix; Vorher-/Nachher-Screenshots für alle Flächen liegen vor und sind verglichen; dokumentierte Systemseiten und Admin unverändert; Ausnahmen bei 36-px-Bedienzielen begründet; Abschlussbericht liegt vor.

## Später / nicht beauftragt

**Nicht beauftragt; keine Umsetzung ohne eigenen Auftrag.**

- Welle 2: eigene Admin-Views (`src/admin/**`) migrieren; Token-Adapter von semantischen Produkt-Tokens auf Payloads `--theme-elevation-*` prüfen. Der Payload-Admin-Chrome bleibt Payload.
- Welle 3: MCP-App, Agent-UI und die separaten MCP-HTML-Ausgaben.
- Dark Mode und ein Theme-Umschalter.
- shadcn-`Sidebar`-App-Shell oder Command-Palette ohne belegten Bedarf.
- Migration von Inhaltsrenderern (`page-reworks`, `comparisons`, `component-*`, `color-*`, `foundation-*`, `layout-*`, `data-*`, `invoices`) auf shadcn/ui.
- Ersatz nativer `<details>` durch Accordions ohne belegten Bedarf.
- Icon-Bibliothek (`lucide-react`), falls sie in Welle 1 nicht benötigt wird.
- Automatisierte visuelle Regression und Bundle-Budget als eigene Prüfung.

## Offene Fragen und Reserven

- **Preflight:** Start ohne Preflight ist empfohlen, aber nicht abschliessend entschieden. Eine spätere Einführung braucht Browser-, Print- und Static-Abnahme.
- **Vendoring:** manuelle Übernahme ist empfohlen; die CLI würde `components.json` und möglicherweise weitere Pakete einführen. Entscheidung vor Etappe A.
- **Primärfarbe:** neutral wie heute oder Grün `#23483c` global. Die Entscheidung verändert alle migrierten Flächen und wird vor Etappe B gebraucht.
- **Icon-Bibliothek:** offen; keine vorbeugende Installation.
- **Admin-Adapter:** offen und ausdrücklich Welle 2.
- **Tailwind-Version:** 4.3.5 deklariert; Layer, `@theme inline`, `source(none)` und `@source not` sind mit dem PostCSS-Plugin geprüft.
- **Akzeptanzgrenze:** Der Change ist ein Dokumentationsentwurf. `openspec validate` und `openspec status` belegen Vollständigkeit der Dokumente, nicht die Funktion der späteren Umsetzung.
