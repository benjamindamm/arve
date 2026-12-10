## ADDED Requirements

### Requirement: Geltungsbereich der Produktoberfläche

Arve MUSS (SHALL) zwischen der eigenen Produktoberfläche und den dokumentierten Design-Systemen unterscheiden. Die Produktoberfläche umfasst Portalrahmen, Startseite, Handbuch-Navigation, Suche, Dialoge, gemeinsame Formularelemente und Statusanzeigen. Dokumentierte Design-Systeme liefern Inhalte, Tokens, Beispiele, Kataloge und Renderer; sie dürfen die Produktoberfläche weder stylen noch ersetzen. Die Produktoberfläche MUSS unabhängig von der Kennung eines dokumentierten Systems funktionieren.

#### Scenario: Systemwechsel

- **WHEN** eine Person ein anderes dokumentiertes Design-System öffnet
- **THEN** bleiben Portalrahmen, Navigation, Suche, Dialoge und gemeinsame Bausteine unverändert

#### Scenario: Systemkennung in der Produktoberfläche

- **WHEN** eine Produkt-UI-Komponente `system === 'shadcn'`, einen festen `/systems/shadcn/...`-Pfad oder eine slugbasierte Auswahl prüft
- **THEN** ist das unzulässig und die Grenzprüfung schlägt fehl

#### Scenario: Dokumentationsinhalt gestaltet die Produktoberfläche

- **WHEN** Tokens, CSS oder Renderer eines dokumentierten Systems geladen werden
- **THEN** verändern sie die Produktoberfläche nicht

### Requirement: Interne UI-Schicht auf Base UI

Die Produktoberfläche MUSS (SHALL) gemeinsame Bausteine aus einer internen Schicht `src/components/ui` verwenden. Die Bausteine MÜSSEN auf `@base-ui/react` aufbauen und als Quellcode aus der Base-UI-Variante der shadcn-Registry übernommen, auf Arve angepasst und im Repository gepflegt werden. Radix-Abhängigkeiten und Laufzeitabhängigkeiten von einem shadcn-Paket sind unzulässig (SHALL NOT). Produktspezifische Kompositionen wie „Wert kopieren“ DÜRFEN ausserhalb der Primitiveschicht liegen, MÜSSEN aber die gemeinsamen Bausteine verwenden.

#### Scenario: Neuer gemeinsamer Baustein

- **WHEN** eine neue Produkt-UI-Fläche einen Button, ein Eingabefeld, einen Dialog, Tabs oder ein Badge benötigt
- **THEN** verwendet sie den vorhandenen Baustein aus `src/components/ui` und baut keine zweite Variante

#### Scenario: Primitive-Herkunft

- **WHEN** ein Baustein interaktives Verhalten wie Menü, Dialog, Tabs oder Toggle Group benötigt
- **THEN** stammt das Verhalten aus `@base-ui/react` und nicht aus Radix

#### Scenario: Anpassung statt unveränderter Import

- **WHEN** eine Registry-Komponente übernommen wird
- **THEN** ist sie auf Arve-Tokens und -Konventionen angepasst, mit `data-slot` versehen und im Repository nachvollziehbar dokumentiert

### Requirement: Token-Konformität

Die Produktoberfläche MUSS (SHALL) ihre Farben, Flächen, Ränder und Fokusfarben aus den vorhandenen semantischen Arve-Tokens beziehen (`--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--primary`, `--primary-foreground`, `--ring`). Der Grün-Akzent `#23483c` und das Papier `#f5f5ef` DÜRFEN nur dort verwendet werden, wo sie ausdrücklich als Akzent gesetzt sind. Die shadcn-Standardpalette und die shadcn-Radiuskette werden nicht übernommen (SHALL NOT). Für migrierte Bausteine MUSS (SHALL) eine Produkt-Radiusskala von 4–6 px gelten; der bestehende Legacy-Wert `--radius: 7px` bleibt für nicht migriertes CSS erhalten.

#### Scenario: Farbe in einem Baustein

- **WHEN** ein migrierter Button, ein Feld oder ein Badge gestaltet wird
- **THEN** verwendet er semantische Tokens und keine festen Hex-Werte der shadcn-Palette

#### Scenario: Startseiten-Akzent

- **WHEN** die Startseite ihren grünen Akzent verwendet
- **THEN** geschieht das über einen gescopten Akzent und nicht über einen fest im Primitive verdrahteten Farbwert

#### Scenario: Radius

- **WHEN** ein migrierter Baustein eine Ecke rundet
- **THEN** nutzt er die Produkt-Skala (4–6 px) und nicht 7–20 px aus dem Altbestand

### Requirement: Einheitliches Fokus- und Tastaturverhalten

Die Produktoberfläche MUSS (SHALL) eine gemeinsame Fokusregel verwenden. Fokussierte Elemente MÜSSEN sichtbar und tokenbasiert sein; die bisherige Mischung aus `3px solid var(--ring)` und `2px solid currentColor` darf in migrierten Flächen nicht fortbestehen (SHALL NOT). Interaktive Bausteine MÜSSEN per Tastatur erreichbar und bedienbar sein. Base-UI-Komponenten MÜSSEN ihre Tastaturführung (Tab-Reihenfolge, Pfeiltasten, Home/End, Escape, Fokus-Rückgabe) behalten.

#### Scenario: Sichtbarer Fokus

- **WHEN** ein migriertes Element per Tastatur fokussiert wird
- **THEN** erscheint ein sichtbarer Fokusring aus `--ring` mit definiertem Offset

#### Scenario: Dialog mit Tastatur

- **WHEN** ein Dialog geöffnet und mit Escape geschlossen wird
- **THEN** kehrt der Fokus zum auslösenden Element zurück und die Seite bleibt scrollbar wie zuvor

#### Scenario: Tabs mit Pfeiltasten

- **WHEN** eine Tabliste fokussiert ist und die Pfeiltasten gedrückt werden
- **THEN** wechselt die Auswahl nach der erwarteten Reihenfolge und der Fokus bleibt in der Tabliste

### Requirement: Bedienziele

Eigenständige Aktionen und Formularelemente in migrierten Produkt-UI-Flächen MÜSSEN (SHALL) mindestens 44 px hoch sein. Dichte Icon-Buttons und Werkzeugleisten DÜRFEN (MAY) 36 px verwenden, wenn 44 px das Layout nachweislich unbrauchbar machen; die Ausnahme MUSS im Code begründet und im Browser geprüft werden. Inline-Textlinks sind keine 44-px-Ziele, MÜSSEN aber ausreichend Abstand zu benachbarten Zielen halten.

#### Scenario: Formularfeld

- **WHEN** ein migriertes Eingabefeld oder eine primäre Aktion dargestellt wird
- **THEN** beträgt die Bedienhöhe mindestens 44 px

#### Scenario: Dokumentierte Ausnahme

- **WHEN** ein Icon-Button in einer dichten Werkzeugleiste 36 px hoch bleibt
- **THEN** ist die Ausnahme im Code begründet und die Tastaturbedienung geprüft

### Requirement: Tailwind nur für die Produktoberfläche

Tailwind CSS v4 MUSS (SHALL) ausschliesslich für die Produktoberfläche geladen werden. Der Tailwind-Einstieg MUSS (SHALL) nur vom `(docs)`-Layout importiert werden. Das `(payload)`-Layout, der Payload-Admin, die MCP-App und alle Inhaltsrenderer importieren weder den Tailwind-Einstieg noch verwenden sie Tailwind-Utilities (SHALL NOT). Ein globales Preflight wird nicht ohne dokumentierte Browser- und Print-Abnahme eingeführt (SHALL NOT).

#### Scenario: Admin bleibt unberührt

- **WHEN** der Payload-Admin gebaut oder geöffnet wird
- **THEN** enthält seine CSS-Ausgabe kein Produkt-UI-Tailwind und sein Erscheinungsbild ist unverändert

#### Scenario: Inhaltsrenderer

- **WHEN** eine Seite eines dokumentierten Systems gerendert wird
- **THEN** stammen ihre Inhaltsstile weiterhin aus dem bestehenden CSS und nicht aus Produkt-UI-Utilities

#### Scenario: Preflight

- **WHEN** Tailwind ohne Preflight eingeführt wird
- **THEN** bleiben bestehende Dokumentations- und Print-Stile unverändert; eine spätere Preflight-Einführung braucht einen eigenen Nachweis

### Requirement: Koexistenz und komponentenweise Migration

Die Migration MUSS (SHALL) komponentenweise erfolgen. Für ein migriertes Element MÜSSEN die bisherigen CSS-Regeln im selben Schritt entfernt werden; Tailwind-Utilities und Altregeln werden nicht dauerhaft parallel gepflegt (SHALL NOT). Konflikte mit unlayered CSS werden nicht durch `!important` gelöst (SHALL NOT). Nicht migrierte Flächen bleiben funktionsfähig und unverändert.

#### Scenario: Migrierter Button

- **WHEN** ein Button auf den gemeinsamen Baustein umgestellt wird
- **THEN** existieren seine alten Klassen- und Elementregeln nicht mehr und es gibt keine optische Doppelwirkung

#### Scenario: Nicht migrierte Fläche

- **WHEN** eine Fläche in dieser Welle nicht migriert wird
- **THEN** bleibt sie mit ihrem bestehenden CSS funktionsfähig

### Requirement: Vorher-Screenshot vor jeder Seitenmigration

Vor jedem Umbau einer Seite oder eines sichtbaren Produkt-UI-Bereichs MUSS (SHALL) ein Screenshot des unveränderten Zustands aufgenommen werden. Der Satz MUSS die betroffene Seite mindestens bei 320, 768 und 1200 px Breite abdecken. Nach dem Umbau MUSS derselbe Zustand erneut aufgenommen und mit dem Vorher-Screenshot verglichen werden. Eine unbeabsichtigte Änderung an Layout, Abständen, Umbruch, Lesbarkeit oder Fokus blockiert den Abschluss der Etappe, bis sie korrigiert oder ausdrücklich begründet ist. Screenshots werden nicht ins Repository eingecheckt; sie liegen in einem gitignorierten oder externen Ablageort.

#### Scenario: Umbau ohne Vorher-Screenshot

- **WHEN** eine Seite oder ein sichtbarer Produkt-UI-Bereich umgebaut werden soll und kein Vorher-Screenshot bei 320/768/1200 px vorliegt
- **THEN** darf der Umbau nicht beginnen

#### Scenario: Abweichender Nachher-Screenshot

- **WHEN** der Nachher-Screenshot eine unbeabsichtigte Layout-, Abstands-, Umbruch- oder Fokusänderung zeigt
- **THEN** wird die Änderung korrigiert oder die Abweichung ausdrücklich dokumentiert und freigegeben

#### Scenario: Nicht betroffene Seite

- **WHEN** eine Seite nicht umgebaut wird
- **THEN** bleibt ihr Layout unverändert und wird bei der Abnahme stichprobenartig gegen die Baseline geprüft

### Requirement: Native Details und Inhaltsnavigation bleiben

Native `<details>`-Elemente in Inhalten und Langtexten werden nicht pauschal durch gesteuerte Accordions ersetzt (SHALL NOT). shadcn `Collapsible` oder `Accordion` DÜRFEN (MAY) nur bei belegtem Bedarf an gesteuertem Zustand, Animation oder Tastaturverhalten eingesetzt werden, das `<details>` nicht leistet. Die Handbuch-Sidebar bleibt Inhaltsnavigation; eine vollständige shadcn-`Sidebar`-App-Shell wird nicht eingeführt (SHALL NOT).

#### Scenario: Langtext mit Details

- **WHEN** ein Inhaltsabschnitt ein `<details>`-Element enthält
- **THEN** bleibt es ohne JavaScript bedienbar und wird nicht durch ein Accordion ersetzt

#### Scenario: Sidebar

- **WHEN** die Handbuch-Navigation dargestellt wird
- **THEN** bleibt sie eine Inhaltsnavigation und keine App-Shell mit zusätzlichen Produktbereichen

### Requirement: Statischer Export, Print und No-JS

Die Einführung von Tailwind und der UI-Schicht MUSS (SHALL) den statischen Export, die Print-Ausgabe und die No-JS-Robustheit erhalten. Tailwind MUSS zur Buildzeit kompiliert werden; Laufzeit-Injektion von Styles und ein neuer globaler Client-Provider sind unzulässig (SHALL NOT). Interaktive Inseln MÜSSEN klein und client-only bleiben.

#### Scenario: Statischer Export

- **WHEN** `npm run build:static` und `npm run check:static` ausgeführt werden
- **THEN** läuft der Export mit Basis-Pfad `/arve` durch und alle Produkt-UI-Flächen sind gestaltet und verlinkt

#### Scenario: Print

- **WHEN** eine Handbuchseite gedruckt wird
- **THEN** bleiben die bestehenden Print-Regeln wirksam und die Navigation wird wie bisher ausgeblendet

#### Scenario: Kein JavaScript

- **WHEN** eine Seite ohne JavaScript geladen wird
- **THEN** bleiben Inhalte lesbar und native Bedienelemente funktionsfähig

### Requirement: Unveränderte Inhalte, Admin und MCP

Dieser Change verändert keine Inhaltsrenderer, dokumentierten Systeminhalte, Admin-Views, den Payload-Admin-Chrome, die MCP-App oder Datenbank-, Export- und MCP-Projektionen (SHALL NOT). Die Pfade `src/docs/page-reworks/`, `src/docs/comparisons/`, `src/docs/component-*`, `src/docs/color-*`, `src/docs/foundation-*`, `src/docs/layout-*`, `src/docs/data-*`, `src/docs/invoices/`, `src/demos/` und `src/app/(payload)/**` bleiben unangetastet.

#### Scenario: Inhaltsrenderer

- **WHEN** eine Datei unter den ausgeschlossenen Pfaden im Diff erscheint
- **THEN** ist das ein Verstoss gegen den Auftrag und wird zurückgewiesen

#### Scenario: Admin und MCP

- **WHEN** der Change abgeschlossen ist
- **THEN** sind Payload-Admin und MCP-App unverändert und benötigen einen eigenen, späteren Auftrag

### Requirement: Prüfbare Grenze

Der Change MUSS (SHALL) eine automatisierte Grenzprüfung erhalten, die den Tailwind-Einstieg ausserhalb des `(docs)`-Layouts und Importe von `src/components/ui` aus Inhaltsrenderern erkennt. Die bestehende Systemunabhängigkeitsprüfung MUSS (SHALL) UI-Importe und Tailwind-Klassen erlauben, aber Systemkennungen weiterhin verbieten.

#### Scenario: Tailwind im Admin-Layout

- **WHEN** das `(payload)`-Layout `product-ui.css` oder Tailwind importiert
- **THEN** schlägt die Grenzprüfung fehl

#### Scenario: UI-Import in einem Inhaltsrenderer

- **WHEN** ein Renderer unter den ausgeschlossenen Pfaden `src/components/ui` importiert
- **THEN** schlägt die Grenzprüfung fehl

#### Scenario: Erlaubter UI-Import

- **WHEN** eine Produkt-UI-Komponente `@base-ui/react`, `src/components/ui/**` oder Tailwind-Klassen verwendet
- **THEN** blockiert die Systemunabhängigkeitsprüfung nicht
