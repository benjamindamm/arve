---
title: Autoren-Skills
icon: conversation
summary: Vergleiche Quellen, plane mehrere Seiten mit dem Builder oder öffne die Anleitung für eine einzelne Seite.
pageScope: global
pageType: overview
order: 3
keywords: Autoren-Skills Anleitungen Auftrag Agenten Rückfragen Prompt Farben Varianten Markdown YAML
---

## Mit Autoren-Skills Seiten erstellen

Gebt dem [Builder-Skill](skills/arve-design-system-builder.md) eure [Bestandsaufnahme](einstieg.md#vorhandene-quellen-einordnen) und den Arbeitsordner. Er ordnet die Belege den passenden Fachthemen zu.

```arve-demo
builder
```

> Nutze arve-design-system-builder für [System und Plattform] in [Arbeitsordner]. Erstelle aus [Bestandsaufnahme] einen Seitenplan. Beginne mit den Grundlagen. Ergänze vorhandene Seiten und lege fehlende als Entwurf an. Zeige mir bei Widersprüchen die Alternativen. Prüfe die Entwürfe und gib mir für jede Seite die Fundstellen und offenen Fragen.

## Einen Agenten beauftragen

Für eine einzelne Regel reicht der Fachskill. Gebt dem Agenten nur die benötigten Quellen und den Stand, den ihr prüfen wollt.

> Nutze [Skill] für [Seite und System]. Vergleiche [Quelle und Version] mit [Story]. Was ist beschlossen, was ist umgesetzt und was bleibt offen? Zeige mir den Entwurf mit Fundstellen.

Prüft die genannte Fassung selbst. Regeln aus einem anderen Designsystem sind Vorschläge, solange euer Team sie nicht übernommen hat.

## Entscheidungen mit Agenten klären

Ein Team verwendet Rot als Markenfarbe. Vergleicht die beiden Vorschläge. Wie unterscheidet ihr im Formular eine Aktion von einem Fehler?

```arve-demo
colors
```

Kopiert den Ergebnistext ins Gespräch. Nennt bei einer Korrektur die Entscheidung, die sie ersetzt.

## Handbuchseiten schreiben

- **Markdown** enthält Regeln und Quellen. Behaltet Seitenkennung, Seitentyp, Skill-Zuordnung und Abschnittsmarkierungen bei.
- **YAML** ergänzt Beispieldaten und Story-Verweise. Die Datei `navigation.yaml` beschreibt die Navigation.
- **Bilder** liegen im Ordner `assets/`. Verwendet nur freigegebene Dateien.

Übernehmt die Vorlagen für Systemstart und Kapitel. Prüft Links, Bilder, Suche und Rückweg auf breiten und schmalen Bildschirmen. [Entwurf in Studio prüfen](freigabe.md)
