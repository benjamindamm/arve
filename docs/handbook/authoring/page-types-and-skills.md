# Seitentypen und Autoren-Skills

Verbindlich für **alle** dokumentierten Design-Systeme: shadcn, Bootstrap und jedes weitere System. Ein Kunde startet den Container und pflegt Inhalte im CMS; er ändert dafür keinen Code und erfindet keine eigenen Seitenzuschnitte.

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


## Skill-Quellen und Überschreiben

Ein Seitentyp verlinkt bei Auslieferung einen **mitgelieferten Standard-Skill** aus dem Dateisystem. Diese Bindung ist der Ausgangspunkt und kann pro Kapitel oder Seite geändert werden.

Drei Quellen:

1. **Mitgeliefert** (`.agents/skills/`): versioniert mit Arve, schreibgeschützt, nicht im CMS editierbar.
2. **Paket** (`skill-packages/`): versioniert, schreibgeschützt, administrativ eingebunden.
3. **Datenbank**: eigene oder kopierte Skills, im CMS erstellt, bearbeitet und veröffentlicht. Nur Markdown, keine ausführbaren Inhalte.

**Auflösung der Bindung**, von konkret nach allgemein:

1. Seiten-Override (`authoringSkillMode: override`) mit eigener Skill-ID.
2. Kapitel-/Themen-Standard.
3. Seitentyp-Standard aus der Auslieferung.
4. Bewusst gelöst (`detached`) → kein Skill.

Mitgelieferte Skills behalten ihre feste ID und werden nie still überschrieben. „Kopieren“ erzeugt einen neuen Datenbank-Skill mit eigener ID und `baseSkillId` als Herkunft. Ein Datenbank-Skill kann gelöscht werden, solange keine veröffentlichte Seite ihn bindet; sonst wird die Löschung blockiert oder eine Neubindung verlangt.

Datenbank-Skills werden wie mitgelieferte Skills exportiert und über MCP sowie in der statischen Ausgabe gelesen. `list_authoring_skills` nennt die Quelle (`builtin`, `package`, `database`) und die Revision; `get_authoring_skill` liest die exakte Fassung. Seeds enthalten Datenbank-Skills und Bindungen. Inhalte sind Markdown mit Grössen-, Pfad- und Hashprüfung; Skripte, Frames und eingebettete Ausführung bleiben verboten.

## Stand Bootstrap

Die Bootstrap-Referenz enthält 51 Seiten mit kanonischer Struktur und thematisch zugeordneten Autoren-Skills. Ihre gemeinsame redaktionelle Quelle ist `scripts/content/bootstrap-editorial.ts`; `reference:revise-bootstrap -- --apply` übernimmt sie in den Seed. Die Neuüberarbeitung ist als „Zur Prüfung“ gekennzeichnet und ersetzt keine allgemeine Produktfreigabe.

Grundlagen verwenden allgemeine CMS-Proben und ergänzende versionierte Beispiele. Layouts zeigen beschriftete Schemata; Komponenten konkrete Bedienproben; Patterns lokale Simulationen ohne Backend. Quellen, Bootstrap-Standard und Handbuchempfehlungen werden getrennt benannt. Für eine bestehende Datenbank schreibt `scripts/apply-bootstrap-rework.ts --apply` ausschliesslich Entwürfe, keine Veröffentlichungen.

Details, Pflegebefehle und begrenzte Nachweise: [Bootstrap-Referenz pflegen](bootstrap-reference.md).

## Durchsetzung im Produkt

- Die Struktur-Registry verknüpft Seitentyp und Standard-Skills.
- Seiten erben den Skill vom Kapitel/Thema über ein datengetriebenes Feld; ein optionaler Seiten-Override oder eine bewusste Lösung ist möglich. Der Admin bietet nur installierte Skills an und zeigt die Herkunft (geerbt/überschrieben/nicht gebunden).
- Veröffentlichen setzt einen gültigen Seitentyp voraus; inhaltliche Felder bleiben optional.
- Seeds enthalten Seitentyp, Abschnitte, geerbten/überschriebenen Skill und Hierarchie.
- Ein Guard verhindert Systemkennungen im Laufzeitcode.
- Tests prüfen mindestens zwei Systeme mit identischer Struktur und Skill-Zuordnung.

## Verwandte Dokumente

- [Autoren-Skills](../../../.agents/skills/README.md)
- [Kanonischer Seitenaufbau (OpenSpec)](../../../openspec/changes/canonical-page-structure/proposal.md)
- [System-Lebenszyklus](../../contracts/system-lifecycle.md)
