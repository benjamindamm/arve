---
id: shadcn-chart-line
title: Chart Line
type: component
role: page
parent: shadcn-komponenten
order: 164
pathMode: flat
summary: Zeitliche Veränderungen ablesen, Jahreswechsel markieren und fehlende Messungen offen lassen.
component: chart-line
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-line
catalogue:
  category: data
  description: Zeitliche Veränderungen ablesen, Jahreswechsel markieren und fehlende Messungen offen lassen.
  shape: line-plot
  keywords: Diagramm Statistik Zeit Verlauf Liniendiagramm Zeitachse Steigung Datenlücke Jahreswechsel
contract:
  component: chart-line
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze die Linie, wenn Richtung und Veränderung zwischen Zeitpunkten interessieren. Für den Höhenvergleich einzelner Monatssummen sind Balken präziser. Eine Linie zwischen ungeordneten Kategorien würde eine Reihenfolge erfinden.

<!-- section: example -->

## Beispiel

Vergleiche die Steigung nach dem April mit der letzten Strecke. Bis Mai kommen 136 Besuche hinzu, bis Juni nur noch fünf. Der gleich grosse Abstand zwischen Monaten macht den Unterschied sichtbar.

<!-- block: sample-chart-line-example -->

<!-- text: decision-context -->

[Chart Bar](chart-bar.md)  ·  [Chart Area](chart-area.md)  ·  [Beschriftung, Achsen und Legenden](../datenvisualisierung/beschriftung-achsen-legenden.md)

<!-- section: anatomy -->

## Aufbau

Ein Punkt steht für eine Beobachtung. Die Strecke dazwischen zeigt die Richtung. Verteile unregelmässige Messungen auf einer echten Zeitachse. Markiere bei wechselnden Vorzeichen die Nulllinie und gib negative Zahlen mit Vorzeichen aus.

<!-- section: variants -->

## Varianten

Ziehe am Januar eine feine Trennlinie und schreibe das Jahr dazu. Beginne Vorhersagen am letzten bekannten Punkt mit gestrichelter Linie und dem Wort «Prognose». Eine geglättete Kurve kann Wendepunkte vortäuschen, die niemand gemessen hat.

<!-- section: states -->

## Zustände und Interaktion

Im Januar 2026 endet die erste Strecke bei 237. Im Februar und März wurde nicht gemessen. Lass die Verbindung offen und setze im April bei 209 neu an. Der Vergleich beider Werte belegt keinen stetigen Rückgang in der Zwischenzeit.

<!-- block: decision-chart-line -->

<!-- section: labels -->

## Beschriftung

Nenne Monat und Jahr an den Grenzen des Zeitraums. In der zweiten Probe ist Mai 2026 der letzte gemessene Monat. Der Stand vom 1. Juni bezeichnet die Aktualisierung. Nenne bei Messungen innerhalb eines Tages auch Uhrzeit und Zeitzone.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab setzt den Fokus auf die Grafik. Pfeil rechts wechselt vom Januar mit 186 zum Februar mit 305 Besuchen. Mit Pfeil links kehrst du zurück. Escape entfernt den Hinweis, der Fokus bleibt auf der Grafik. Ein Tipp an der Linie zeigt den Messwert. Ein Tipp in die Tabelle schliesst den Hinweis.

<!-- section: semantics -->

## Semantik und Screenreader

Fasse den Verlauf in einem Satz zusammen. Nach der Grafik folgt die Tabelle «Besuche vor und nach dem Jahreswechsel» mit allen Monaten. So bleiben auch Pausen ohne Treffer auf einem kleinen Punkt ablesbar.

<!-- section: sources -->

## Quellen

Die erste Reihe nutzt die sechs Werte aus dem shadcn-Linienbeispiel. Gerade Verbindungen, das sichtbare Jahr und die unterbrochene Reihe sind redaktionelle Entscheidungen für diese Probe.
