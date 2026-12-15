---
id: shadcn-table
title: Table
type: component
role: page
parent: shadcn-komponenten
order: 155
pathMode: flat
summary: Werte entlang derselben Spalten vergleichen und die zugehörige Zeile auch beim Scrollen erkennen.
component: table
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/table
catalogue:
  category: data
  description: Werte entlang derselben Spalten vergleichen und die zugehörige Zeile auch beim Scrollen erkennen.
  shape: table
  keywords: Zahlung Zahlungen Übersicht Tabelle Vergleich Zahlen Zeilenkopf Spaltenkopf
contract:
  component: table
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Table für überschaubare Daten mit gemeinsamen Merkmalen. Zeige kurze Details direkt unter der Zeile, umfangreiche Inhalte auf einer eigenen Seite. Für aufklappbare Zeilen, Filter und Sammelaktionen eignet sich Data Table. Unterscheiden sich die Angaben je Objekt stark, ist eine Liste oft lesbarer.

<!-- section: example -->

## Beispiel

Welcher Raum wurde am längsten genutzt? Vergleiche die Stunden in einer Spalte. Das Atelier belegt 10 der insgesamt 24 Stunden. Die Geldbeträge bilden eine getrennte Summe.

<!-- block: sample-table-example -->

<!-- text: decision-context -->

[Card](card.md)  ·  [Data Table](data-table.md)

<!-- section: anatomy -->

## Aufbau

Der Titel vor der ersten Zelle nennt Gegenstand und Zeitraum. Setze die Einheit in den Spaltenkopf. Richte Texte am Zeilenanfang und Zahlen am Ende aus. Nutze gleich breite Ziffern und eine Fusszeile nur für sinnvolle Summen.

<!-- section: variants -->

## Varianten

«Kosten in CHF» gehört über Budget und Bezahlt. Bei wenig Platz bleibt die Einheit hier mit dem Titel ausserhalb des beweglichen Ausschnitts. Der Name steht links fest. Nach dem Wischen rastet der Ausschnitt an einer ganzen Spalte ein.

<!-- block: decision-table -->

<!-- section: states -->

## Zustände und Interaktion

Lass beim seitlichen Scrollen links den Projektnamen stehen. Bei grosser Schrift passen «Bezahlt» und «Leitung» eventuell nur nacheinander ins Bild. So lassen sich die 250 CHF und Alex weiterhin Garten zuordnen. Zeige die wichtigsten Spalten zuerst und lass Beträge vollständig.

<!-- section: labels -->

## Beschriftung

«Budget» und «Bezahlt» beantworten unterschiedliche Fragen. Halte Gruppenbezeichnung und Einheit auch bei schmaler Darstellung erkennbar. Ein leerer Wert benötigt eine eindeutige Erklärung, falls er mit null verwechselt werden könnte.

<!-- section: keyboard -->

## Tastatur und Fokus

Lesbare Zellen brauchen keine eigenen Tabstopps. Bei Überlauf erhält der Ausschnitt einen Fokus und lässt sich mit Pfeilen seitlich bewegen. Ein Wischen im Tabellenbereich darf die ganze Seite nicht seitlich verschieben.

<!-- section: semantics -->

## Semantik und Screenreader

Nutze eine Tabellenbeschriftung, Spalten- und Zeilenüberschriften. Bei mehreren Ebenen ordne etwa den Betrag 250 den Köpfen «Garten», «Kosten in CHF» und «Bezahlt» zu. So bleibt der Bezug auch beim spaltenweisen Lesen erhalten.

<!-- section: sources -->

## Quellen

Table von shadcn/ui. Das Beispiel ergänzt den feststehenden Projektnamen, die mehrstufige Zuordnung und den Tastaturzugang zum überbreiten Ausschnitt.
