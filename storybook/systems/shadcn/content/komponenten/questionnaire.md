---
id: shadcn-questionnaire
title: Questionnaire
type: component
role: page
parent: shadcn-komponenten
order: 145
pathMode: flat
summary: Eine Folge zusammenhängender Fragen beantworten, prüfen und gezielt ändern.
component: questionnaire
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/questionnaire
catalogue:
  category: write
  description: Eine Folge zusammenhängender Fragen beantworten, prüfen und gezielt ändern.
  shape: questions
  keywords: Formular Umfrage Fragen Abhängigkeit überspringen
contract:
  component: questionnaire
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Questionnaire für eine überschaubare Folge, wenn eine Antwort die nächste Frage vorbereitet. Sollen mehrere Eingaben gleichzeitig vergleichbar sein, ist ein gemeinsames Formular geeigneter.

<!-- section: example -->

## Beispiel

Wähle den Monatsbericht. Gehe von der zweiten Frage zurück, ändere auf Quartalsbericht und überspringe die freiwilligen Zusätze. Probiere «lea@example.ch». Beim Ändern der Adresse verschwindet die Vorschau. Die Angaben bleiben bis zum Neuladen im Beispiel. Es wird nichts versandt.

<!-- block: sample-questionnaire-example -->

<!-- text: related-topics -->

[Radio Group](radio-group.md)  ·  [Field](field.md)  ·  [Input](input.md)

<!-- section: anatomy -->

## Aufbau

Zeige aktuelle Frage, mögliche Antworten und den Weg zurück zusammen. Bei fester Reihenfolge hilft «Frage 2 von 3». Bei Verzweigungen nenne den aktuellen Abschnitt, solange die verbleibende Anzahl noch offen ist.

<!-- section: variants -->

## Varianten

Eine Wahl ist exklusiv, mehrere Zusätze lassen sich kombinieren. Wird der Versand abgewählt, verschwindet die Empfängeradresse aus der Vorschau. Die unabhängige Risikowahl bleibt erhalten.

<!-- block: sample-questionnaire-variants -->

<!-- section: states -->

## Zustände und Interaktion

Bei den freiwilligen Zusätzen führt «Weiter» nur mit einer Auswahl zur nächsten Frage. «Überspringen» lässt die Zusätze weg. Bleibt die Adresse leer oder fehlt das @, führt der Fehler zum Feld zurück. Verwirf nach einer Korrektur nur abhängige Ergebnisse. Die frühere Berichtswahl bleibt erhalten.

<!-- section: labels -->

## Beschriftung

Formuliere eine Frage je Schritt. Benenne den Abschluss «Vorschau erstellen». Ein Tipp auf «Überspringen» darf keine Pflichtangabe umgehen.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab führt durch Antworten und Aktionen. Pfeile wechseln die Auswahl. Im Adressfeld prüft Enter auch eine leere Eingabe. Lass «Zurück» und «Weiter» über der Bildschirmtastatur erreichbar und führe beim Wechsel zur neuen Frage.

<!-- section: semantics -->

## Semantik und Screenreader

Verknüpfe die Antworten mit der Frage. Zeige den Fortschritt als Text. Wer zur fehlerhaften Eingabe zurückkehrt, braucht dort den konkreten Korrekturhinweis. Verknüpfe ihn direkt mit dem Feld. Sende eine ausgeblendete Adresse nicht mit.

<!-- section: sources -->

## Quellen

Questionnaire aus shadcn/ui. Die Probe verstärkt die Kontur der leeren Wahlkreise und des E-Mail-Felds. Die Adressprüfung, Enter im leeren Feld und das Ausblenden der Empfängeradresse sind lokale Regeln.
