---
id: shadcn-badge
title: Badge
type: component
role: page
parent: shadcn-komponenten
order: 110
pathMode: flat
summary: Einen Status oder eine Anzahl direkt dem richtigen Eintrag zuordnen.
component: badge
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/badge
catalogue:
  category: data
  description: Einen Status oder eine Anzahl direkt dem richtigen Eintrag zuordnen.
  shape: content
  keywords: Status Markierung Etikett Zähler Anzahl
contract:
  component: badge
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Badge eignet sich für eine knappe Einordnung. Braucht eine Ablehnung eine Begründung oder eine Korrektur, zeige diese beim Dokument. Zum Ändern des Status dient eine eigene Aktion.

<!-- section: example -->

## Beispiel

Welches Dokument wartet auf eine Entscheidung? «In Prüfung» lenkt den Blick auf den Budgetplan. Das freigegebene Protokoll erhält weniger Gewicht.

<!-- block: sample-badge-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Checkbox](checkbox.md)  ·  [Alert](alert.md)

<!-- section: anatomy -->

## Aufbau

Die Referenz reserviert mindestens 22 px Höhe und hält den Text in einer Zeile. Lasse bei knapper Breite das Badge mit seinem Bezug in die nächste Zeile rücken. Vermeide abgeschnittene Statuswörter.

<!-- section: variants -->

## Varianten

Gewichte mit default den wichtigen und mit secondary den ruhigen Status. outline trennt einen Zähler vom Titel. destructive bleibt einer wirklichen Störung wie «Abgelehnt» vorbehalten. ghost und link sind optisch zurückhaltend. «Dokumente» ordnet ein, «Zum Jahresbericht» führt tatsächlich zum Eintrag.

<!-- block: sample-badge-variants -->

<!-- section: states -->

## Zustände und Interaktion

Zeige null bei einer Vollständigkeitsprüfung. Eine Benachrichtigung ohne neue Einträge braucht keinen Zähler. Bei «99+» muss der genaue Wert weiterhin zugänglich sein.

<!-- section: labels -->

## Beschriftung

Ein Status antwortet auf «In welchem Zustand?», ein Zähler auf «Wie viele?». Zeige die zugehörige Einheit im Kontext, etwa «1 offene Anfrage» oder «12 offene Anfragen».

<!-- section: keyboard -->

## Tastatur und Fokus

Reine Angaben haben keinen Tabstopp. Wird darüber eine Liste geöffnet, gehört das Ziel auf eine ausreichend grosse beschriftete Fläche. Der kleine Zähler allein ist ungeeignet zum Antippen.

<!-- section: semantics -->

## Semantik und Screenreader

Ordne das Statuswort dem jeweiligen Titel zu. Ein Symbol für denselben Zustand bleibt stumm. Fasse Hintergrundänderungen eines Zählers zusammen und melde nur für die aktuelle Arbeit relevante Änderungen.

<!-- section: sources -->

## Quellen

Badge aus shadcn/ui. Die Referenz enthält die Darstellungsvarianten. Die Zählgrenze ist ein Vorschlag für enge Flächen. Beim abgelehnten Beleg verstärkt die Probe den Textkontrast.
