# Ladezustände im Handbuch

## Bestand und Lücke

Die Übersicht konzentriert sich auf den shadcn-Bestand und seine Beispiele.

| System / Seite | Bereits vorhanden | Noch nicht zusammenhängend erklärt |
| --- | --- | --- |
| shadcn · `laden-leer-fehler` | Laden von leerem Bestand, Nulltreffern, Fehler und unbestätigter Speicherung getrennt; Kontext erhalten, Bereich stabil halten, Status zugänglich melden. | Ladebereich und konkrete Interaktionsgrenze. Die lokale Angabe „Keine Aktion während des Ladens“ darf keine allgemeine Sperrregel werden. |
| shadcn · `components/skeleton` | Form nach erwartetem Inhalt; Porträt/Text, Platzreserve, Ende bei Inhalt oder Fehler, Bewegung und Status. | Direkter Vergleich mit dem tatsächlichen Endinhalt, unterschiedliche Medien-/Textmengen und Verhalten bei Aktualisierung. Das eingebundene Beispiel zeigt einen Kontaktplatzhalter, keinen vollständigen Abruf. |
| shadcn · `components/spinner` | Unbestimmte Verarbeitung, Einordnung im Button, eigener Status, keine automatische Sperre oder Backendsteuerung. | Auswählbare Rezepte für Aktion, Card, Passage und globalen Kontext samt zulässigen Handlungen. |
| shadcn · `components/progress` | Verlässliche Bezugsgrösse, messbarer/unbekannter Anteil und Unterschied zwischen Übertragung und Abschluss. | Gemeinsame Wahlhilfe gegenüber Skeleton und Spinner für dieselbe Nutzeraufgabe. |

Die Grundlagen zu Animation sowie die Card- und Button-Seiten ergänzen einzelne Aussagen. Das Pattern bündelt die folgenden Entscheidungen.

- Welche Ansicht oder Teilfläche lädt, und wo gehört der Status hin?
- Welche Inhaltsform und welche Ausdehnung sind bekannt, bevor Daten vorliegen?
- Was bleibt lesbar und bedienbar, was wird aus welchem Grund gesperrt?
- Was unterscheidet Erstaufruf, Aktualisierung und Ergänzen vorhandener Inhalte?
- Wie bleiben Leseposition, Medienformat, Buttonfläche und Fokus beim Austausch sinnvoll erhalten?
- Was folgt bei langsamem Laden, lokalem Fehler, Teilantwort oder fehlender Bestätigung?

## Einordnung und Seitenstruktur

Die Seite **UX-Patterns → Laden und Fortschritt** unter `/systems/shadcn/patterns/laden-und-fortschritt` verwendet den Seitentyp `pattern` und den Autoren-Skill `arve-loading-handbook`.

Die neue Seite führt die Wahl von Bereich, Anzeige und Interaktionsgrenze. Der vorhandene Zustands-/Feedbacküberblick führt weiterhin die Bedeutung von leer, fehlgeschlagen und unbestätigt. Spinner, Skeleton/Placeholder und Progress führen ihre Komponentenvarianten. Animation führt das Bewegungsrezept. Verweise verbinden die Themen; gemeinsame Regeln nicht mehrfach pflegen.

| Kanonisches Feld | Inhaltliche Aufgabe der neuen Seite |
| --- | --- |
| `task` | Warten einordnen und weiter handlungsfähig bleiben. |
| `usage` | Bereich, erwarteten Inhalt und angemessene Anzeige zusammenbringen. |
| `flow` | Dasselbe Beispiel während und nach dem Laden; zulässige und gesperrte Handlungen sichtbar machen. |
| `states` | Aktualisierung, Nachladen, Abschluss und Auswege bei Problemen. |
| `accessibility` | Fokus, tatsächliche Sperren, verständliche Statusausgabe, Bewegung und Gegenproben. |

Eine kompakte Wahlhilfe sollte **Ladebereich × Inhaltsform × Anzeige × Bedienbarkeit** zeigen. Ein Skeleton ist keine Interaktionssperre; ein Backdrop keine ausreichende technische Sperre. Spinner und Skeleton können denselben Bereich betreffen, erfüllen aber andere Aufgaben. Die konkrete Ausarbeitung wählt ihre Fälle aus dem Zielsystem, nicht aus einem fertigen fremden Beispieltext.

## Was der Autoren-Skill leistet

[`arve-loading-handbook`](../../../.agents/skills/arve-loading-handbook/SKILL.md) stellt Struktur, Fragen und Gegenproben bereit. Die vertiefenden Fragen liegen getrennt und werden nur zum konkreten Auftrag gelesen. Zeitgrenzen, Medienformate, konkrete Sperren, Texte und Produktabläufe sind keine vorgegebenen Antworten.

Der Skill wird vom vorhandenen Dateisystemkatalog automatisch erkannt. Er ersetzt nicht den allgemeinen Pattern-Standard und ändert keine bestehenden Bindungen. Das öffentliche statische Handbuch erhält neue Skills erst beim nächsten Export/Build; eine neue Datei ändert keinen bereits veröffentlichten JSON-Export.

Abgleich mit Primärquellen: [Carbon · Loading-Pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading), [Carbon · Loading-Komponente](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines), [WAI · Statusmeldungen](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [WAI-ARIA · aria-busy](https://www.w3.org/TR/wai-aria-1.2/#aria-busy), [web.dev · Platz für Bilder reservieren](https://web.dev/articles/optimize-cls#images-without-dimensions). Diese Quellen wurden im Browser gelesen. Carbon-spezifische Wartezeiten und Interaktionssperren werden nicht zu allgemeinen Regeln anderer Systeme erklärt.

## Seiten und Beispiele pflegen

Die [aktuelle Seite](../../../storybook/systems/shadcn/content/patterns/laden-und-fortschritt.md) und die zugehörige YAML-Datei gehören zur Storybook-Referenz. Für den bestehenden CMS-Betrieb übernimmt `scripts/content/loading-pages.ts` die veröffentlichte Seite aus dem mitgelieferten Snapshot.

```sh
npm run reference:add-loading
npm run reference:add-loading -- --apply
npm run check:loading
```

Die Vorschau prüft den Seed. Für eine bestehende Datenbank lässt sich die Referenzseite als Entwurf übernehmen.

```sh
# Explizite Ziel-DATABASE_URI und PAYLOAD_SECRET setzen.
node --import tsx scripts/add-loading-pages.ts --database
node --import tsx scripts/add-loading-pages.ts --database --apply
```

Der Befehl mit `--apply` schreibt genau einen Entwurf. Das System und das Pattern-Kapitel müssen vorhanden sein. Andere Seiten und Freigaben bleiben unverändert.

Zusätzlich gibt es das eigenständige Beispielpaket `dev.arve.loading-patterns@1.0.0` im Ordner `examples/loading-patterns`. Es verwendet React-Bausteine der shadcn-Referenz.

Die Probe zeigt acht wählbare Kontexte und einen ergänzenden Mengenfortschritt. Abschluss und Fehler werden von aussen gesteuert; es gibt keinen echten Dienst. Ein Backdrop sperrt die gesamte dargestellte Beispielansicht, nicht das Portal. Unbestätigte Speicherung wird in den Seitentexten getrennt erklärt und nicht als sicherer Fehler simuliert.

Prüfe mit `npm run check:loading` die Struktur und Paketauflösung. Für `npm run check:loading:db` ist eine isolierte Testdatenbank erforderlich. Prüfe im Browser die Platzreserve bei Card, Button und Nachladen, die unabhängige Checkbox und die Sperre des Hintergrunds beim Wechsel des Arbeitsbereichs. Probiere auch Fehler, einen erneuten Versuch und die fünf Fortschrittsschritte aus.
