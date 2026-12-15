---
id: shadcn-create-edit
title: Erstellen und Bearbeiten
type: layout
role: page
parent: shadcn-page-types
order: 50
pathMode: ancestry
summary: Eine Eingabe korrigieren und entscheiden, was beim Speichern, Abbrechen und bei gleichzeitigen
  Änderungen passiert.
authoringSkillMode: inherit
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/page-types/create-edit
---

<!-- text: guide-visual-form -->

## Was ist beim Einstieg schon ausgefüllt?

Beim Erstellen sind die Felder leer oder sinnvoll vorbelegt. Beim Bearbeiten siehst du die gespeicherten Werte und erkennst, welche du ändern kannst. Gruppiere zusammengehörige Angaben und markiere Pflichtfelder vor der Eingabe.

Unter [Formularfelder und Gruppen](../content-layouts/form-layout.md) siehst du, wo die Pflichtangabe steht. Die Fehlerübersicht unten zeigt den Weg zum Feld.

Nenne bei mehreren Schritten die aktuelle Position und das nächste Ziel, etwa «2 von 3 · Kontakt» und danach «Angaben prüfen». Bei offenen Folgefragen benenne die verbleibenden Themen, bis die Schrittzahl sicher ist.

<!-- block: field-errors -->

<!-- block: exit-states -->

<!-- text: edit-conflicts -->

## Wenn inzwischen jemand anders gespeichert hat

Ändere den Titel und simuliere danach Sams Änderung. Beim Speichern erkennt die Probe, dass der Teamstand neuer ist. Sind die Texte gleich, genügt ein Hinweis. Bei einem Unterschied bleibt dein Titel im Vergleich schreibgeschützt. «Meinen Text weiterbearbeiten» gibt ihn wieder frei. Du kannst auch Sams Stand übernehmen oder ihn ausdrücklich ersetzen.

Bei der tatsächlichen Speicherung muss die Anwendung den zuletzt gelesenen Stand erneut prüfen. Eine weitere Änderung erfordert einen neuen Vergleich.

<!-- block: sample-layouts-revision -->

<!-- text: guide-rules -->

## Woran erkenne ich den Abschluss?

Benenne die nächste Handlung genau. «Angaben prüfen» öffnet die Prüfung. Erst «Rückmeldung senden» übermittelt die Nachricht.

Bestätige nach dem Senden, was angekommen ist. Bei einer Ablehnung bleiben die Eingaben erhalten, damit sich die Ursache beheben lässt.

Bricht die Verbindung beim Senden ab, kann die Nachricht trotzdem angekommen sein. Zeige «Versand noch nicht bestätigt» und biete eine Statusprüfung an, bevor jemand erneut sendet.

<!-- text: guide-configuration -->

## Wenn die Änderung eine Einstellung betrifft

Zeige den aktuellen Wert und wen die Änderung betrifft. «Nur für mich» und «Für das ganze Team» haben unterschiedliche Folgen.

Kennzeichne, wer die Einstellung ändern darf und ob sie sofort oder erst nach dem Speichern wirkt. Bei sensiblen Änderungen kann eine zusätzliche Prüfung nötig sein.

<!-- text: guide-adapt -->

## Was muss bei geöffneter Bildschirmtastatur sichtbar bleiben?

Halte Feldname, Eingabe und Fehlermeldung zusammen im sichtbaren Bereich. Eine feste Aktionsleiste darf das fokussierte Feld nicht verdecken.

Lass mehrzeilige Hinweise mit dem Feld wachsen. Gliedere lange Formulare nach Arbeitsschritten und erhalte die Eingaben beim Zurückgehen.

<!-- text: guide-related -->

## Weiter im Entwurf

[Formularfelder und Gruppen](../content-layouts/form-layout.md) · [Formulare und Validierung](../../patterns/formulare-validierung.md) · [Projektpilot](../beispiele/projektpilot.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Die Fehlerübersicht veranschaulicht die Fokusziele an schreibgeschützten Feldern. Die Titelprobe speichert nur lokal und simuliert einen konkurrierenden Stand.

[W3C · Formularrückmeldungen](https://www.w3.org/WAI/tutorials/forms/notifications/) · [Cloudscape · Änderungen](https://cloudscape.design/patterns/resource-management/edit/page-edit/) · [W3C · Mehrstufige Formulare](https://www.w3.org/WAI/tutorials/forms/multi-page/)
