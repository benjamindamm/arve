# Ladefragen für Autoren

Als Arbeitsgrundlage verwenden, nicht als Liste sichtbarer Pflichtüberschriften. Grundentscheidungen für den beauftragten Kontext klären; Vertiefungen nur bei tatsächlichem Bedarf. Antwort, Quelle oder lokale Entwurfsannahme und offene Entscheidung auseinanderhalten.

## Aufgabe und Ladephase

- Was wartet auf Daten, was übermittelt eine Änderung, was bereitet nur eine Vorschau vor? Welches Ereignis startet und welches beendet die Phase tatsächlich?
- Ist es der erste Aufruf, eine Aktualisierung mit bereits vorhandenem Inhalt oder eine Ergänzung am Listenende? Welche Bedeutung darf der bisherige Inhalt weiterhin haben?
- Woran erkennt die Person, welcher Vorgang läuft? Bei parallelen Anfragen: Welche gehören zu einem gemeinsamen Bereich, welche sind unabhängig?

## Bereich und Inhalt

- Betrifft das Laden einen Button, eine Passage, eine Card, eine Liste, ein Medium/Diagramm oder die ganze Ansicht? Wo liegt die passende Rückmeldung im Verhältnis zu Auslöser und Ergebnis?
- Was ist bereits bekannt: Überschrift, Anzahl, Textumfang, Bildformat, Diagrammrahmen, Gesamtmenge? Eine bekannte Inhaltsform bedeutet noch keinen bekannten Fortschritt.
- Welcher Raum bleibt erhalten? Passt die Ladefläche zur anschliessenden Textmenge beziehungsweise zum Bild-/Grafikformat? Welche minimale, begründete Reserve ist möglich, wenn Länge oder Anzahl unbekannt sind?
- Können bereits vorhandene Überschriften, Bildunterschriften, Achsen oder Tabellenköpfe bestehen bleiben? Keine erfundenen Kurven, Daten oder Prozentwerte als Ladeinformation zeigen.

## Anzeige wählen

- Wird eine nachvollziehbare Inhaltsstruktur erwartet und ist ein Skeleton hilfreich? Reicht für ein Medium eine reservierte Fläche mit lokalem Status? Kein Skeleton allein wegen verfügbarer Komponente einsetzen.
- Ist nur ein laufender Vorgang bekannt? Wo erklärt ein Spinner mit konkretem Status diesen am besten? Ein grösseres Symbol bedeutet weder mehr Wichtigkeit noch längere Dauer.
- Ist der erreichte Anteil messbar, und was ist der Endpunkt? Übertragen, anschliessend verarbeiten und fachlich bestätigen können verschiedene Phasen sein. Ein voller Balken belegt nicht alle drei.
- Kann eine sofortige Rückmeldung ohne eigene Ladeanimation genügen? Bei kurzer Dauer unnötiges Aufblitzen vermeiden, ohne die Arbeit künstlich zu verlängern. Anzeigeverzögerung und Reaktionssperre sind getrennte Entscheidungen.

## Interaktionen ausdrücklich zuordnen

- Welche konkreten Aktionen bleiben sicher: Lesen, Scrollen, unabhängige Card, Navigation, Filteränderung oder weitere Eingabe? Was würde widersprüchliche Daten oder doppelte Übermittlung erzeugen und muss deshalb gesperrt werden?
- Wird nur die auslösende Aktion, eine Gruppe abhängiger Aktionen, der Bereich oder tatsächlich die ganze Ansicht blockiert? Was begründet die Grenze, und wann endet sie?
- Reicht eine lokale Kennzeichnung oder braucht es einen Backdrop? Ein visueller Backdrop allein verhindert weder Fokus noch Aktivierung per Tastatur. Ist eine echte modale Unterbrechung nötig, gelten deren eigene Fokus- und Rückkehrregeln; nicht jeder Loader ist ein Dialog.
- Gibt es einen echten Abbruch? Unterscheide Anfrage abbrechen, Hintergrundarbeit weiterlaufen lassen, Ansicht verlassen und bloss die Anzeige schliessen. Escape oder Navigation darf keinen Abbruch versprechen, den die Anwendung nicht unterstützt.
- Bleiben benannte Auswege trotz einer nötigen Sperre erreichbar? Keine globale Vorgabe „alle Buttons deaktivieren“, die zugleich den einzigen vorgesehenen Abbruch entfernt.

## Aktualisierung und schrittweises Laden

- Darf der letzte Stand während des Aktualisierens lesbar bleiben? Wie wird er als bisheriger Stand erkennbar? Bei gefährlich veralteten Angaben Lesbarkeit und Handlungssicherheit getrennt beurteilen.
- Wenn neue Filter oder Eingaben erlaubt bleiben: Wie werden überholte Antworten daran gehindert, neuere Ergebnisse zu ersetzen? Welche Auswahl gilt für den sichtbaren Stand?
- Bleiben vorhandene Listeneinträge beim Nachladen stehen? Wo erscheinen die zusätzlichen Einträge, und wie bleiben Leseposition, Fokus und ein wiederholt nutzbarer Nachladen-Auslöser erhalten?
- Brauchen unabhängig ladende Bereiche unabhängige Fehler und Abschlüsse? Nicht wegen einer langsamen Card alle fertigen Bereiche wieder durch Skeletons ersetzen. Gleichzeitig keine unübersichtliche Sammlung konkurrierender Anzeigen erzeugen.

## Übergang und Platzstabilität

- Wie sehen derselbe Bereich vor, während und nach dem Laden aus? Werden Breite, Seitenverhältnis, Gruppierung und Reihenfolge sinnvoll erhalten? Keine starre feste Höhe, die lange Texte oder mobile Vergrösserung abschneidet.
- Behält ein Button mit „Speichern“ → „Wird gespeichert“ → Ergebnis seine nutzbare Fläche? Wird eine nahe Aktion beim Austausch unter Zeiger oder Finger verschoben?
- Wie reagieren Titel, Bildrahmen und Fehlermeldungen bei schmaler Ansicht, langen Wörtern und Textvergrösserung? Platzreservierung muss auch zum tatsächlich gewählten responsiven Medienformat passen.

## Lange Wartezeit, Fehler und unbekannter Ausgang

- Wie wird aus einer ungewöhnlich langen Wartephase eine hilfreiche Rückmeldung statt eines endlosen Spinners? Welche Erklärung, Statusabfrage oder Alternative gibt es tatsächlich?
- Ist ein Abbruch beziehungsweise Timeout ein sicherer Fehlschlag oder nur eine fehlende Antwort? Bei möglicher bereits ausgeführter Änderung weder Erfolg noch sichere Wiederholbarkeit behaupten.
- Ist die geladene Antwort leer, gab es keine Suchtreffer, fehlt eine Berechtigung oder ist der Abruf gescheitert? Kein „leer“ zeigen, während das Ergebnis noch unbekannt ist.
- Wo steht ein lokaler Fehler und welche Eingaben/Filter bleiben erhalten? Endet die Ladeanzeige auch bei Fehler und erlaubtem Abbruch? Wiederholung nur nach der tatsächlich sicheren Regel anbieten.

## Zugänglichkeit und Bewegung

- Welche kurze Statusmeldung beschreibt den betroffenen Vorgang und seinen Abschluss? Wie wird sie ohne unnötigen Fokuswechsel angekündigt, auch wenn die Animation nicht gesehen wird?
- Welche dekorativen Formen bleiben aus dem Accessibility-Baum? Wie wird derselbe Vorgang nicht von jeder Skeletonzeile oder mehreren parallelen Live-Regionen doppelt angesagt?
- Web: `aria-busy` kann Aktualisierungen zusammenfassen, sperrt aber keine Interaktion. Wird es nach Ende zurückgesetzt, und bleibt eine nötige unmittelbare Statusmeldung ausserhalb eines möglicherweise zurückgehaltenen Teilbaums wahrnehmbar?
- Bleibt der Fokus beim Arbeitskontext und nach dem Entfernen eines Auslösers sinnvoll erreichbar? Bei echter Sperre auch Tab, Enter und Leertaste prüfen; überlagerte Elemente dürfen nicht versehentlich weiter aktivierbar sein.
- Bleibt die Information ohne Pulsieren/Drehen erhalten? Welche Bewegungsreduktion unterstützt das System tatsächlich? Native Plattformen haben andere APIs; ein Webbeispiel belegt sie nicht.

## Quellen richtig einordnen

Ausgewählte Primärquellen, am 10.12.2026 gelesen; bei neuer Anwendung auf Aktualität und Geltung prüfen:

- [Carbon · Loading-Pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading): trennt Skeletons, Ladeindikatoren und schrittweises Laden. Frameworkeigene Empfehlungen sind keine universellen Sperr-, Zeit- oder Grössenregeln für andere Systeme.
- [Carbon · Loading-Komponente](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines): stellt globale und lokale Rückmeldung gegenüber. Konkrete Aussagen etwa zum Sperren von Abbruchaktionen müssen für die eigene Aufgabe geprüft werden, statt sie pauschal zu übernehmen.
- [WAI · Status Messages, WCAG 2.2, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html): Statusänderungen ohne Fokuswechsel zugänglich vermitteln. Daraus folgt keine Pflicht, jeden laufenden Zähler wiederholt anzusagen.
- [WAI-ARIA 1.2 · aria-busy](https://www.w3.org/TR/wai-aria-1.2/#aria-busy): Aktualisierungen eines Bereichs kennzeichnen; Auswirkungen auf Ansagen im konkreten Aufbau prüfen.
- [web.dev · Layoutverschiebungen vermeiden](https://web.dev/articles/optimize-cls#images-without-dimensions): passende Bildmasse beziehungsweise Seitenverhältnisse reservieren. Ein guter Messwert allein belegt weder eine sinnvolle Ladefläche noch sichere Interaktionssperren.
