# Originalkomponenten in der shadcn-Referenz

Der [Storybook-Build](../../../storybook/README.md) erzeugt die lokalen Bindungen aus versionierten Quellen. Das [Manifest](../../../extension-packages/dev.arve.shadcn-examples/2.0.0/manifest.json) liefert die Kennungen für die Grundfassung.

## Herkunft der Live-Proben

[prepare.mjs](prepare.mjs) liest die Revision `30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90` aus dem versionierten shadcn-Export. Der Schritt bereitet den Build-Kontext unter `.bound/` vor. Die Einträge importieren die Registry-Module aus `apps/v4/registry/bases/base/ui`. Klassen, Inter und Tokens stammen aus derselben Revision. Der Container stellt die Hilfsfunktion `cn`, Lucide-Symbole und die installierten Laufzeitbibliotheken bereit. Die Beispiele definieren die Inhalte, die fachlichen Zustände und die Anordnung.

| Seiten | Umsetzung |
| --- | --- |
| Calendar, Date Picker | Calendar mit React DayPicker, beim Date Picker in einem Popover. Die exportierte Funktion CalendarDayButton erzeugt eine Referenz und ruft focus auf. Der Build verbindet sie mit dem Button. Der Export bleibt unverändert. |
| Chart und sieben Diagrammseiten | ChartContainer und ChartTooltip mit Recharts. Die Diagramme verwenden die Daten des jeweiligen Handbuchbeispiels. Die begleitenden Werte stehen in einer Table. |
| Data Table | Das Rezept der gebundenen Dokumentation kombiniert Table mit TanStack Table 9.3.1. Das npm-Alias tanstack-v9 hält die ältere Abhängigkeit der ersten Containerfassung getrennt. |
| Message Scroller und Questionnaire | Registry-Komponenten mit den offiziellen Primitiven aus @shadcn/react. |
| Toggle Group | ToggleGroup für die kombinierbaren Formate, Toggle für die unabhängige Aktion. |

Die übrigen Live-Proben verwenden das jeweils gleichnamige Registry-Modul. Die [Zuordnung](review.md) führt die 68 Beispiele einzeln auf. Die zusätzlichen, als statisch beschrifteten Vergleichsgruppen stammen aus den archivierten Referenzansichten. Der Build übernimmt nur den Bereich ab der ersten Vergleichsgruppe. Er lädt weder das frühere Anwendungsskript noch dessen Live-Probe.

## Lokal prüfen

Im Projektstamm ausführen.

```sh
cd storybook
npm ci
npm run build
npm run test:build
```

Die aktuellen Browserprüfungen sind in [Storybook](../../../storybook/README.md#tests) dokumentiert. Frühere Prüfungen gegen den lokalen CMS- und Beispielhost gelten für den [Archivstand](../../../docs/payload-einstieg.md).
