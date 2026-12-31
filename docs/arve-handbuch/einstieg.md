---
title: Einstieg
icon: search
summary: Wie wird aus dem Wissen eures Teams ein Designsystem, auf das sich Menschen und KI verlassen können?
pageScope: global
pageType: overview
order: 1
keywords: Designsystem aufbauen Quelleninventar Bestandsaufnahme Konsolidierung Interview Tastenkürzel Navigation Suche Story Controls Code kopieren Quellenvergleich Figma Sketch Photoshop PDF PNG Confluence Material shadcn Storybook Autoren-Skills MCP Agenten Teamwissen KI
---

## Was habt ihr schon?

- **Teamwissen** Welche Entscheidungen erklärt ihr neuen Kolleginnen und Kollegen immer wieder?
- **Entwürfe und Regeln** Was steht in Figma, Confluence oder im Markenhandbuch?
- **Umsetzung** Was nutzt euer Produkt tatsächlich? Wo weicht es vom Entwurf ab?

## Wie führt ihr das Wissen zusammen?

Wählt ein Produkt und eine Plattform. Notiert pro Thema **Fundstelle, Stand und Ansprechperson**. Klärt Widersprüche mit dem Team.

```arve-flow
Bestand sichten | Ordnet die Quellen nach Themen.
Lücken erkennen | Wo fehlen Belege oder Entscheidungen?
Seiten entwerfen | Autoren-Skills helfen, Regeln und Beispiele zu strukturieren.
Im Team prüfen | Vergleicht die Regeln mit den Stories und gebt die Seiten frei.
Regeln anwenden | Menschen und Agenten nutzen die freigegebene Fassung.
```

## Wo steht euer Team?

- [Unser Wissen ist verstreut](einstieg.md#vorhandene-quellen-einordnen) – Vergleicht Figma, Confluence und Code mit einem Agenten.
- [Wir haben noch kein Designsystem](einstieg.md#ein-system-in-studio-anlegen) – Legt in Studio ein Handbuch mit leeren Kapiteln an.
- [Wir wollen eine Regel dokumentieren](autoren-skills.md) – Wählt den Autoren-Skill für euer Thema.
- [Wir nutzen bereits Storybook](wissen/index.md#ein-handbuch-einbinden) – Bindet eure Bibliothek mit den vorhandenen Stories ein.

## Vorhandene Quellen einordnen

```arve-demo
discovery
```

Ein Fund im Code zeigt, was umgesetzt wurde. Wer die Regel beschlossen hat und wo sie gilt, klärt ihr im Team. [Discovery-Skill öffnen](skills/arve-design-system-discovery.md)

> Nutze arve-design-system-discovery für [Produkt und Plattform]. Lies [Figma-Link oder Export], [Confluence-Seiten oder PDF] und [Repository, Ordner und Version]. Zeige zuerst, was du lesen konntest. Vergleiche die Quellen je Thema und belege jede Aussage. Welche Entscheidungen fehlen? Welche Handbuchseiten sollten wir zuerst angehen und welche Autoren-Skills passen dazu? Ändere noch keine Dateien.

## Ein System in Studio anlegen

Wer in Studio alle Systeme verwaltet, kann über **Weitere Optionen → Design-Systeme → System anlegen** ein Handbuch anlegen. Fehlt euch der Menüpunkt, bittet die Projektverwaltung darum. Prüft Name und Kennung. Die Kennung bleibt Teil eurer Links.

- **Leere Kapitel** für eure eigenen Inhalte.
- **Mit Beispielseiten** zum Ausprobieren der Vorlagen.

Beginnt mit einer häufigen Frage. Ordnet sie den Grundlagen, Layouts, UX-Patterns, Leitfäden oder Komponenten zu. [Den ersten Seitenplan erstellen](autoren-skills.md#mit-autoren-skills-seiten-erstellen)

## Eine Story öffnen

1. Wählt euer Designsystem. Öffnet die Suche mit **Strg K** oder **⌘ K**. Filtert bei Bedarf nach System und Kapitel.
2. Öffnet eine Komponente und probiert eine Variante aus. Unter **Controls** könnt ihr freigegebene Eigenschaften ändern. Prüft auch die Tastaturbedienung.
3. Öffnet über **Weitere Optionen** das ursprüngliche Storybook. Teilt den Direktlink zusammen mit den getesteten Eingaben.

## Ein Beispiel übernehmen

In der mitgelieferten Referenz öffnet **Code anzeigen** den Quelltext. Über **Kopieren** erhaltet ihr die React-Datei. **Projekt (ZIP)** enthält auch Komponenten und Stile. Prüft die Importpfade vor dem Einbau.

Entpackt das Projekt und startet es im Ordner mit der `package.json` über `npm install` und `npm run dev`. Das Beispiel liegt in `src/Example.jsx`. Andere Storybooks bestimmen selbst, welchen Code sie bereitstellen.
