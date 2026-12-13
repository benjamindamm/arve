# Autoren-Skills

Die [Autoren-Skills](./) helfen, ein eigenes Design-System inhaltlich auszuarbeiten. Sie beschreiben, welche Fragen ein Kapitel beantworten soll und welche Entscheidungen, Beispiele und Nachweise dafür gebraucht werden. Die shadcn-Referenz zeigt eine mögliche Ausarbeitung; ihre Texte und Regeln werden nicht ungeprüft auf ein neues System übertragen.

**Für alle Autoren-Skills gilt**

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist.

| Thema | Einstieg für den Agenten |
| --- | --- |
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

Die Autoren-Skills liegen im Repository und können direkt gelesen werden. Über MCP sind sie mit `list_authoring_skills` auffindbar und mit `get_authoring_skill` schrittweise lesbar. MCP stellt die veröffentlichten Handbuchinhalte sowie separat die mit den UI-Contracts importierten Bibliotheks-Skills bereit.

## Seitentypen und Autoren-Skills

Welcher Seitentyp welchen Skill verwendet und welche Abschnitte verbindlich sind, steht in [Seitentypen und Autoren-Skills](../../docs/handbook/authoring/page-types-and-skills.md). Die Zuordnung gilt für alle Design-Systeme gleich. Ohne Seitentyp und Skill entstehen keine neuen Referenzseiten; fehlende Konzepte bleiben leer, statt mit eigenen Annahmen gefüllt zu werden.

## Strukturprofile und Bausteine

Strukturprofile sind versionierte, deklarative Empfehlungen: Kapitel-Schlüssel, Seitentypen, Autorenfragen und optionale Modul-Empfehlungen. Sie enthalten keine inhaltlichen Antworten. Im Admin zeigt die Systemansicht unter „Strukturprofil“ die Vorschau (bestehende, neue und konfliktäre Kapitel sowie deaktivierte Module) und die verfügbaren Bausteine. Erst die bestätigte Anwendung legt fehlende Kapitel als leere Entwürfe mit den Fragen an; bestehende Titel, URLs, Freigaben und Fachtexte bleiben unverändert. Die Ausarbeitung bleibt Autorenarbeit.

## Skill-Pakete

Zusätzlich zu diesem Verzeichnis können administrativ kontrollierte Pakete unter `skill-packages/` oder via `ARVE_SKILL_PACKAGES` eingebunden werden. Format, Grenzen und Sicherheitsregeln stehen in [docs/contracts/skill-packages.md](../../docs/contracts/skill-packages.md).
