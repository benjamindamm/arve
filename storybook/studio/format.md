# Handbuchformat 1 für externe Werkzeuge und Agenten

Ein System belegt genau einen Inhaltsordner. Seine ID steckt im Pfad des Systemstarts. Eine Seite besteht aus einer UTF-8-Datei `.md` mit YAML-Kopf und bei Bedarf einer gleichnamigen `.yaml` mit Beispieldaten. `navigation.yaml` steht im Wurzelordner. Bilddateien liegen unter `assets/`. Das [Quellbeispiel](../systems/shadcn/content/komponenten/button.md) zeigt eine umfangreiche Komponentenseite.

## Kleine Änderung im Arbeitsordner

1. Unter **Zusammenarbeit und Übergabe** den gewünschten Arbeitsordner ermitteln oder die zugeordnete externe Arbeitskopie verwenden. System, Seite, Ziel und unveränderte Ausgangslage prüfen.
2. Seitentyp, Kapitel und Skill-Bindung lesen. Vor einer inhaltlichen Änderung den zugeordneten Skill und die Projektvorgaben beachten. Technisch prüfbare Struktur, belegte Regeln und eigene Vorschläge unterscheiden. Keine Annahmen aus einem fremden System übernehmen.
3. Nur die beauftragte Stelle ändern. IDs, bestehende Marker, Kommentare, Zeilenenden und fremde Dateien erhalten. Ein neues Bild vor dem Verweis speichern. Pro Datei möglichst über eine temporäre Datei im gleichen Verzeichnis und Umbenennen arbeiten.
4. Aus `storybook/` den ganzen Ordner mit `node studio/admin.mjs validate /pfad/arbeitskopie` prüfen. Bei vorhandener Bibliothek deren Konfiguration als zweites Argument übergeben. Ohne diese werden offene Abhängigkeiten gezählt. Mit Bibliothek führen unauflösbare Einträge zum Fehler.
5. In Studio **Aktualisieren** wählen. Geänderte Stelle, eigene Prüfungen und offene Entscheidungen ins Gespräch schreiben. Bei Git gelangen extern erstellte Fassungen nach der Übertragung des zugeordneten Branches in Studio. Private Studio-Korrekturen erscheinen in der privaten Vorschau. Im Git-Modus überträgt **Im Team speichern** sie in den gemeinsamen Vorschlag.

Die Freigabe erfolgt auf der Ergebnisansicht. Eine eigene Prüfnotiz oder ein selbst eingegebener Status reicht dafür nicht. Keine Dateien in `dist/`, `.generated/`, den verwalteten Zielständen oder dem privaten Prüfspeicher bearbeiten.

## Aufbau einer Seite

Für das Startprofil des Systems `pilot` passt etwa `guide/start.md`.

```markdown
---
id: pilot-guide-start
title: Erste Schritte
type: guide
role: page
parent: pilot-guide
order: 10
path: /systems/pilot/guide/start
authoringSkillMode: inherit
skill: null
skillSource: none
editorial:
  status: draft
---

<!-- section: notes -->

## Offene Fragen

Wer prüft die Rückmeldung nach dem Speichern?
```

- `id` bleibt bei Umbenennung oder Verschiebung unverändert. Beim Kopieren eine neue ID und einen eigenen Pfad wählen. System- und Seiten-IDs bestehen aus Kleinbuchstaben, Ziffern und Bindestrichen und beginnen mit einem Buchstaben. Für Seiten höchstens 120 Zeichen verwenden.
- Ein Systemstart mit `role: home` und `type: overview` hat fünf Kapitel mit `role: chapter`. Die Rollen in `chapterRole` sind `foundation`, `layout`, `pattern`, `guide` und `component`. Nur das Layoutkapitel kann ein `subchapter` tragen. Fachseiten stehen mit `role: page` darunter oder direkt unter einem Kapitel. `parent` verweist auf die Seiten-ID, `order` ist eine Zahl.
- `type` ist `overview` oder einer der fünf genannten Fachtypen. Komponenten benötigen zusätzlich `component`. Die Reihenfolge der Marker `<!-- section: name -->` folgt der [kanonischen Struktur](../../docs/contracts/canonical-page-structure.md). Leere optionale Abschnitte entfallen. `<!-- text: name -->` erlaubt einen ergänzenden Text. Ein Name darf pro Seite nur einmal vorkommen. `intro` ist für den Einleitungstext vorgesehen.
- `authoringSkillMode` erlaubt `inherit`, `override` mit `authoringSkill` oder `detached`. `skill` und `skillSource` müssen zur [ermittelten Bindung](../../src/docs/authoring-skill-binding.ts) passen. Bei Änderungen am Kapitel die erbenden Seiten prüfen. Eine Darstellung wird getrennt über `presentation.key` und `presentation.version` gebunden.
- Relative interne Verweise sind beim Verschieben mitzuprüfen. Bisherige Systemadressen in `navigation.yaml` unter `aliases` auf die neue kanonische Adresse abbilden. Eine fehlende Weiterleitung bei geändertem Pfad blockiert das Ergebnis. Vor dem Entfernen einer Seite auch Quellen, Karten, Kapitelverweise und weiterführende Aufgaben prüfen.

Ein minimaler Navigationskopf lautet wie folgt. Weitere unterstützte Einträge sind `guidance` für kuratierte Verweise und `nextSteps` für Folgeaufgaben. Interne Ziele verwenden den Handbuchpfad ab `/handbuch/` ohne Domain. Kategorien und Schlüssel müssen mit den Katalogeinträgen übereinstimmen.

```yaml
version: 1
categories: []
aliases: {}
```

Fehlt `version`, wird der bisherige Stand als Format 1 gelesen. `node studio/admin.mjs migrate /pfad/alt` zeigt den Plan. Ein zusätzliches Argument `/pfad/neu` erzeugt eine **neue Kopie** der Handbuchdateien mit expliziter Version. Vorhandene Seitendateien und Status bleiben bytegleich. Unbekannte Versionen stoppen den Vorgang. Fremde Projektdateien ausserhalb des Handbuchformats bleiben in der Quelle.

## Übersichtsvorlagen

Systemstart, Kapitel und Layout-Unterkapitel verwenden [sechs feste Vorlagen](../../docs/contracts/overview-templates.md). Studio setzt beim Anlegen `presentation.key` und `presentation.version`. `node studio/admin.mjs validate /pfad/arbeitskopie` listet unter `overviews` jede Datei, die wirksame Vorlage und mit `explicit` die Herkunft der Zuordnung. Bei `false` kommt die Vorlage aus der Rolle. Prüfe beim Übernehmen älterer Quellen auch die bisher sichtbare Seite. Fehlende Gruppen, Überschriften und Linkziele lassen sich nicht zuverlässig aus dem Titel ableiten.

Erhalte die Marker und pflege die Texte darin. Für Aufgaben auf dem Systemstart dient zum Beispiel `<!-- text: home-page -->` mit einer Überschrift der Ebene drei und einer Linkliste. Für Entscheidungsfragen nutze `guide-links`. [Beispiele und Zuordnungen](../../docs/contracts/overview-templates.md#systemstart-ausfüllen) zeigen weitere Plätze, Skizzen, Kataloge und den Umgang mit leeren Kapiteln. Die [Agentenhinweise](server/starter.mjs) stehen bei neuen Systemen auch als Kommentare in `navigation.yaml`.

## Grundlagenübersicht

Beide Startprofile binden die [feste Vorlage](../../docs/contracts/page-presentations.md#grundlagenübersicht) am Grundlagenkapitel. Die folgende Ergänzung gehört in den YAML-Kopf der Seite mit `type: overview`, `role: chapter` und `chapterRole: foundation`.

```yaml
presentation:
  key: arve.foundations-overview
  version: 1.0.0
  order: navigation
```

Nach Kopf und optionalem Einstieg zeigt die Vorlage acht Grundthemen. Die zusätzliche Vorschau `accessibility` erscheint bei expliziter Zuordnung. Mit `presentation.order: navigation` folgt das Raster der Reihenfolge der Zielseiten. Ohne diese Option bleibt die bisherige Reihenfolge erhalten. Danach folgen Geltungsbereich, Aufgabe und Beispiel, Studien, weitere Kapitelziele und „Quelle und Stand“, soweit vorhanden. Leere Plätze brauchen keine Überschrift. Zusätzliche Unterseiten erscheinen als Textlinks. Eine Grundlagen-Seite mit `navigation: contextual` ist über einen verpflichtenden Link auf einer anderen Themenseite und über die Suche erreichbar.

Um ein Thema anzupassen, den Marker `<!-- block: card-motion -->` im Markdown setzen und den gleichnamigen Eintrag in der zugehörigen YAML-Datei ergänzen. Dieses Beispiel stammt aus der [shadcn-Referenz](../systems/shadcn/content/grundlagen/index.yaml).

```yaml
card-motion:
  type: presentationCard
  preview: motion
  title: Animation
  summary: Dauer und Weg nach Bedeutung und Häufigkeit wählen. Ruhe bei reduzierter Bewegung prüfen.
  pageSlug: shadcn-bewegung
```

`preview` wählt genau einen der [Plätze](../../docs/contracts/page-presentations.md#grundlagenübersicht). Jeder Platz darf einmal belegt werden. `title` und `summary` ersetzen die neutralen Texte. `pageSlug` ist die Seiten-ID des eigenen Systems. In diesem Beispiel öffnet die Karte „Animation“. Fehlt die Zielseite, `pageSlug` weglassen. Die Karte bleibt mit Vorschau und Text sichtbar und ist nicht bedienbar. Ohne eigenen Block gilt dasselbe.

Bei bestehenden Systemen zuerst `node studio/admin.mjs validate /pfad/arbeitskopie` ausführen. Die Prüfung meldet auch ohne Bibliothek eine fehlende oder unpassende Bindung sowie unbekannte Ziele. Bei einer alten Quelle ohne Bindung zeigt die Leseansicht die acht Vorschauen, ohne die Quelle umzuschreiben. Die Bindung in einer Arbeitskopie ergänzen, die Ziele prüfen und Original, Entwurf und Ergebnis in Studio vergleichen. Die Übernahme bleibt an den regulären Prüfweg gebunden.

## Bilder und Beispiele

Ein Bild aus einem Unterordner lässt sich als `![Taste Speichern](../assets/speichern.png "Quelle und Urheber")` verwenden. `![](...)` kennzeichnet ein rein dekoratives Bild. Für getrennte Entscheidungen Bilder jeweils in einen eigenen Absatz am Abschnittsende setzen. Ein gemeinsam genutzter Pfad betrifft alle Verwendungen. Zum gezielten Austauschen einen neuen Pfad verwenden. Die Zuordnung zu lösen entfernt keine anderen Verwendungen. Der Editor fragt nach Bildquelle, Beschreibung oder Dekoration und geklärten Nutzungsrechten. Externe Autoren prüfen diese Angaben selbst.

Unterstützt sind einzelne PNG-, JPEG- und WebP-Dateien bis 5 MiB, maximal 8192 Pixel pro Seite und 24 Millionen Pixel insgesamt. Der Dienst prüft Pfad, Signatur, Struktur und Abmessungen. Für die tatsächliche Darstellung ist die Bildvorschau massgeblich. Keine aktiven Bildformate oder entfernten Bild-URLs verwenden. Die Grenze pro Textdatei beträgt 1 MiB, für den gesamten Handbuchstand 128 MiB bei höchstens 4000 Dateien. Für Dateinamen ASCII-Buchstaben, Ziffern, Bindestrich, Punkt und Unterstrich verwenden. Keine Symlinks oder Hardlinks einbringen.

Ein Block steht allein als `<!-- block: speichern -->` im Markdown. Die Datei `guide/start.yaml` enthält unter demselben Namen die deklarative Zuordnung.

```yaml
speichern:
  type: story
  title: Beschriftung prüfen
  ref: pilot
  version: "1.0"
  storyId: komponenten-button--aufgabe
  props:
    label: Speichern
```

Die zulässigen Werte stammen aus einer vom Betreiber kontrollierten Beschreibung. Die folgende JSON-Datei dient als `library`-Objekt im System und separat als Parameter für `validate` oder `build:system`. Die Version muss eine unveränderliche, reproduzierbare Ausgabe bezeichnen. Bei einer geänderten Implementierung auch bei gleicher Story-ID die Version und Ausgabeadresse wechseln.

```json
{
  "ref": "pilot",
  "version": "1.0",
  "url": "https://bibliothek.example.org/pilot/1.0",
  "index": "/srv/arve/bibliothek/index.json",
  "controls": {
    "komponenten-button--aufgabe": {"label": ["Senden", "Speichern"]}
  }
}
```

`ref` entspricht der System-ID. Die lokale Story-ID steht im Index. Ohne `controls` lässt sich die Story ohne zusätzliche Eigenschaften öffnen. Nur freigegebene einfache Werte sind auswählbar. Für spezielle Pakete, Einbettungen und UI Contracts kann `bindings` auf ein zusätzliches vertrauenswürdiges Manifest zeigen. Es wird aus der geprüften generierten Dokumentation gewonnen.

Prüfe vor der Freigabe die sichtbare Variante im eingebetteten Beispiel. Eine Änderung über das Controls-Panel allein belegt noch keine Übernahme aus dem Link. Im Versuch mit Svelte 5.61.1 und Storybook 10.6.10 zeigte die Story bei `args=label:Test` den Standardtext. Mit `argTypes: { label: { type: 'string', control: 'text' } }` in der Story übernahm sie „Test“. Mit Storybook 11.0.6 genügte im selben Beispiel die Angabe des Controls.

```sh
npm run build:shadcn
node studio/admin.mjs bindings systems/shadcn/.generated/docs /srv/arve/bibliothek/bindings.json
node studio/admin.mjs validate systems/shadcn/content /srv/arve/bibliothek/shadcn.json
```

Dabei `ref` auf `shadcn` setzen und den lokalen Index des gebauten Systems sowie dessen tatsächliche Adresse und Version angeben. `bindings` wird nur in eine neue Datei geschrieben. Keine fremden Skripte, vom Vorschlag gelieferten URLs oder unbestätigten Pakete als Bibliothek ausführen. Bei externen Storybooks ohne Feldpositionen die Variante visuell prüfen. Wenn eine Bestätigung fehlt, ist die Freigabe gesperrt. Neue oder unbekannte Blockarten extern klären. Die Originaldateien bleiben erhalten.

## Status und Freigabe

Der optionale Schlüssel `editorial` im Seitenkopf kennt `draft`, `clarify`, `review` und `checked`. Ohne diesen Schlüssel erscheint „Nicht eingeordnet“. Nach der fachlichen Freigabe sieht der Eintrag im privaten Ergebnis zum Beispiel so aus.

```yaml
editorial:
  status: checked
  approval: apr_8f6c7bb1-5374-4e64-81c5-d541ceaa0bb3
```

Der Wert ist ein Verweis. Der geschützte Nachweis enthält Projekt, System, Seite, freigebende Person, Rolle, Zeitpunkt und den geprüften Umfang. Die Prüfung berücksichtigt Text, Metadaten, Bildinhalte, verknüpfte Ziele, Darstellung, Vorlagen und die verwendete Bibliothek. Bei einer geänderten Ausgabe muss erneut geprüft werden. Ein kopierter oder unbekannter Verweis bleibt ohne passende Bestätigung ungültig.

**Nur freigeben** sichert den Kopf in der privaten Ergebnisfassung. Die externe Arbeitskopie und das Original bleiben erhalten. **Übernehmen** überträgt den bestätigten Satz zusammen mit dem Kopf. Die öffentliche Darstellung lässt diese Felder weg. Eine verschobene oder entfernte Seite, eine geänderte Bibliothek und eine spätere Übertragung aus demselben Entwurf sind eigene Prüfanlässe.
