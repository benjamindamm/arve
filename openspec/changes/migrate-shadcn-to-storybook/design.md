## Context

[Bestand und Risiken](analysis.md) · [Umsetzung](tasks.md) · [Prüfergebnisse](verification.md)

## Goals / Non-Goals

Ziel ist eine statische, gemeinsam navigierbare Sammlung unabhängiger Handbücher. Ausschliesslich shadcn liefert produktive Inhalte. Die laufende Redaktion, weitere Kundenbestände, eigenes Frontend, eigene Manager-Addons, MCP und ein Git-Schreibdienst bleiben ausserhalb.

## Decisions

### 1. Composition ab dem ersten Build

Geplante Struktur im Monorepo, keine Vorgabe für spätere externe Repositories.

```text
storybook/
  host/                  Standard-Storybook mit Einstieg und refs
  systems/shadcn/        eigenes Storybook mit Docs, Stories, Assets und Konfiguration
  tests/fixture/         zweite Referenz nur für Integrationstests
```

Der Host enthält höchstens eine eigene MDX-Einstiegsseite und kennt je System eine dauerhafte Referenzkennung, einen Anzeigenamen und die URL des Storybook-Stammverzeichnisses. Eine optionale Docs-ID verlinkt den Einstieg direkt aus der MDX-Startseite. Er importiert weder Komponenten noch Styles oder MDX-Dateien der Systeme. Eigene Build- und Vorschaukonfiguration pro System. Für die ersten beiden Builds React/Vite mit festgehaltenen kompatiblen Versionen verwenden. Eine spätere Bibliothek darf ihr eigenes Framework und ihren eigenen Releasezyklus haben.

Die [native Composition](https://storybook.js.org/docs/sharing/storybook-composition) bindet erreichbare Storybooks per URL ein. Der Host-Build enthält keine Kopie der referenzierten Ausgaben. Für lokale Entwicklung Host und shadcn auf getrennten Ports starten. Für die statische Prüfung beide Ausgaben unter getrennten Pfaden bereitstellen, zum Beispiel unter `/handbuch/` und `/bibliotheken/shadcn/`. Für getrennte Origins zusätzlich die tatsächlichen Index- und Frame-Zugriffe prüfen. Keine pauschale Öffnung der Zugriffsregeln.

Lokale und veröffentlichungsfähige Referenzlisten trennen. Testsysteme, Entwurfsziele und lokale Adressen dürfen nicht in der Veröffentlichung landen. Nur bewusst freigegebene statische Ziele eintragen. Ein Verweis ist keine Zugangskontrolle. Bei unveränderter URL kann sich der Inhalt unabhängig vom Host ändern. Für reproduzierbare Abnahmen versionierte Ziele und den jeweils getesteten Build festhalten.

### 2. Standardoberfläche zuerst

[Storybook Docs](https://storybook.js.org/docs/writing-docs/mdx), Sidebar, Toolbar, Suche und Controls unverändert einsetzen. Inhaltsspezifische React-Proben und Übersichten gehören in die Docs-Seiten des jeweiligen Systems. Keine neue Navigationsschicht und keine Kopie der Arve-Portaloberfläche. Suchbegriffe erhalten, aber keine automatische Volltext- oder Synonymsuche aus Metadaten voraussetzen.

Ein System besitzt seine lokalen Titel und IDs. Eine externe Verknüpfung verwendet zusätzlich die Referenzkennung. Ziele aus dem tatsächlich erzeugten Storybook-Index prüfen. Identische lokale IDs zweier Systeme sind zulässig. Den Host-Link und den eigenständigen Link getrennt prüfen. Keine fest verdrahteten Manager-URLs in Fachtexten.

### 3. Portable Inhalte

Eine Markdown-Datei je Fachseite mit stabilen Kennungen, fachlichen Metadaten und strukturierten Referenzen. Knappes MDX verbindet Markdown und [Stories](https://storybook.js.org/docs/api/doc-blocks/doc-block-story) über Standard-Docs. Inhalte nur einmal pflegen. Automatisch erzeugte Bindungen müssen reproduzierbar sein. Keine Pflicht zu einem eigenen Editor oder Storybook-Plugin.

Die Übernahme folgt dem [kanonischen Aufbau](../../../docs/contracts/canonical-page-structure.md). Abschnittsfolge, Skill-Vererbung, Quellen, Suchbegriffe und Versionen bleiben aus den Dateien ermittelbar. Systemdaten und fachliche Sonderfälle ausserhalb des Arve-Laufzeitcodes halten. Die Migrationslogik liegt getrennt vom normalen Build. Ein späterer Agent kann Markdown direkt ändern, ohne erneut zu exportieren.

### 4. Zwei getrennte Arten der Einbettung

Composition verbindet komplette Storybooks. Ein bestehendes Beispielpaket ist kein eigenes Storybook. Es läuft vorerst innerhalb der shadcn-Docs mit den bisherigen Parametern, isoliertem Frame und Fehleralternative. [Statische Assets](https://storybook.js.org/docs/configure/integration/images-and-assets) gehören in die Ausgabe des Systems. Ressourcen relativ zu diesem Build laden. Originalquellen, Revisionen und Lizenzen dokumentieren.

In der Button-Dokumentation gehören die Szenarien task, states und compare zu Beispiel, Aufbau und Varianten. Zunächst task als native CSF-Story zeigen und die übrigen Beispiele zum Vergleich erhalten. Erst nach Abnahme weitere Szenarien ersetzen. Keine unbewusste Aktualisierung älterer Versionen.

## Risks / Trade-offs

- Mehrere statische Ausgaben müssen gleichzeitig erreichbar sein. Indexzugriff, eingebettete Docs, Direktlinks und Browsernavigation im Host früh prüfen. Bei Ausfall eines entfernten Systems muss die eigenständige URL eines anderen Systems nutzbar bleiben.
- Die Standardsuche kann fachliche Fragen schlechter beantworten. „Button“, „Form und Ebenen“, „Schaltfläche“ und „Wie bestätige ich das Löschen?“ im Host und im System prüfen. Treffer und Lücken dokumentieren. Eine eigene Suche wäre eine spätere Entscheidung.
- Die Kombination aus Docs, Vorschau und bestehenden Frames kann Fokus und Höhe beeinflussen. Browserprüfung mit Tabelle, Dialog und schmaler Ansicht vor der vollständigen Umstellung. Keine Anpassung am Manager als stillschweigende Ausweichlösung.

## Migration Plan

1. Zwei Builds und native Composition mit einer shadcn-Docs-Seite und einer Story nachweisen. Testreferenz mit gleichnamigem Button hinzufügen und wieder entfernen.
2. Acht Pilotseiten unter ihren bestehenden Kennungen übernehmen. Grundlage sind `shadcn-grundlagen`, `shadcn-farben`, `shadcn-form-und-ebenen`, `shadcn-button`, `shadcn-dialog`, `shadcn-form-layout`, `shadcn-formulare-validierung` und `shadcn-datenvisualisierung-chart-typen`.
3. Pilot gegen die bisherige Ausgabe vergleichen. Wenn Docs oder Stories über den Host nicht zuverlässig erreichbar sind, Ursache und Alternativen vor dem Massenimport klären. Keine Umstellung auf einen gemeinsamen Komponenten-Build.
4. Alle Inhalte übernehmen, Herkunft und Ausnahmen nachweisen, sämtliche Routen prüfen. Die bestehende Veröffentlichung bleibt parallel unverändert. Ein Rückzug des Piloten entfernt nur dessen getrennte Ausgaben. Ein produktiver Wechsel benötigt einen eigenen Auftrag.

## Open Questions

Welche Suchlücken sind fachlich akzeptabel? Welche dauerhaften Hosting-Adressen und Weiterleitungen stehen bei einem späteren öffentlichen Wechsel zur Verfügung? Die lokale Abnahme verwendet kontrollierte Testadressen.
