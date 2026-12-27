---
id: shadcn-native-select
title: Native Select
type: component
role: page
parent: shadcn-komponenten
order: 140
pathMode: flat
summary: Eine kurze feste Liste mit der Auswahloberfläche des Geräts anbieten.
component: native-select
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/native-select
catalogue:
  category: choose
  description: Eine kurze feste Liste mit der Auswahloberfläche des Geräts anbieten.
  shape: compact-select
  keywords: Land Länder Standort Auswahl auswählen Dropdown nativ Browser Systemdialog Region Mobilgerät Auswahlliste
contract:
  component: native-select
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Mit Native Select bleibt die vertraute mobile Auswahl des Geräts erhalten. Verwende die kompakte Grösse nur bei genügend Platz zum Antippen. Für gut vergleichbare kurze Antworten nutze Radio Group. Für viele ähnliche Orte mit einer Suche passt Combobox.

<!-- section: example -->

## Beispiel

Wähle eine verfügbare Region. Die erste Probe geht von einer bereits gespeicherten Region aus. Deutschland bleibt sichtbar und ist derzeit gesperrt.

<!-- block: sample-native-select-example -->

<!-- text: related-topics -->

[Select](select.md)  ·  [Combobox](combobox.md)  ·  [Radio Group](radio-group.md)

<!-- section: anatomy -->

## Aufbau

Zeige den Feldnamen, einen lesbaren Wert und den Pfeil als gemeinsame Fläche. Der Hinweis zur Verfügbarkeit steht ausserhalb, damit er bei geschlossener Liste zugänglich bleibt.

<!-- section: variants -->

## Varianten

Ohne bekannte Region beginnt die Pflichtfrage mit «Region wählen». Eine willkürliche Vorbelegung kann eine unbeabsichtigte Angabe erzeugen. Für eine Mehrfachwahl sind einzelne Checkboxen in der Regel leichter zu ändern und vollständig abzulesen.

<!-- block: sample-native-select-variants -->

<!-- section: states -->

## Zustände und Interaktion

Der Tipp öffnet die geräteeigene Auswahl. Prüfe die Gültigkeit beim Bestätigen. Eine leere Wahl erhält eine Korrektur am Feld. Bewahre alle anderen Angaben und öffne den Systemdialog nur auf Wunsch.

<!-- section: labels -->

## Beschriftung

Verwende verständliche Gruppennamen wie «Europa» und eindeutige Namen für die Regionen. Eine nicht verfügbare Option braucht eine sichtbare Erklärung.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht das Feld. Öffnen, Anfangsbuchstaben und Pfeile folgen der Plattform. Prüfe auf den Zielgeräten, wann ein Wert übernommen wird. Verlasse dich beim Abbrechen nicht auf eine überall gleiche Wirkung von Escape.

<!-- section: semantics -->

## Semantik und Screenreader

Das native select ist mit seinem Label verbunden. Die leere Option hat keinen gültigen Wert. Verknüpfe die Meldung mit dem Feld und führe bei einem gescheiterten Versuch den Fokus dorthin.

<!-- section: sources -->

## Quellen

NativeSelect von shadcn/ui. Der Browser und das Betriebssystem zeichnen die geöffnete Auswahl.
