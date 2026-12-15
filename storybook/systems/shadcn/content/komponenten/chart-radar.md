---
id: shadcn-chart-radar
title: Chart Radar
type: component
role: page
parent: shadcn-komponenten
order: 166
pathMode: flat
summary: Ein Profil auf gleich skalierten Achsen lesen und eine ausstehende Beurteilung kenntlich machen.
component: chart-radar
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/chart-radar
catalogue:
  category: data
  description: Ein Profil auf gleich skalierten Achsen lesen und eine ausstehende Beurteilung kenntlich machen.
  shape: chart
  keywords: Diagramm Statistik Profil Netzdiagramm Spinnennetz Radar Kriterium
contract:
  component: chart-radar
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze das Netz für mehrere Kriterien mit derselben Skala und derselben Richtung. Ein hoher Wert muss überall dasselbe bedeuten. Für einen zeitlichen Verlauf ist eine Linie geeigneter, für eine genaue Rangfolge sind es Balken.

<!-- section: example -->

## Beispiel

Bei welchem Kriterium besteht der grösste Abstand zu fünf Punkten? Lies vom Zentrum nach aussen. Für die Suche sind fünf Punkte vergeben, für den Kontaktweg zwei. Die Fläche ergibt keine Gesamtnote.

<!-- block: sample-chart-radar-example -->

<!-- text: related-topics -->

[Chart Line](chart-line.md)  ·  [Chart Bar](chart-bar.md)  ·  [Zugänglichkeit](../datenvisualisierung/zugaenglichkeit.md)

<!-- section: anatomy -->

## Aufbau

Alle fünf Speichen reichen von null im Zentrum bis fünf am Rand. Beginne immer beim selben Kriterium. Ein Umordnen verändert die Silhouette, auch wenn alle Bewertungen gleich bleiben.

<!-- section: variants -->

## Varianten

Bei einem zweiten Profil behältst du Reihenfolge, Richtung und Maximalwert bei. Vergleiche höchstens so viele Umrisse, wie sich eindeutig verfolgen lassen. Verdeckt eine Fläche die andere, stelle zwei gleich grosse Netze mit identischen Achsen nebeneinander.

<!-- section: states -->

## Zustände und Interaktion

Fehlt die Bewertung für Kontakt, bleibt die Speiche beschriftet. Zeige die vier erhobenen Werte als einzelne Punkte und lass den Umriss offen. Eine echte Null läge in der Mitte. Verbinde die Punkte erst nach vollständiger Erhebung.

<!-- block: sample-chart-radar-states -->

<!-- section: labels -->

## Beschriftung

Kurze Kriterien stehen direkt an den Speichen. «Punkte von 5» macht den Massstab in der Tabelle verständlich. Unterscheide die Beurteilung im November vom Stand am 2. Dezember.

<!-- section: keyboard -->

## Tastatur und Fokus

Mit Tab erreichst du das Netz. Pfeil rechts wechselt von Einstieg mit vier zu Suche mit fünf Punkten. Pfeil links geht zurück, Escape schliesst den Hinweis. Die Kriterien bleiben beim Wechsel an ihrem Ort. Tippe auf eine Speiche für den Wert und zum Schliessen in die Tabelle.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne das beurteilte Angebot und das auffällige Kriterium. In der Wertetabelle steht bei Kontakt ausdrücklich «Nicht erhoben». So ist die Lücke auch ohne Zeigen oder Tippen auf eine Speiche erkennbar.

<!-- section: sources -->

## Quellen

Die Probe verwendet RadarChart im shadcn-Rahmen. Kursportal, fünf Kriterien und Punkteskala sind ein lokales Beispiel für ein Profil. Der Höchstwert fünf ist keine Vorgabe der Bibliothek.
