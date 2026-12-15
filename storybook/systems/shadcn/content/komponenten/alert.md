---
id: shadcn-alert
title: Alert
type: component
role: page
parent: shadcn-komponenten
order: 105
pathMode: flat
summary: Eine wichtige Meldung bei der betroffenen Aufgabe zeigen und einen sicheren nächsten Schritt anbieten.
component: alert
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/alert
catalogue:
  category: feedback
  description: Eine wichtige Meldung bei der betroffenen Aufgabe zeigen und einen sicheren nächsten Schritt anbieten.
  shape: feedback
  keywords: Fehler Warnung Hinweis Erfolg Rückmeldung Wiederholen Verbindung
contract:
  component: alert
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Alert bleibt beim Problem lesbar. Für eine kurze Erfolgsmeldung reicht häufig ein Toast. Muss jemand vor dem Weiterarbeiten eine unumkehrbare Entscheidung bestätigen, verwende Alert Dialog.

<!-- section: example -->

## Beispiel

Ein Speicherversuch ist nachweislich fehlgeschlagen. Übernimm «Sommerfest» erneut. Bearbeite den Namen danach weiter. Die neue Eingabe ist ungespeichert, bis eine weitere Antwort vorliegt.

<!-- block: sample-alert-example -->

<!-- text: related-topics -->

[Alert Dialog](alert-dialog.md)  ·  [Content Design](https://benjamindamm.github.io/arve/handbuch/wissen/content-design)  ·  [Toast](toast.md)

<!-- section: anatomy -->

## Aufbau

Titel, Folge und nächste Aktion bilden eine Einheit. Bei wenig Breite steht die Aktion unter der Erklärung. Prüfe Text, Symbol und Rahmen auf der tatsächlichen Hintergrundfläche, auch in einer hervorgehobenen Zeile.

<!-- block: sample-alert-anatomy -->

<!-- section: variants -->

## Varianten

Die neutrale Variante default eignet sich für eine ausstehende Antwort. Wähle destructive für die bestätigte Ablehnung. Bei ungewissem Ausgang zuerst den Stand prüfen. Ein zweites Absenden könnte dieselbe Arbeit doppelt ausführen.

<!-- block: sample-alert-variants -->

<!-- section: states -->

## Zustände und Interaktion

Zeige und melde zuerst, was unmittelbar verloren gehen könnte. Nenne danach die Ursache, die das Weiterarbeiten verhindert. Zeige einzelne Eingabefehler am Feld. Bündle wiederholte Verbindungsabbrüche und erhalte die Eingabe. Die Meldung bleibt bis zur Klärung. Nur die beschriftete Aktion startet einen neuen Versuch.

<!-- section: labels -->

## Beschriftung

«Änderung abgelehnt» sagt, dass der alte Name gilt. «Antwort ausstehend» lässt das Ergebnis offen. Nenne ausdrücklich, ob die Eingabe noch vorhanden ist.

<!-- section: keyboard -->

## Tastatur und Fokus

Nur die Aktion braucht einen Tabstopp. Lass den Fokus beim Auftauchen der Meldung an der Aufgabe. Auf Touchgeräten muss die beschriftete Taste auch mit eingeblendeter Tastatur erreichbar sein. Entfällt die Wiederholung nach Erfolg, führt die Probe zurück ins Feld.

<!-- section: semantics -->

## Semantik und Screenreader

Eine neue dringende Störung darf mit alert unterbrechen. Der neutrale Prüfstand verwendet status. Melde dieselbe Ursache nur einmal und verknüpfe einzelne Eingabefehler weiterhin mit ihren Feldern.

<!-- section: sources -->

## Quellen

Alert aus shadcn/ui. Meldungsrolle und Rückweg werden für den jeweiligen Ausgang gesetzt. Der Speicherdienst ist simuliert.
