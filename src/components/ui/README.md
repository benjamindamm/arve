# Arve-Produkt-UI

Diese Schicht enthält Arves eigene Bedienoberfläche. Sie ist keine Dokumentation
eines Design-Systems und darf nicht von einem dokumentierten System abhängen.

## Herkunft

Die Bausteine werden als Quellcode aus der **Base-UI-Variante der shadcn-Registry**
übernommen und auf Arve angepasst. Es gibt keine Laufzeitabhängigkeit von einem
`shadcn`-Paket und keine Radix-Abhängigkeit. Die Primitve ist `@base-ui/react`.

## Konventionen

- `cn()` aus `lib/utils.ts` für Klassen; Varianten mit `class-variance-authority`.
- `data-slot="..."` an jedem Bestandteil.
- Farben, Flächen, Ränder und Fokus kommen aus den semantischen Tokens in
  `src/app/(docs)/product-ui.css` und `docs.css`; keine shadcn-Standardpalette.
- Produkt-Radiusskala: 4/5/6 px (`rounded-sm`, `rounded-md`, `rounded-lg`).
- Eigenständige Aktionen und Formularelemente: mindestens 44 px hoch.
- Kein Preflight. Jeder Baustein bringt seine nötige Basis-Normalisierung selbst mit.
- Beim Migrieren einer Fläche werden ihre alten CSS-Regeln im selben Schritt entfernt;
  Tailwind-Utilities und Altregeln werden nicht dauerhaft parallel gepflegt.

## Quellenerkennung

`product-ui.css` nutzt `source(none)` und listet die erlaubten Dateien explizit.
Wird eine weitere Produkt-UI-Fläche migriert, ihre Datei dort ergänzen. Dateien
aus `src/docs/page-reworks/`, `comparisons/`, `component-*`, `color-*`,
`foundation-*`, `layout-*`, `data-*`, `invoices/` und `src/demos/` dürfen dort
nicht eingetragen werden.

Variantennamen, die gleichzeitig Tailwind-Utilities sind (z. B. `outline`),
liegen in `variant-keys.ts` und werden über `@source not` vom Scan ausgeschlossen.
Sonst erzeugt Tailwind eine globale Utility wie `.outline`, die bestehende
Inhaltsklassen verändern kann. Die eigentlichen Klassen bleiben in den
Komponenten und werden dort gescannt.
