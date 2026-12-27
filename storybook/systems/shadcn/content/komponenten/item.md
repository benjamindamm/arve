---
id: shadcn-item
title: Item
type: component
role: page
parent: shadcn-komponenten
order: 133
pathMode: flat
summary: Gleichartige Einträge anhand weniger Angaben erkennen und gezielt öffnen.
component: item
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/item
catalogue:
  category: data
  description: Gleichartige Einträge anhand weniger Angaben erkennen und gezielt öffnen.
  shape: list-item
  keywords: Liste Übersicht Inhalt Listenzeile Dateieintrag Metadaten
contract:
  component: item
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Verwende Item für eine Zeile mit einem Hauptmerkmal und wenigen Zusätzen. Für ausführlichere Inhalte passt eine Card. Für den direkten Vergleich mehrerer Zahlen sind ausgerichtete Tabellenspalten hilfreicher.

<!-- section: example -->

## Beispiel

Öffne den Bericht von 2024 und merke ihn vor. Der Auszug bleibt geöffnet. Der Jahresbezug muss vor dem Öffnen erkennbar bleiben, auch wenn nur eine schmale Zeile zur Verfügung steht.

<!-- block: sample-item-example -->

<!-- text: related-topics -->

[Card](card.md)  ·  [Table](table.md)

<!-- section: anatomy -->

## Aufbau

Beginne mit dem unterscheidenden Titel. Bei Platzmangel haben «Jahresbericht 2024» und die Aktion Vorrang vor Symbol und Seitenzahl. Setze die Angaben untereinander, bevor das Jahr verschwindet.

<!-- section: variants -->

## Varianten

In einer Folge zusammengehöriger Zeilen reicht default. outline grenzt einen einzelnen Eintrag ab, muted hebt ihn über die Fläche ab. sm und xs verdichten die Abstände. Prüfe besonders bei diesen Grössen die Trefferflächen.

<!-- block: sample-item-variants -->

<!-- section: states -->

## Zustände und Interaktion

Die Probe öffnet einen kurzen Auszug im selben Bereich. Soll die gesamte Zeile zu einer Datei führen, verwende einen Link. Eine Nebenaktion braucht dann ein separates Ziel ausserhalb des Links.

<!-- section: labels -->

## Beschriftung

Stabile Angaben wie Geschäftsjahr und Dateityp erleichtern das Wiederfinden. Bei Aktualisierungen am selben Tag hilft die Uhrzeit. Ergänze bei längeren Zeiträumen Datum und gegebenenfalls Jahr.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Tab erreichst du «Öffnen». Enter oder Leertaste öffnen den Auszug. Die Taste heisst jetzt «Schliessen» und behält den Fokus auch nach dem Schliessen. «Merken» hat ein eigenes Tippziel. Es wechselt zu «Gemerkt», ohne den Auszug zu verändern.

<!-- section: semantics -->

## Semantik und Screenreader

Ergänze «Öffnen» um den Namen des Berichts und melde den Öffnungszustand. Ein rein dekoratives Dateisymbol braucht keine zweite Ansage. Bei einer Sammlung soll die Anzahl der Einträge erkennbar sein.

<!-- section: sources -->

## Quellen

Item von shadcn/ui. Die kurzen Auszüge sind lokal in der jeweiligen Zeile hinterlegt.
