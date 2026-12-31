# Autoren-Skills

Die [Autoren-Skills](./) helfen, ein eigenes Design-System inhaltlich auszuarbeiten. Sie beschreiben, welche Fragen ein Kapitel beantworten soll und welche Entscheidungen, Beispiele und Nachweise dafür gebraucht werden. Die shadcn-Referenz zeigt eine mögliche Ausarbeitung; ihre Texte und Regeln werden nicht ungeprüft auf ein neues System übertragen.

**Für alle Autoren-Skills gilt**

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist.

| Thema | Einstieg für den Agenten |
| --- | --- |
| Bestandsaufnahme vor der Seitenplanung | [arve-design-system-discovery](./arve-design-system-discovery/SKILL.md) |
| Vom Inventar zu Seitenentwürfen | [arve-design-system-builder](./arve-design-system-builder/SKILL.md) |
| Farben und Farbrollen | [arve-color-handbook](./arve-color-handbook/SKILL.md) |
| Typografie | [arve-typography-handbook](./arve-typography-handbook/SKILL.md) |
| Abstände und Grössen | [arve-spacing-handbook](./arve-spacing-handbook/SKILL.md) |
| Form und Ebenen | [arve-shape-layers-handbook](./arve-shape-layers-handbook/SKILL.md) |
| Icons | [arve-icons-handbook](./arve-icons-handbook/SKILL.md) |
| Animation und ihre Bedeutung | [arve-animation-handbook](./arve-animation-handbook/SKILL.md) |
| Interaktion: Links, Buttons, Tastatur, Fokus, Escape und Textcursor | [arve-interaction-handbook](./arve-interaction-handbook/SKILL.md) |
| Seitentypen und Nutzeraufgaben | [arve-page-types-handbook](./arve-page-types-handbook/SKILL.md) |
| Seitenlayouts und Seitenrahmen | [arve-page-layouts-handbook](./arve-page-layouts-handbook/SKILL.md) |
| Inhaltsanordnung innerhalb von Abschnitten und Cards | [arve-content-layouts-handbook](./arve-content-layouts-handbook/SKILL.md) |
| Datenvisualisierung, semantische Chart-Archetypen und Paletten | [arve-data-visualization-handbook](./arve-data-visualization-handbook/SKILL.md) |
| UX-Patterns, etwa Formulare und Validierung | [arve-pattern-handbook](./arve-pattern-handbook/SKILL.md) |
| Laden und Fortschritt: Bereich, Platzstabilität und Bedienbarkeit | [arve-loading-handbook](./arve-loading-handbook/SKILL.md) |

Für die Arbeit mit vorhandenen Komponenten-Contracts gibt es ergänzend [arve-ui-contracts](./arve-ui-contracts/SKILL.md).

- [Komponenten](arve-component-handbook/SKILL.md): Einsatz, Varianten, Zustände und Bedienung mit eigenen CMS-Proben.

So arbeitet ein Agent damit:

1. Zielsystem und Thema bestimmen, dann die verlinkte `SKILL.md` lesen. Beim Anlegen einer Seite Seitentyp und Darstellung prüfen. [Grundlagenübersicht und Themenseiten](../../docs/contracts/canonical-page-structure.md#grundlagenübersicht-und-themenseiten)
2. Vorhandene Quellen auswerten und fehlende Entscheidungen mit dem Nutzer klären. Belegte Regeln, eigene Vorschläge und offene Fragen auseinanderhalten.
3. Das Kapitel für das Zielsystem ausarbeiten oder prüfen. Beispiele sollen Entscheidungen erklären; fehlende Inhalte nicht mit allgemeinen Texten auffüllen.

Beispielauftrag:

> Lies `.agents/skills/arve-data-visualization-handbook/SKILL.md`. Erarbeite für unser Design-System die Chart-Farbregeln aus unserer Grundpalette. Kläre zuerst die semantischen Archetypen und Konflikte mit bestehenden Farbrollen. Frage nach fehlenden Entscheidungen, bevor du sie als Vorgaben formulierst.

Die aktuellen Autoren-Skills liegen im Repository. Der [statische MCP-Stand](../../docs/deployment/github-pages.md) enthält die zum Zeitpunkt seiner Veröffentlichung freigegebenen Fassungen. Mit `list_authoring_skills` und `get_authoring_skill` lassen sie sich schrittweise lesen.

## Seitentypen und Autoren-Skills

Welcher Seitentyp welchen Skill verwendet und welche Abschnitte verbindlich sind, steht in [Seitentypen und Autoren-Skills](../../docs/handbook/authoring/page-types-and-skills.md). Die Zuordnung gilt für alle Design-Systeme gleich. Ohne Seitentyp und Skill entstehen keine neuen Referenzseiten; fehlende Konzepte bleiben leer, statt mit eigenen Annahmen gefüllt zu werden.

## Seitenstruktur

Bei einem neuen System oder einer Migration zuerst die [Übersichtsvorlagen](../../docs/contracts/overview-templates.md) prüfen. Systemstart, Kapitel und Layout-Unterkapitel verwenden rollenabhängige Vorlagen. Fachliche Skills unterstützen die Inhalte. Bei der Übernahme auch die sichtbaren Aufgaben, Icons, Skizzen, Suche und Rückwege mit der bisherigen Fassung vergleichen.

Der [Quellvertrag](../../storybook/studio/format.md) beschreibt die Bindung von Skills im YAML-Kopf, die Kapitelstruktur und die Prüfung einer Arbeitskopie.

## Skill-Pakete

Zusätzlich zu diesem Verzeichnis können administrativ kontrollierte Pakete unter `skill-packages/` oder via `ARVE_SKILL_PACKAGES` eingebunden werden. Format, Grenzen und Sicherheitsregeln stehen in [docs/contracts/skill-packages.md](../../docs/contracts/skill-packages.md).
