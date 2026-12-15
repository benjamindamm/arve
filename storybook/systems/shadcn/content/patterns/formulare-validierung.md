---
id: shadcn-formulare-validierung
title: Formulare und Validierung
type: pattern
role: page
parent: shadcn-patterns
order: 0
pathMode: flat
summary: Plane vor dem ersten Feld, was nach dem Absenden passiert und wie sich ein Fehler ohne erneute
  Eingabe beheben lässt.
authoringSkillMode: inherit
searchMetadata:
  guidance:
    - why: Kurze Aufgaben zusammenhalten, bei mehreren Schritten die Eingaben auf dem Rückweg erhalten.
      scope: rule
      section: goals
      synonyms:
        - Zusammenfassung
        - Schritte
        - Angaben prüfen
    - why: Nach dem Verlassen eines Formulars den Ausgang der Anfrage klären, bevor dieselben Angaben erneut
        übermittelt werden.
      scope: rule
      section: forms-history-20
      synonyms:
        - ungewisses Ergebnis
        - ungeklärtes Ergebnis
        - ungewiss
        - ungeklärt
        - unbekannt
        - Formular neu laden
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/formulare-validierung
---

<!-- block: result-history -->

<!-- text: goals -->

## Wie viel passt in einen Schritt?

Halte kurze Aufgaben zusammen. Trenne lange Formulare nach [inhaltlichen Gruppen](../layout/content-layouts/form-layout.md) und erhalte die Angaben beim Zurückgehen. Wirkt eine Einstellung sofort, kennzeichne das am Feld. Dann braucht es keinen zusätzlichen Versand.

<!-- text: fields -->

## Was muss ich vor der Eingabe wissen?

In der folgenden Kontaktanfrage geht es um Name und E-Mail-Adresse. Zeige den Feldnamen dauerhaft und schreibe «erforderlich» oder «freiwillig» direkt dazu. Hilfen stehen beim Feld. Entferne bei Name und Adresse Leerzeichen am Anfang und am Ende. Ein leeres Ergebnis gilt als fehlende Eingabe. Prüfe das E-Mail-Format und verlange hier zusätzlich einen Domainnamen mit Punkt, etwa alex@example.org.

<!-- block: sample-patterns-inquiry -->

<!-- text: validation -->

## Wann und wo korrigieren?

Prüfe hier zuerst beim Absenden. Zeige die Korrektur am Feld und verknüpfe beides für Vorlesesoftware. Prüfe beanstandete Felder nach der Korrektur beim Verlassen oder beim erneuten Senden. Lehnt der Dienst die ganze Anfrage ab, erkläre den Grund am Formular. Bleiben die Angaben gültig, behalte sie bei und ermögliche nach eindeutigem Fehlschlag einen neuen Versuch.

Bei zwei Fehlern führt der Fokus zur Übersicht. Ein Tipp oder Enter auf eine Meldung bringt mich zum Feld. Bei einem Fehler geht es direkt dorthin. Während der Übermittlung und nach dem Eingang erhält die jeweilige Rückmeldung den Fokus.

<!-- text: forms-history-20 -->

## Was bleibt nach Abbruch oder Neuladen?

Schütze ungespeicherte Änderungen beim [Abbrechen](../layout/page-types/create-edit.md). War die Anfrage schon unterwegs, kann sie nach Verlassen der Seite weiterlaufen. Der [Projektpilot](../layout/beispiele/projektpilot.md) zeigt, wie eine offene Anfrage bei der Rückkehr erkennbar bleibt.

Nach einem vollständigen Neuladen lässt sich eine Ablehnung nur wieder anzeigen, wenn der Dienst sie der richtigen Anfrage und Person zuordnen kann. Zeige dann Nummer, Zeitpunkt, Grund und den Weg zur Korrektur. Stelle nur tatsächlich erhaltene Angaben wieder her. Ohne verlässlichen Nachweis bleibt der Ausgang offen. Biete eine Statusabfrage oder eine Anlaufstelle mit der Vorgangsnummer an.

<!-- text: connections -->

## Passende Bausteine

[Input](../komponenten/input.md) · [Textarea](../komponenten/textarea.md) · [Field](../komponenten/field.md) · [Prüfen und Entscheiden](../layout/page-types/review-decision.md) · [Fehler nach dem Speichern](laden-leer-fehler.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Die Kontaktanfrage prüft das Format lokal. Sie verschickt keine Nachricht und belegt weder Zustellung noch dauerhafte Speicherung. Die Antwortfrist und der Prüfzeitpunkt sind Entscheidungen für diese Probe.

[WAI · Hinweise am Feld](https://www.w3.org/WAI/tutorials/forms/instructions/) · [WAI · Eingaben prüfen](https://www.w3.org/WAI/tutorials/forms/validation/) · [WAI · Rückmeldungen](https://www.w3.org/WAI/tutorials/forms/notifications/) · [GOV.UK · Fehler beheben](https://design-system.service.gov.uk/patterns/validation/)
