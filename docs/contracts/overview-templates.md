# Übersichtsvorlagen für Design-Systeme

Eine Übersicht hilft bei einer Entscheidung und zeigt den Weg zur passenden Unterseite. Die [Nutzungswege](../handbook/wege-durch-arve.md) beschreiben das Zusammenspiel mit Portal, Storybook und Studio. Die [ursprünglichen Abnahmeaufgaben](../../openspec/changes/restore-handbook-presentations/pages.md#start-und-grundlagen) bleiben beim Vergleich relevant.

## System anlegen

In Studio unter **Weitere Optionen → Design-Systeme → System anlegen** den Namen eintragen. Prüfe die vorgeschlagene Kennung, bevor sie Teil der Adressen wird.

- **Leere Kapitel** legt den Systemstart und die fünf Kapitel an. Die Grundlagen zeigen bereits die acht neutralen Themen. Ziele ohne eigene Seite sind nicht bedienbar.
- **Mit Beispielseiten** legt zusätzlich vier Layout-Unterkapitel und je eine Fachseite pro Kapitel an. Das Beispiel „Zwei Antworten vergleichen“ zeigt, wie Aufgaben, Skizzen und die Prüfung eines Entwurfs zusammenhängen. Ersetze Fragen und Ziele durch eigene Inhalte. Prüfe vor dem Entfernen einer Beispielseite alle Verweise darauf.

Beide Varianten entstehen mit demselben [Generator](../../storybook/studio/server/book.mjs) und derselben [Vorlagenliste](../../storybook/scripts/overview-templates.mjs). Die erzeugte `navigation.yaml` enthält Hinweise für Autorinnen, Autoren und Agenten. In der [Quellbeschreibung](../../storybook/studio/format.md#übersichtsvorlagen) steht, wie externe Werkzeuge die Bindungen prüfen. Zum Anlegen eines weiteren Systems sind keine Änderungen am Programm nötig.

## Welche Vorlage gilt?

Der Systemstart hat `role: home`. Alle Kapitel haben `role: chapter` und ein `chapterRole`. Die Layout-Unterkapitel haben `role: subchapter` und `chapterRole: layout`. Der fachliche Seitentyp und die Skill-Bindung bleiben davon getrennt.

| Rolle | Schlüssel und Version | Sichtbare Leistung |
| --- | --- | --- |
| `home` | `arve.system-home@1.0.0` | Aufgaben mit Icons, Linkgruppen, Beispiel, alle Kapitel und kuratierte Arbeitshilfen |
| `foundation` | `arve.foundations-overview@1.0.0` | Acht Standardvorschauen, eine optionale Vorschau, eigene Ziele und weitere Unterseiten |
| `layout` | `arve.layout-overview@1.0.0` | Entscheidungsfragen, Skizzen und Unterseiten auf beiden Ebenen |
| `pattern` | `arve.pattern-catalog@1.0.0` | Einstiege, beobachtete Abläufe, Filter und Sprünge zu Regeln |
| `guide` | `arve.guide-overview@1.0.0` | Kuratierte Auswahl, ergänzende Unterseiten und vertiefende Abschnitte |
| `component` | `arve.component-catalogue@1.0.0` | Suche nach Aufgabe, Gruppen und Vorschau der Bausteine |

Jede neue Übersicht trägt beide Werte im YAML-Kopf. Für den Systemstart sieht die Ergänzung so aus.

```yaml
presentation:
  key: arve.system-home
  version: 1.0.0
```

Der Inhalt bestimmt Bezeichnungen, Aufgaben, Reihenfolge und Ziele. Das Systemverzeichnis kommt aus der Hierarchie mit `parent` und `order`. Zusätzliche globale Hilfen kommen aus `guidance`. Portal, native Docs und Studio verwenden für dieselben Systemseiten dieselbe Artikeldarstellung. Ein fremdes Storybook ohne Arve-Quellen bleibt über seinen Index nutzbar. Aus seinem Index allein lassen sich die redaktionellen Entscheidungen nicht ableiten.

## Systemstart ausfüllen

Neue Systeme beginnen mit dem Kapitelverzeichnis. Ältere Aufgaben und Linkgruppen bleiben als optionale Abschnitte verfügbar. Die Einleitung steht vor dem ersten Marker. Ein befüllter Platz beginnt mit einem eigenen Marker und anschliessend der Überschrift. Ein Minimalbeispiel für eine Aufgabe im Startprofil ist hier gezeigt.

```markdown
<!-- text: home-tasks -->

## Womit möchtest du beginnen?

<!-- text: home-page -->

### Eine Antwort erklären

Entscheide, ob die Person eine oder mehrere Antworten gleichzeitig braucht.

- [Seitenanordnungen](layout/page-layouts/index.md)
```

| Marker nach `text:` | Beginn | Zweck |
| --- | --- | --- |
| `home-tasks` | `##` | Gemeinsame Überschrift der Aufgaben |
| `home-page`, `home-flow`, `home-components` | `###` | Seite planen, Ablauf gestalten, Baustein wählen |
| `home-references` | `##` | Gemeinsame Überschrift zum Nachschlagen |
| `home-foundations`, `home-collaboration` | `###` | Gestaltung und Zusammenarbeit |
| `home-example` | `###` | Zusammenhängendes Beispiel mit einem klaren Ziel |

Die Plätze sind optional. Fülle nur die benötigten. Ein Platz kommt höchstens einmal vor. Für die drei Aufgaben und die beiden Linkgruppen gibt es eine feste Reihenfolge und eigene Symbole. Ein zusätzlicher Abschnitt mit `##` kann zum Beispiel die Übergabe erklären. Ein Sprung oben führt direkt zu diesem ersten Abschnitt. „Alle Themen“ zeigt die fünf eigenen Kapitel auch dann, wenn schon einzelne Ziele bei den Aufgaben stehen.

## Kapitel pflegen

- **Grundlagen** folgen dem [Vertrag für Themenvorschauen](page-presentations.md#grundlagenübersicht). In einer `presentationCard` benennt `pageSlug` die Seiten-ID. Die Darstellung leitet das Ziel nie aus Titel oder Dateiname ab.
- **Layouts und Leitfäden** können in `<!-- text: guide-links -->` eine Liste von Markdown-Links erhalten. In `[Was muss sichtbar bleiben? · Seitenanordnungen](page-layouts/index.md)` trennt der mittlere Punkt Frage und Ziel. Auch ein einfacher Link geht. Bei Layouts wählen `guide-sketch-single`, `guide-sketch-main-sidebar`, `guide-sketch-grid` und `guide-sketch-sections` je eine Skizze aus. Beschreibe die Entscheidung auch im Text. Eine eigene Auswahl ersetzt nur die dort bereits aufgeführten Unterseiten. Eine Erwähnung im Fliesstext lässt keine Seite aus dem Verzeichnis verschwinden.
- **Komponenten** erhalten über `catalogue.category` eine Gruppe aus `navigation.yaml`. `description` beschreibt die Aufgabe, `keywords` enthält gebräuchliche Suchwörter. `shape` wählt die [Zeichnung](../../src/docs/component-catalogue-miniature.tsx). Eine unbekannte Form verwendet das neutrale Motiv `content`. Ein Eintrag ohne `catalogue` bleibt als Textziel erreichbar. Namen, Slugs und Bibliotheken steuern keine Zeichnung.
- **Patterns** können neben ihren Unterseiten mehrere Einstiege zur gleichen Seite haben. `presentationCard` benennt jeweils Aufgabe und Ziel. `workflowStudy` zeigt Beobachtungen und Schritte. Die Kategorie steht am Anfang von `caption` im Format `Kategorie: Name · …`. Unter `searchMetadata.patterns` verknüpft `patternId` die Beobachtung mit Suchbegriffen und Regelzielen in `relations`. Prüfe Zielseite und Abschnitt, einschliesslich der Rückkehr zum geöffneten Ablauf. Suche und Filter gelten für alle Einträge. Mehrere Werte derselben Gruppe erweitern die Auswahl. Verschiedene Gruppen grenzen sie ein.

### Abschluss einer Übersicht

Für jede Übersicht einschliesslich Unterkapiteln stehen dieselben beiden optionalen Abschnitte vor den Quellen bereit. Pro Zeile steht ein kurzer Markdown-Link. Arve zeigt die Überschriften und leitet die Symbole aus dem Zielkapitel ab. Verwende für eine nächste Handlung ein Verb und für eine verwandte Seite den Namen. Lass leere Abschnitte weg.

```markdown
<!-- text: next-steps -->

- [Layout wählen](../layout/index.md)

<!-- text: related-links -->

- [Grundlagen](../foundation/index.md)
```

### Katalog und lokale Suche

Das Komponentenverzeichnis zeigt alle Komponenten gleichzeitig unter den Kategorien aus `navigation.yaml`. Jede Gruppe hat eine Überschrift mit Anzahl und eine offene Liste mit Miniaturen. Die Seitenleiste sortiert Komponentennamen alphabetisch. Stories bleiben bei ihrer Komponente. Die Suche bevorzugt den exakten Namen. Beispiele in Kategoriehinweisen gelten nur für die Gruppe. Begriffe wie „Tabelle“ lassen sich im Kapitel unter `searchMetadata.componentNames` einem konkreten Namen zuordnen. Die Suchschlüssel werden kleingeschrieben und ohne Akzente angegeben. Für die Kurzbeschreibung und die Piktogramme bleiben die Felder der jeweiligen Komponenten massgeblich.


Unter `searchMetadata.catalogue.categories` stehen die Aufgaben mit kurzem Beschreibungstext in Anzeigereihenfolge. `items` verwendet als Schlüssel den Kartennamen, die Beobachtungs-ID oder die Seiten-ID. Für zusätzliche Entscheidungen auf einer Seite vergib einen stabilen Schlüssel mit `title`, `target` (Seiten-ID) und `section` (Abschnitt). Optionale Felder sind `category`, `context`, `situation`, `question` und `aliases`. Nimm auch Formulierungen aus dem Arbeitsalltag auf. Prüfe ähnliche Suchanfragen mit verschiedenen Zielen wie „Filter löschen“ und „Projekt löschen“. Eine einzelne Seite braucht noch keine Suche.

Agenten suchen lokal aus dem Verzeichnis `storybook` mit `node scripts/patterns.mjs "Suchbegriff" /pfad/zum/content`. Ohne Verzeichnis wird die mitgelieferte Referenz durchsucht. Eine leere Suchanfrage liefert das Verzeichnis aller Einträge. Prüfe System, Quelldatei und Abschnitt. `observation` bezeichnet eine Beobachtung und `guide` einen Leitfaden. Der Fingerabdruck kennzeichnet den gelesenen Inhalt. Die lokale Suche prüft keine Teamfreigabe. Nur eine separat nachgewiesene, im Zielsystem gültige Regel darf als verbindlich gelten.

- **Beide Kataloge** bieten bei mehreren Einträgen eine Suche. Die UX-Patterns bieten zudem eine Auswahl nach Aufgabe. Ein einzelner Eintrag bleibt direkt erreichbar. Halte leere Kapitel frei von Scheinzielen und unbrauchbaren Filtern.

## Ältere Inhalte übernehmen

1. Sichere vor dem Wechsel die sichtbare Seite mit Unterseiten, Aufgaben, Überschriften, Vorschauen, Sprungzielen und Suchwegen. Halte auch die Herkunft fest. Frühere Vorlagen können Texte und Icons beigesteuert haben, die in einem Datenexport fehlen.
2. Übernimm die bekannten IDs, Pfade, Abschnitte, Freigaben und vorhandenen Links. Prüfe `role` und `chapterRole`. Setze die passende Bindung im Kopf. Bei früheren flachen Starttexten die Aufgaben einmalig den Plätzen zuordnen. Formulierungen anderer Systeme bleiben dort.
3. Fehlende Bindungen älterer Quellen werden beim Lesen anhand der Rolle ergänzt. Bei den Grundlagen war die Bindung bereits vorgeschrieben. Dort warnt die Leseansicht und Studio verlangt die Korrektur vor der Freigabe. Eine ausdrücklich falsche Vorlage oder Version muss geklärt werden. Kein automatisches Überschreiben von Quellen oder Status.
4. Vergleiche auf beiden Seiten derselben Migration die **Aufgabe**. Wer aus einer Suche auf einen eingeklappten Abschnitt springt, muss ihn lesen können. Wer zurückkehrt, soll die Auswahl wiederfinden. Ein gleich gebliebenes Linkziel belegt diese Eigenschaften allein nicht.

## Abnahme

Aus `storybook/` mit den [Testvoraussetzungen](../../storybook/README.md#tests) ausführen.

```sh
node studio/admin.mjs validate /pfad/arbeitskopie
npm test
npm run build && npm run test:build
npm run build:integration && npm run test:browser
npm run test:arve
npm run test:studio:all
```

`validate` liest nur. Unter `overviews` stehen `file`, `template` und `explicit`. Bei `false` die vorhandene Seite vor einer bewussten Ergänzung prüfen. Offene Bibliotheksverweise separat mit der zugehörigen Bibliothek prüfen.

- [Quelltests](../../storybook/tests/overviews.test.mjs) prüfen die sechs Bindungen, umbenannte Kapitel, alte Quellen und Fehlerfälle. [Studio](../../storybook/studio/tests/systems.mjs) legt zwei Systeme an und baut sie jeweils als eigenständige Bibliothek.
- [Browsertests](../../storybook/tests/overviews.mjs) prüfen die Referenz direkt und in Composition. Vergleiche zusätzlich die aktuelle Darstellung mit der zuletzt abgenommenen Fassung. Achte bei 320 Pixeln, Desktopbreite und in der Studio-Spalte auf Reihenfolge, Wiedererkennung, abgeschnittene Inhalte und Fokus.
- Prüfe für ein neues System die eigenen Ziele und Begriffe. Die Anzahlen der Referenz sind Testwerte der Referenz. Die Zahl ihrer Bausteine, Kategorien und Beispiele gilt allein dort.
- Bei Änderungen am Einrichtungsassistenten oder an der Paketierung beide Startprofile und die Hinweise für Agenten mit dem ausgelieferten Paket erneut prüfen. Der Projektquelltext belegt keine Paketinstallation.
