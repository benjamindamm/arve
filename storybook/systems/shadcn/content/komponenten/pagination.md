---
id: shadcn-pagination
title: Pagination
type: component
role: page
parent: shadcn-komponenten
order: 142
pathMode: flat
summary: Eine lange Ergebnisliste in verlässlichen Schritten durchgehen und nach Änderungen am richtigen Ort bleiben.
component: pagination
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/pagination
catalogue:
  category: navigate
  description: Eine lange Ergebnisliste in verlässlichen Schritten durchgehen und nach Änderungen am richtigen
    Ort bleiben.
  shape: pages
  keywords: Navigation blättern Tabelle Datensätze Blättern Ergebnisse Seitenwechsel
contract:
  component: pagination
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Pagination eignet sich, wenn Personen bestimmte Abschnitte wiederfinden und zu früheren Treffern zurückkehren müssen. Tabs gliedern unterschiedliche Inhalte. Seitenzahlen zerlegen dagegen dieselbe sortierte Liste.

<!-- section: example -->

## Beispiel

Entferne «Wiese» auf der dritten Seite. Die letzte gültige Seite zeigt nun die Projekte 3 und 4 in Bern. Wechsle zur ersten Seite und öffne den alten Link zu Seite 3.

<!-- block: sample-pagination-example -->

<!-- text: decision-context -->

[Tabs](tabs.md)  ·  [Suchen und Filtern](../patterns/suchen-filtern.md)

<!-- section: anatomy -->

## Aufbau

Halte Ergebnisbereich, Gesamtzahl und aktuelle Seite synchron. Die Navigation steht direkt nach der Liste. Reserviere für die Pfeile und jede Nummer eigene Trefferflächen. Bei wenig Platz dürfen die Nachbarpfeile ohne sichtbaren Text auskommen.

<!-- section: variants -->

## Varianten

Bei 27 Seiten genügen Anfang, Ende, aktuelle Seite und direkte Nachbarn. Die drei Proben zeigen Anfang, Mitte und Schluss. Auf schmaler Fläche führen Pfeile zur vorigen und nächsten Seite. Lass den Fingern genug Platz und halte die Tippziele beim Wechsel an derselben Stelle. Die Punkte markieren eine Lücke und öffnen in diesem Fall keine weitere Auswahl.

<!-- block: decision-pagination -->

<!-- section: states -->

## Zustände und Interaktion

Bei einem ungültig gewordenen Link führe zur letzten gültigen Seite und erkläre den Wechsel. Bewahre Filter und Sortierung. Setzt die Person selbst einen neuen Filter, beginne bei Seite 1. Bei null Treffern entfällt die Navigation.

<!-- section: labels -->

## Beschriftung

«3–4 von 4 Projekten» nennt die Einträge, «Seite 2» den Navigationsschritt. Behalte den aktiven Filter «Bern» auch nach der Korrektur sichtbar.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht die Seitenaktionen. Enter oder Leertaste aktivieren die Nummer dieser Vorlage. Nach einem Wechsel setzt die Probe den Fokus an die Überschrift der Ergebnisse. Beim Entfernen des letzten Treffers darf er nicht auf einem entfallenen Element landen.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne den Bereich «Projektseiten». Kennzeichne den aktuellen Schritt mit aria-current. Die Vorlage gibt die Seitenaktionen als Buttons aus. Die Auslassungen sind stumm. Setze für echte Ergebnislisten eine wiederaufrufbare Adresse mit Filter und Seite.

<!-- section: sources -->

## Quellen

Pagination aus shadcn/ui. Je zwei Ergebnisse pro Seite und die Behandlung des alten Links sind lokale Regeln. Die Korrektur des alten Links gilt im laufenden Beispiel. Neuladen setzt den Bestand zurück.
