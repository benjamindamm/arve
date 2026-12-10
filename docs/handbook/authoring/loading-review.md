# Ladezustände im Handbuch

## Bestand und Lücke

Inhaltlicher Abgleich vom 10.12.2026 anhand des Referenz-Seeds `scripts/content/handbook-snapshot.json`, der aktiven Bootstrap-Quelle `scripts/content/bootstrap-editorial.ts` und der jeweiligen Beispielquellen. Keine neue visuelle oder interaktive Prüfung sämtlicher Ladezustände; keine Aussage über den aktuellen Inhalt einer separat laufenden Redaktionsdatenbank.

| System / Seite | Bereits vorhanden | Noch nicht zusammenhängend erklärt |
| --- | --- | --- |
| shadcn · `laden-leer-fehler` | Laden von leerem Bestand, Nulltreffern, Fehler und unbestätigter Speicherung getrennt; Kontext erhalten, Bereich stabil halten, Status zugänglich melden. | Ladebereich und konkrete Interaktionsgrenze. Die lokale Angabe „Keine Aktion während des Ladens“ darf keine allgemeine Sperrregel werden. |
| shadcn · `components/skeleton` | Form nach erwartetem Inhalt; Porträt/Text, Platzreserve, Ende bei Inhalt oder Fehler, Bewegung und Status. | Direkter Vergleich mit dem tatsächlichen Endinhalt, unterschiedliche Medien-/Textmengen und Verhalten bei Aktualisierung. Das eingebundene Beispiel zeigt einen Kontaktplatzhalter, keinen vollständigen Abruf. |
| shadcn · `components/spinner` | Unbestimmte Verarbeitung, Einordnung im Button, eigener Status, keine automatische Sperre oder Backendsteuerung. | Auswählbare Rezepte für Aktion, Card, Passage und globalen Kontext samt zulässigen Handlungen. |
| shadcn · `components/progress` | Verlässliche Bezugsgrösse, messbarer/unbekannter Anteil und Unterschied zwischen Übertragung und Abschluss. | Gemeinsame Wahlhilfe gegenüber Skeleton und Spinner für dieselbe Nutzeraufgabe. |
| Bootstrap · `components/placeholders` | Bekannte Inhaltsform, dekorative Platzhalter, Status, lokaler Wechsel zwischen Laden/Inhalt/Fehler. | Tragfähige Regeln für Medienformat, unbekannte Inhaltsmenge, unabhängige Nachbarbereiche und Nachladen. |
| Bootstrap · `components/spinners` und `components/progress` | Unbekannter versus bekannter Umfang; lokale Aktionsprobe, Status und Bewegungsreduktion; keine erfundenen Prozentwerte. | Ladebereich, Sperrumfang und Layoutstabilität als zusammenhängende Entscheidung. |
| Bootstrap · `feedback` | Laufende Verarbeitung von Erfolg, Fehler und unklarem Ausgang unterschieden; Ergebnisse nicht vorwegnehmen. | Ein eigenes Ladepattern mit Erstaufruf, Aktualisierung und schrittweisem Nachladen. |

Die Grundlagen zu Animation, die Card- und Button-Seiten ergänzen einzelne Aussagen. Es gibt bisher in keinem der beiden Referenzsysteme eine durchgängige Anleitung zu allen folgenden Entscheidungen:

- Welche Ansicht oder Teilfläche lädt, und wo gehört der Status hin?
- Welche Inhaltsform und welche Ausdehnung sind bekannt, bevor Daten vorliegen?
- Was bleibt lesbar und bedienbar, was wird aus welchem Grund gesperrt?
- Was unterscheidet Erstaufruf, Aktualisierung und Ergänzen vorhandener Inhalte?
- Wie bleiben Leseposition, Medienformat, Buttonfläche und Fokus beim Austausch sinnvoll erhalten?
- Was folgt bei langsamem Laden, lokalem Fehler, Teilantwort oder fehlender Bestätigung?

## Einordnung und Seitenstruktur

In beiden Referenz-Seeds angelegt: **UX-Patterns → Laden und Fortschritt**, Seitentyp `pattern`, Seiten-Override `arve-loading-handbook`. Die URLs sind `/systems/shadcn/patterns/laden-und-fortschritt` und `/systems/bootstrap/patterns/laden-und-fortschritt`. Bestehende Seiten und URLs bleiben erhalten. Die laufende Redaktionsdatenbank wird dadurch nicht automatisch geändert.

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

Die redaktionelle Quelle beider neuen Seiten ist `scripts/content/loading-pages.ts`. Sie führt kanonische Felder, Skill-Bindung, Quellen und Textalternative. Die Bootstrap-Quelle bindet ihre Seite zusätzlich in den regulären redaktionellen Neuaufbau ein.

```sh
npm run reference:add-loading
npm run reference:add-loading -- --apply
npm run check:loading
```

Ohne `--apply` wird nur geprüft. Anwenden aktualisiert ausschliesslich diese beiden Seiten im Referenz-Seed, keine Datenbank. Eine Erstinstallation importiert sie mit dem üblichen vollständigen Seed. Für eine bestehende Datenbank:

```sh
# Explizite Ziel-DATABASE_URI und PAYLOAD_SECRET setzen.
node --import tsx scripts/add-loading-pages.ts --database
node --import tsx scripts/add-loading-pages.ts --database --apply
```

Die Datenbankübernahme erstellt oder aktualisiert genau zwei **Entwürfe** in einer Transaktion. Beide vorhandenen Systeme und Pattern-Kapitel müssen existieren. Sie veröffentlicht nichts und verändert keine Kapitel oder anderen Seiten. Ein wiederholter Aufruf behält die IDs; öffentliche Fassungen bestehender Seiten werden nicht überschrieben. Inhaltlich prüft danach der normale Redaktionsablauf.

Das optionale Beispielpaket `dev.arve.loading-patterns@1.0.0` hat einen eigenen Buildkontext unter `examples/loading-patterns`. Die shadcn-Ausgabe verwendet kopierte React-Bausteine der bestehenden Referenz; Bootstrap lädt Bootstrap 5.3.9. Der gemeinsame Ablauf ist eine lokale Handbuchempfehlung. Die separate Paketversion lässt ältere Beispielpakete unverändert. Ohne verfügbare Einbettung bleibt eine vollständige Textalternative bestehen.

Die Probe zeigt acht wählbare Kontexte und einen ergänzenden Mengenfortschritt. Abschluss und Fehler werden von aussen gesteuert; es gibt keinen echten Dienst. Ein Backdrop sperrt die gesamte dargestellte Beispielansicht, nicht das Portal. Unbestätigte Speicherung wird in den Seitentexten getrennt erklärt und nicht als sicherer Fehler simuliert.

Prüfungen dieser Anwendung: reproduzierbare Seitenaufnahme, Struktur und Paketauflösung, Docker-Build inklusive TypeScript/Vite, isolierte Entwurfserstellung und wiederholte Übernahme. Browser-Gegenproben im eingebetteten Portal bei 390 CSS-px zeigen stabile Bereichshöhen bei Card, Button und Nachladen in beiden Systemen. Die unabhängige Checkbox bleibt bedienbar; die globale Variante setzt den Hintergrund inert. Fehler, erneuter Versuch und fünf lokale Fortschrittsschritte sind bedienbar. Das sind begrenzte Nachweise, keine allgemeine Screenreader- oder Plattformfreigabe.
