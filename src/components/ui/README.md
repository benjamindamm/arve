# Arve-Produkt-UI

Diese Schicht enthält Arves eigene Bedienoberfläche. Sie ist keine Dokumentation
eines Design-Systems und darf nicht von einem dokumentierten System abhängen.

## Herkunft

Die Bausteine werden als Quellcode aus der **Base-UI-Variante der shadcn-Registry**
übernommen und auf Arve angepasst. Es gibt keine Laufzeitabhängigkeit von einem
`shadcn`-Paket und keine Radix-Abhängigkeit. Die Primitve ist `@base-ui/react`.

## Bausteine

| Baustein | Varianten | Grössen |
| --- | --- | --- |
| `Button` | `default`, `secondary`, `outline`, `ghost`, `destructive`, `link` | `sm` 44 px, `default` 44 px, `lg` 48 px, `icon` 36 px |
| `Input` | Standard, `aria-invalid` | 44 px |
| `Field` | `vertical`, `horizontal`, `responsive`; Label, Beschreibung, Fehler | – |
| `Badge` | `default`, `secondary`, `outline`, `destructive`, `status` | – |
| `Dialog` | Trigger, Inhalt, Kopf, Fuss, Schliessen | – |
| `Tabs` | `default`, `line` | – |
| `Toggle` / `ToggleGroup` | `default`, `outline` | `sm` 36 px, `default` 44 px, `lg` 48 px |
| `ScrollArea` | vertikale Schiene | – |

Produktspezifische Kompositionen (z. B. „Wert kopieren“) bleiben in `src/docs/`
und verwenden diese Bausteine.

## Konventionen

- `cn()` aus `lib/utils.ts` für Klassen; Varianten mit `class-variance-authority`.
- `data-slot="..."` an jedem Bestandteil.
- Farben, Flächen, Ränder und Fokus kommen aus den semantischen Tokens in
  `src/app/(docs)/product-ui.css` und `docs.css`; keine shadcn-Standardpalette.
- Produkt-Radiusskala: 4/5/6 px (`rounded-sm`, `rounded-md`, `rounded-lg`).
- Eigenständige Aktionen und Formularelemente: mindestens 44 px hoch.
- Fokus: `3px solid var(--ring)` mit `3px` Offset (dichte Menüs mit negativem Offset).
- Kein Preflight. Jeder Baustein bringt seine nötige Basis-Normalisierung selbst mit.
- Beim Migrieren einer Fläche werden ihre alten CSS-Regeln im selben Schritt entfernt;
  Tailwind-Utilities und Altregeln werden nicht dauerhaft parallel gepflegt.

## Token-Mapping

`@theme inline` in `product-ui.css` verbindet Tailwind mit den bestehenden Tokens:

| Tailwind | Arve |
| --- | --- |
| `bg-background`, `text-foreground` | `--background`, `--foreground` |
| `bg-muted`, `text-muted-foreground` | `--muted`, `--muted-foreground` |
| `border-border`, `border-input` | `--border` |
| `bg-primary`, `text-primary-foreground` | `--primary`, `--primary-foreground` |
| `outline-ring`, `ring-ring` | `--ring` |
| `rounded-sm/md/lg` | 4/5/6 px |

Grün und Papier bleiben bewusst auf `.platform-home` gescoped. Die Produkt-UI
verdrahtet sie nicht global.

## Quellenerkennung und Grenze

`product-ui.css` nutzt `source(none)` und listet die erlaubten Dateien explizit.
Wird eine weitere Produkt-UI-Fläche migriert, ihre Datei dort ergänzen. Dateien
aus `src/docs/page-reworks/`, `comparisons/`, den Inhaltsrenderern
(`component-*` ausser `component-catalogue.tsx`), `color-*`, `foundation-*`,
`layout-*`, `data-*`, `invoices/` und `src/demos/` dürfen dort nicht eingetragen
werden und dürfen `src/components/ui` nicht importieren.

`npm run check:product-ui-boundary` erzwingt diese Grenze. Der Check bricht ab,
wenn ein Inhaltsrenderer die UI-Schicht importiert, der Admin `product-ui.css`
lädt oder `@source` eine nicht erlaubte Datei scannt.

Variantennamen, die gleichzeitig Tailwind-Utilities sind (z. B. `outline`),
liegen in `variant-keys.ts` und werden über `@source not` vom Scan ausgeschlossen.
Sonst erzeugt Tailwind eine globale Utility wie `.outline`, die bestehende
Inhaltsklassen verändern kann. Die eigentlichen Klassen bleiben in den
Komponenten und werden dort gescannt.

## Statischer Export und Print

Tailwind wird zur Buildzeit kompiliert; es gibt keine Laufzeit-Injektion und
keinen neuen Client-Provider. `product-ui.css` wird nur vom `(docs)`-Layout
geladen, nie vom Payload-Admin. Print-Regeln bleiben in `handbook.css`; die
migrierten Flächen dürfen sie nicht überlagern.
