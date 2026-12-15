# Geprüfter Ausgangspunkt

Stand 15. Dezember 2026, vor Umsetzung. Basis der Bestandsanalyse sind die veröffentlichte shadcn-Referenz, der [Snapshot](../../../scripts/content/handbook-snapshot.json) und die Quellpfade im Repository. Die damalige schreibgeschützte Prüfung ergab für shadcn übereinstimmende Seitenkennungen, Titel, Eltern, Typen, Kurzbeschreibungen, Textkörper und Paketbezüge. Kein Nachweis vollständiger Feld- oder Darstellungsgleichheit.

| Typ | Datensätze | Inhaltsseiten | Paketverwendungen |
|---|---:|---:|---:|
| Übersicht | 4 | 4 | 2 |
| Grundlage | 9 | 9 | 26 |
| Layout | 26 | 23 | 19 |
| Pattern | 5 | 5 | 8 |
| Komponente | 69 | 69 | 144 |
| Leitfaden | 6 | 6 | 9 |
| Gesamt | 119 | 116 | 208 |

- Drei Layout-Einträge sind Weiterleitungen. [Weitere Aliase](../../../src/docs/layout-legacy.json) und Abschnittslinks sind zusätzlich aufzulösen.
- Der [Komponentenrenderer](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/src/docs/component-page-view.tsx) kombiniert Template-Felder mit ausgewählten Zusatzblöcken. Alle 69 Komponenten besitzen auch ältere Verwendungstexte. 848 von 958 Textblöcken und 39 von 208 Paketverwendungen haben keinen Abschnittsschlüssel. Einfaches Aneinanderhängen verfälscht das Handbuch.
- Der [Seitenrenderer](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/src/docs/section-page-view.tsx) nutzt explizite Bindungen und implizite Darstellungen. Zu berücksichtigen sind insbesondere Kataloge, Karten, Farbproben, Workflows, Layout- und Diagrammleitfäden.
- Zehn Paketversionen haben lokale statische Einstiegspunkte. Daneben liegen drei bislang lokal eingebettete [HTML-Proben](../../../examples/shadcn-shape-layers/site) vor. Die [React-Szenarien](../../../examples/shadcn-examples/handbook/main.jsx) werden nach Eintrag und Variante ausgewählt. Identische Funktion der aktuellen Quellen und aller älteren Artefakte ist nicht belegt.
- Der [Systemexport](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/deployment/system-export.md) enthält standardmässig auch Entwürfe. Selbst bei veröffentlichten Seiten wählt der [Exporter](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/scripts/lib/export-system.ts) redaktionelle Felder aus. Nur erlaubte öffentliche Inhalte übernehmen.
- Die [Arve-Suche](../../../src/docs/documentation-search.ts) kennt Synonyme und Fundstellen. Gleichwertige Suche über alle referenzierten Storybooks ist eine offene Prüffrage. Der Pilot verwendet die Standardsuche.

Ein bestehendes Storybook des Projekts wurde bei der Analyse nicht gefunden. Es gibt noch keinen Laufzeitnachweis für Composition, veröffentlichte Unterpfade oder Bedienbarkeit im Host.
