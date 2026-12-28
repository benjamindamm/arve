# Handbuchbeispiele

[Das Paket 3.0.15](../../../extension-packages/dev.arve.shadcn-examples/3.0.15/manifest.json) enthält 73 Einträge. Die Referenz verwendet 191 Proben aus den Versionen 3.0.11 bis 3.0.15. Die beiden Toggle-Group-Beispiele zeigen verbundene Segmente und den Standardabstand. In Version 3.0.13 zählt die Textarea zusammengehörige Zeichen wie das Eingabefeld. Der Fragebogen ordnet den Fehler beim Löschen einer gültigen Adresse direkt dem Feld zu. Version 3.0.14 bindet das E-Mail-Feld durchgehend an das Formular. Prüfe nach «Weiter» und «Überspringen», ob Enter und «Vorschau erstellen» die gerade eingegebene Adresse auch in Firefox ESR in der Bestätigung zeigen. Die Combobox erhält in 3.0.12 deutsche Namen für die beiden Schliessaktionen von Base UI. Im Fragebogen bleibt die Kontur des E-Mail-Felds vor der Eingabe und nach der Korrektur sichtbar. Das Beispielpaket hält bei erzwungenen Farben Auswahl, Fokus und Messwerte auseinander. Die Anpassungen etwa für Command, Avatar, Skeleton und Toast gelten lokal für die Beispiele. Der Einstieg `main.jsx` erhält die Auswahl der Probe aus dem jeweiligen Beispielblock. `task`, `compare` und `states` werden getrennt eingebettet. Ein Wechsel der Ansicht im Beispiel gehört nur dort zur Bedienaufgabe, wo die Komponente selbst diese Handlung erklärt.

Im Ordner `examples/shadcn-examples` erzeugt `npm run build:handbook` zuerst die Bindungen an die Originalquellen und baut dann `dist/3.0.15`. Mit `node handbook/check.cjs` lassen sich die Bedienfolgen in Chromium wiederholen. Beim Test gegen den laufenden Server setzt `HANDBOOK_URL` die Adresse einer öffentlichen Arve-Seite für die eingebettete Suche. Standard ist die Lizenzdatei unter `http://127.0.0.1:3010/handbook/icons/lucide/LICENSE.txt`. `EXAMPLE_URL` wählt den ausgelieferten Beispielserver anstelle der lokalen Build-Dateien. Der [Protokollvertrag](../../../docs/contracts/external-examples.md) beschreibt die zusätzliche Prüfung bei geringer Fensterhöhe.

Der statische Paketordner `site-3.0.15` muss bytegleich mit dem geprüften Build sein. Für spätere Änderungen eine neue Version für Artefakte und Manifest anlegen. Die eingebundenen älteren Versionen sind für veröffentlichte Seiten und frühere Entwürfe weiterhin nötig.

## Konturen in den Lernbeispielen

Die Komponenten kommen aus der gebundenen Registry. Die Lernbeispiele verstärken einzelne Kontraste lokal. Auf Weiss beträgt der Kontrast einer leeren Feldgrenze mit `#737373` rund 4,74 zu 1. Die ausgeschaltete Schalterbahn, der freie Teil des Schiebereglers und der Scrollgriff verwenden `#808080`. Die gewählte Registerkarte hat in der Flächenvariante eine deutlichere Innenkante. Bei Umschalttasten zeigen eine dunkle Fläche und helle Schrift die aktivierten Werkzeuge. Der Tastaturfokus hat eine eigene Kontur. Diese Werte gelten für die Proben. Die Token des dokumentierten Systems bleiben unverändert.

Drei Tastaturwege zeigen, ob die Konturen ihren Zweck erfüllen. Vor der Eingabe muss ein leeres Kästchen auch ohne Fokus auffallen. Beim Tabben in eine Suchgruppe darf kein zweiter Rahmen das Symbol schneiden. Im Fehlerzustand behalten Feld und Meldung ihren Zusammenhang. Unter erzwungenen Farben gelten die Systemfarben.

## Prüfung bei geringer Höhe

Besonders aussagekräftig ist eine Suche mit einer langen Trefferliste. Öffne die Befehlsliste, springe mit Ende zum letzten Eintrag und führe ihn mit Enter aus. Der sichtbare Treffer muss bis zum Auslösen der gewählte bleiben. Bei einer Meldung führt F6 zur Meldung, Tab zu ihrer Aktion und Escape zurück zum Auslöser. Auch auf einer dunklen Aktion muss der Rand beim Tabben sichtbar sein.

Bei einer ungültigen E-Mail-Adresse muss die Fehlermeldung nach dem erneuten Absenden zur aktuellen Eingabe passen. Prüfe dafür auch einen Punkt unmittelbar vor dem @ und korrigiere nur diese Stelle. Gültige Eingaben in anderen Feldern müssen erhalten bleiben. Die Prüfung in der Probe dient der Rückmeldung beim Ausfüllen. Sie weist keine Erreichbarkeit nach.

Bei der Versandart muss der Einstieg per Tab über den eingebetteten Rahmen Feldname und Wert vermitteln. Gehe zu Express, bestätige und kehre nach dem Verlassen mit der Tastatur zurück. Die Rückmeldung nennt die Versandart und den Zuschlag. Escape behält den bestehenden Wert.

Für die Kontaktliste jeweils vor und nach dem Laden prüfen, ob Profilbild und der Beginn des Namens an derselben Stelle stehen. Dabei die Grundschrift auch auf 20 und 32 px stellen. Der Platzhalter für das Bild bleibt so gross wie der Avatar der eingebundenen Komponente.


## Randfälle bei der Bedienung

- **Command** · Den Abschnitt «Tastatur und Fokus» direkt aufrufen, bevor die Befehlsliste geladen hat. Die erste Markierung darf die Seite nicht aus dem Abschnitt ziehen. In der offenen Suche «Export» eingeben, die Eingabe löschen und eine Suche ohne Treffer durchführen. Die Referenz im Suchfeld muss dem aktuell markierten Treffer folgen und bei einer leeren Liste entfallen. Die Probe gleicht diese Zuordnung beim Filtern selbst ab.
  Mit dem Screenreader nach «ex» den Export auslösen. Die Suche soll den Treffer halten und die Bestätigung melden. In der Palette erscheint das Ergebnis nach dem Schliessen.
- **Navigation Menu** · Mit dem Zeiger über dem Auslöser ein Ziel per Berührung wählen. Die Linkgruppe bleibt nach der Auswahl geschlossen, bis man den Auslöser erneut bedient.
- **Skeleton** · Bei 320 px Fensterbreite, 20 px Grundschrift und einer Mindestschrift von 18 px beide Ladezustände vergleichen. Auch bei zweizeiligem Kopf bleiben die erste Kontaktzeile und die nächste Aktion an ihrem Platz.
- **Toast** · «Alle archivieren» am unteren Fensterrand antippen. Bei genügend Platz bleiben der Titel des Archivs, der lokale Fehler und der Hinweis auf die beiden archivierten Notizen gemeinsam sichtbar. Bei sehr wenig Platz hat das fokussierte Ziel Vorrang. Mit F6 zum Meldungsbereich wechseln, dann mit Tab zur Meldung.
