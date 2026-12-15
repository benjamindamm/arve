---
id: shadcn-datenvisualisierung-zugaenglichkeit
title: Zugänglichkeit
type: guide
role: page
parent: shadcn-datenvisualisierung
order: 5
pathMode: ancestry
summary: Beschreibe, was sich verändert hat. Stelle die Zahlen zum Nachschlagen bereit und aktualisiere beides
  mit jedem Filter.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/datenvisualisierung/zugaenglichkeit
---

<!-- text: data-viz-guide -->

## Welche Aussage bleibt nach dem Filtern?

Blende den März aus. Was kannst du über die Entwicklung mit den beiden verbleibenden Beträgen noch belegen?

<!-- block: sample-dataviz-amounts -->

<!-- text: dv-access -->

## Was bekomme ich ohne die Grafik?

Der kurze Satz erklärt die Entwicklung. Der Link zur Tabelle führt zum passenden Monat und Betrag. Beides sollte schon bei der ersten Darstellung auffindbar sein. Bleibt der Fokus beim Filtern auf dem Auslöser, kann eine Statusmeldung die neue Aussage vorlesen.

Die Linie ist hier rein visuell. Sie hat keinen Tabstopp. Bei einer [bedienbaren Grafik](interaktion-und-kleine-ansichten.md) genügt ein Einstieg für die Messwerte. Erkläre dann die Bewegung innerhalb der Grafik und einen Weg hinaus.

<!-- text: dv-state-check -->

## Was passiert bei einer Störung?

Zeige beim ersten Laden, worauf man wartet, auch ohne Animation. Melde einen fehlgeschlagenen Abruf mit dem Datum des letzten verlässlichen Stands. Bei einem leeren Filterergebnis hilft «Filter zurücksetzen». Gibt es noch keine Daten, nenne die Voraussetzung für den ersten Wert. Lass eine einzelne Messlücke offen.

<!-- text: dv-check-scope -->

## Was prüfe ich vor der Übergabe?

Rufe bei den [Lieferungen zum Jahreswechsel](interaktion-und-kleine-ansichten.md) einen Messwert mit Tastatur und per Tipp auf. Bleiben Name, Fokus und Auswahl erkennbar? Prüfe bei grosser Schrift, in Graustufen und bei Farbsehschwächen, ob sich Nachbarflächen und Linien noch unterscheiden. Textkontrast allein genügt dafür nicht.

Lies Titel, Zeitraum, Einheit und entscheidende Werte ohne Farbe und nach jeder Filteränderung. Prüfe die [Palette](chart-paletten.md) auf der tatsächlichen Fläche. Halte fest, welche Daten, Ansichten und Eingabemöglichkeiten du geprüft hast. [Prüfplan für Barrierefreiheit](https://benjamindamm.github.io/arve/handbuch/wissen/barrierefreiheit).

<!-- text: dv-evidence -->

## Geltung und Quellen

Die Probe berechnet Titel, Zusammenfassung und Zeilen aus der gewählten Monatsauswahl. Sie ist kein allgemeiner Nachweis für Diagramme oder Hilfsmittel.

[WAI · Komplexe Grafiken](https://www.w3.org/WAI/tutorials/images/complex/) · [USWDS · Datenvisualisierung](https://designsystem.digital.gov/components/data-visualizations/) · [Cloudscape · Neue Daten laden](https://cloudscape.design/patterns/general/loading-and-refreshing/)
