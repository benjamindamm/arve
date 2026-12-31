# Seitentypen und Autoren-Skills

Die Struktur gilt für alle dokumentierten Design-Systeme. Autorinnen und Autoren pflegen Markdown und YAML im zugewiesenen Arbeitsordner oder in Studio.

Wenn du ein System anlegst oder migrierst, beginne mit den [sechs Übersichtsvorlagen](../../contracts/overview-templates.md). Auch ein Kapitel vom Typ `pattern` oder `layout` kann eine Übersicht sein. Die Rolle legt die Vorlage fest. Der fachliche Skill bleibt unabhängig davon. Erhalte beim Überarbeiten die Abschnittskennungen und prüfe den Weg von der Aufgabe zur passenden Unterseite und zurück.

## Vor der Seitenplanung

Für ein neues System oder eine Migration vergleicht der [Discovery-Skill](../../../.agents/skills/arve-design-system-discovery/SKILL.md) bestehende Quellen und empfiehlt Zielseiten und Fachskills. Der [Builder-Skill](../../../.agents/skills/arve-design-system-builder/SKILL.md) koordiniert daraus die Arbeit an mehreren Seitenentwürfen. Die Bindung einzelner Seiten bleibt beim jeweiligen Fachskill.

## Grundsätze

1. Jede Seite hat genau **einen Seitentyp**.
2. Jeder Seitentyp hat eine feste, für alle Systeme gleiche Abschnittsfolge mit allgemeinen Feldern.
3. Der **Seitentyp** bestimmt die Struktur. Die **Skill-Bindung** ist datengetrieben und frei gestaltbar: Die Seite erbt den Skill vom Kapitel/Thema, überschreibt ihn begründet oder löst die Bindung bewusst. Bei Foundations und Guides kommt der Skill aus dem Thema (Farbe, Typografie, Datenvisualisierung, …).
4. Keine systemspezifischen Felder, Blöcke, Renderer oder Texte. Systeme unterscheiden sich nur durch Inhalte, Tokens und Beispiele.
5. Felder dürfen **leer bleiben**, wenn ein Framework das Konzept nicht kennt. Es wird nichts erfunden und nichts aus einem anderen System kopiert.
6. Ein allgemeines Freitextfeld („Weitere Hinweise“) deckt Besonderheiten ab; es ersetzt keine systemspezifischen Felder.
7. Die Version steht im festen Fuss („Quelle und Stand“); der Header bleibt für alle Systeme gleich.
8. Die Seitenhierarchie ist gleich: eine Systemstartseite, darunter dieselben Kapitelrollen, darunter die Seiten. Kapitel dürfen leer bleiben.

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist.

## Zuordnung

| Seitentyp | Zweck | Kanonische Abschnitte | Skill-Quelle |
| --- | --- | --- | --- |
| `overview` (Startseite) | Einstieg ins System | Zweck, Start, Beispiele, Grenzen, Quellen | kein fachlicher Skill; gemeinsame Startseitenvorlage |
| `overview` (Kapitel) | Kapitelhub | Einleitung, Einträge | kein fachlicher Skill; Struktur |
| `foundation` | Grundlagen eines Themas | Zweck, Rollen, Quelle, Barrierefreiheit | themenspezifisch: `arve-color-handbook`, `arve-typography-handbook`, `arve-spacing-handbook`, `arve-shape-layers-handbook`, `arve-icons-handbook`, `arve-animation-handbook`, `arve-interaction-handbook` |
| `component` | Komponentenseite | Einsatz, Beispiel, Aufbau, Varianten, Zustände, Beschriftung, Tastatur/Fokus, Semantik, Quellen | `arve-component-handbook` |
| `pattern` | UX-Pattern | Aufgabe, Einsatz, Ablauf, Zustände, Barrierefreiheit | `arve-pattern-handbook` |
| `layout` | Seitenlayout | Zweck, Bereiche, Raster, Umbruch, Barrierefreiheit | `arve-page-layouts-handbook`; ergänzend `arve-content-layouts-handbook` oder `arve-page-types-handbook` |
| `guide` | Fachseite außerhalb der Grundlagen | Aufgabe, Beispiel, Regeln, Zustände, Quellen | je nach Thema: `arve-page-types-handbook`, `arve-content-layouts-handbook`, `arve-data-visualization-handbook` |
| **universell** | Zusatz für jedes System | Weitere Hinweise (`notes`) | keine |

Die Abschnittsnamen sind die Datenfelder; die sichtbaren Titel dürfen redaktionell formuliert werden. Die Reihenfolge und die Feldbedeutung sind verbindlich.

Für die shadcn-Referenz sind [Auswahlhinweise für Komponenten](component-selection.md) und [Beobachtungen und offene Kandidaten](pattern-observations.md) separat dokumentiert.

Eine spezialisierte Pattern-Seite zu **Laden und Fortschritt** kann den mitgelieferten [`arve-loading-handbook`](../../../.agents/skills/arve-loading-handbook/SKILL.md) per Seiten-Override verwenden. Sie behält dieselben fünf Pattern-Felder; Fragen und Beispiele zu Ladeumfang, Inhaltsform und Sperren erzeugen keinen neuen Seitentyp. Bestandsabgleich und empfohlene Einordnung: [Ladezustände im Handbuch](loading-review.md).

**Vererbung und Bindung:** Das Kapitel kann einen Standard-Skill hinterlegen. „Grundlagen > Farben“ erbt dann den Farb-Skill, „Komponenten“ den Komponenten-Skill, „Datenvisualisierung“ den Datenvisualisierungs-Skill. Die Seite zeigt im Admin, ob der Skill geerbt, überschrieben oder bewusst nicht gebunden ist. Ein Override ist nur für installierte Skills möglich; eine fehlende Bindung blockiert nichts.

## Arbeitsablauf für eine Seite

Für die Texte gilt [verständlich schreiben](plain-language.md): konkrete Entscheidungen erklären, passende Beispiele zeigen und Wiederholungen streichen. Die festen Felder geben die Struktur vor; sie verlangen keine langen Texte für jede Frage.

1. Seitentyp, Kapitel und bei Bedarf die Darstellung bestimmen. Das Kartenraster für „Grundlagen“ wird an der Kapitelübersicht gewählt. [Grundlagenübersicht und Themenseiten](../../contracts/canonical-page-structure.md#grundlagenübersicht-und-themenseiten)
2. Den zugeordneten `SKILL.md` lesen, bevor Inhalte entstehen.
3. Quellen und bestehende Entscheidungen sammeln; fehlende Entscheidungen mit der zuständigen Person klären.
4. Nur die kanonischen Felder füllen. Nicht vorhandene Konzepte leer lassen.
5. Beispiele und Proben als Blöcke mit Abschnittsbezug ergänzen; keine freien Sonderstrukturen.
6. Allgemeine Hinweise in das Freitextfeld schreiben.
7. Als Entwurf speichern, prüfen und veröffentlichen.

Ohne Seitentyp entsteht keine neue Referenzseite. Die Skill-Bindung ist freiwillig und jederzeit änderbar; sie ersetzt keine redaktionelle Entscheidung.


## Skill-Quellen und Bindung

Die mitgelieferten [Autoren-Skills](../../../.agents/skills/README.md) liegen im Repository. Für zusätzlich vereinbarte Quellen gibt es [versionierte Pakete](../../contracts/skill-packages.md). Die Bindung wird im [YAML-Kopf](../../../storybook/studio/format.md) festgelegt.

- `override` setzt eine explizite Skill-ID.
- `inherit` übernimmt die nächste Kapitelvorgabe. Ohne Kapitelvorgabe gilt die [Zuordnung des Seitentyps](../../../src/docs/authoring-skill-binding.ts), falls vorhanden.
- `detached` löst die Bindung bewusst.

Prüfe nach einer Änderung auch die Werte für `skill` und `skillSource` der erbenden Seiten. Allgemeine Hinweise und fachliche Entscheidungen bleiben getrennt. Vor der Übernahme gelten die [Prüfungen in Studio](../../../storybook/studio/README.md).
