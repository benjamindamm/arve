# Kanonischer Seitenaufbau

Verbindlich für jedes dokumentierte Design-System. Die Struktur ist gleich; Inhalte sind freiwillig und dürfen leer bleiben.

## Seitentypen und Abschnitte

Die Registry in `src/docs/page-structure.ts` definiert sechs Seitentypen mit fester Abschnittsfolge: `overview`, `foundation`, `guide`, `layout`, `pattern`, `component`. Jeder Abschnitt hat einen stabilen Schlüssel, eine Beschriftung und eine optionale Kurzhilfe. `notes`/„Weitere Hinweise“ ist der einzige universelle Zusatzabschnitt.

- Pflicht sind nur Identität und Struktur: Titel, URL-Kennung, Design-System und Seitentyp.
- Inhaltliche Abschnitte sind optional; leere Felder werden nicht gerendert und blockieren keine Veröffentlichung.
- Unbekannte Seitentypen, fremde Abschnittsbereiche und Blöcke mit unbekanntem `sectionKey` werden vor der Veröffentlichung abgelehnt.
- Freie Blöcke sind für Beispiele, Proben und Darstellungen gedacht; `sectionKey` ordnet sie einem kanonischen Abschnitt zu. Ungebundene Blöcke bleiben als Altbestand in bisheriger Reihenfolge.

## Eingebettete Beispiele

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist. Das gilt für URL-Einbettungen und Beispielpakete aller Systeme. Prüfe beim ersten Laden auch auf schmalen Bildschirmen, ob alle Varianten ohne Umschalten lesbar sind.

## Hierarchie und URLs

Jedes System hat genau eine Startseite mit `role: home`. Darunter liegen fünf Kapitel mit `role: chapter` und den Rollen `foundation`, `layout`, `pattern`, `guide` und `component`. Das Layoutkapitel darf Unterkapitel enthalten. `parent` verweist auf die ID der übergeordneten Seite. Ein Kapitel kann leer bleiben.

Bei Verschiebungen bleibt die ID stabil. Die bisherige Adresse wird in `navigation.yaml` unter `aliases` der neuen Adresse zugeordnet. Der [Quellvertrag](../../storybook/studio/format.md) enthält ein vollständiges Beispiel. Die Reihenfolge der Abschnitte ist in der [Strukturdefinition](../../src/docs/page-structure.ts) festgelegt.

## Autoren-Skills

Die [Bindung](../../src/docs/authoring-skill-binding.ts) lässt sich auf der Seite setzen, erben oder bewusst lösen. Bei Vererbung zählt zunächst das Kapitel und dann die Vorgabe des Seitentyps. Die [Matrix](../handbook/authoring/page-types-and-skills.md) ordnet Aufgaben und Skills zu.

## Globale Leitfäden

Die [allgemeinen Leitfäden](../arve-handbuch/wissen/) gehören zum Arve-Handbuch und liegen ausserhalb der Systemquellen. Ein System kann sie über `guidance` in `navigation.yaml` verlinken. Inhalt und Zieladresse bleiben zentral.

Vorgaben für Darstellung, Texte, Interaktion und Zustände gehören zum jeweiligen System. Auch eine übertragbare Regel ist erst nach der Entscheidung des zuständigen Teams für dessen System verbindlich. Übungen zu solchen Regeln liegen neben der Regel. Unter `guidance` stehen Arbeitshilfen zur Bedienung von Arve. Ehemalige Adressen mit `redirectTo` verweisen auf eine bestehende Seitenkennung und erscheinen nicht als zweiter Suchtreffer.

## Systemstart und Kapitel

Alle Systeme folgen den [versionierten Übersichtsvorlagen](overview-templates.md). Der Systemstart hat fünf Kapitelrollen, Layouts dürfen Unterkapitel haben. Die Rolle bestimmt die Darstellung auch dann, wenn der fachliche Seitentyp `layout` oder `pattern` lautet. Die Skill-Zuordnung ist unabhängig davon. Die [Abnahme](overview-templates.md#abnahme) umfasst Navigation, visuelle Auswahl, Suche und Rückweg.

## Grundlagenübersicht und Themenseiten

| Seite | Einordnung | Beispiel |
| --- | --- | --- |
| Grundlagenübersicht | `type: overview`, `role: chapter`, `chapterRole: foundation` | [Kapitelseite](../../storybook/systems/shadcn/content/grundlagen/index.md) |
| Farben, Typografie oder andere Themen | `type: foundation`, `role: page`, direkt unter dem Kapitel | [Farbseite](../../storybook/systems/shadcn/content/grundlagen/farben.md) |

Die [feste Grundlagenübersicht](page-presentations.md#grundlagenübersicht) zeigt acht Standardthemen und optional Barrierefreiheit. Eine Karte verlinkt nur eine ausdrücklich zugeordnete Seite desselben Systems. Die [Blockdaten](../../storybook/studio/format.md#grundlagenübersicht) liegen in der gleichnamigen YAML-Datei. Prüfe vor einer Übernahme, ob Darstellung und Inhalt für das Zielsystem belegt sind.

## Prüfung

Im Ordner `storybook/` validiert `node studio/admin.mjs validate /pfad/zur/arbeitskopie` die Quelle. Für Beispielbindungen zusätzlich die freigegebene Bibliotheksbeschreibung angeben. Die Prüfung ersetzt keine redaktionelle Freigabe. Siehe [Studio-Betrieb](../../storybook/studio/betrieb.md).
