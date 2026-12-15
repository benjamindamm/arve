---
id: shadcn-laden-leer-fehler
title: Laden, leer und Fehler
type: pattern
role: page
parent: shadcn-patterns
order: 2
pathMode: flat
summary: Unterscheide, was über die Daten bekannt ist, was weiter benutzbar bleibt und welche nächste Aktion
  sicher ist.
authoringSkillMode: inherit
searchMetadata:
  guidance:
    - why: Einen offenen Speicherstand von einer bestätigten Ablehnung unterscheiden und einen sicheren nächsten
        Schritt anbieten.
      scope: rule
      section: states-unknown
      synonyms:
        - ungewisses Ergebnis
        - ungeklärtes Ergebnis
        - ungewiss
        - ungeklärt
        - unbekannt
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/laden-leer-fehler
---

<!-- text: states-examples -->

## Was zeigt die Liste beim ersten Abruf?

Zeige [den laufenden Abruf](laden-und-fortschritt.md) im betroffenen Bereich. Erst die Antwort zeigt, ob der Bestand leer ist. Lass bei einer Aktualisierung die bisherigen Daten lesbar und behalte Suchbegriff, Filter und Leseposition bei. Für Entscheidungen mit aktuellen Zahlen warte auf einen erfolgreichen Abruf. Ist das Leserecht entfallen, blende auch die bisherigen Daten aus.

<!-- block: result-history -->

<!-- block: sample-patterns-refresh -->

<!-- text: states-empty -->

## Erstellen, Kriterien ändern oder Zugriff anfragen?

Ein erfolgreich abgefragter Bestand ohne Einträge erlaubt den ersten Eintrag. Bei null Treffern helfen andere Kriterien. Fehlt nachweislich das Leserecht, nenne die zuständige Stelle oder biete eine Zugriffsanfrage an. Erneutes Laden ändert die Berechtigung nicht.

<!-- block: sample-patterns-missing -->

<!-- text: states-error -->

## Wann hilft ein neuer Versuch?

Ist die Verbindung nachweislich unterbrochen, erhalte Eingaben und warte mit dem Abruf auf eine Verbindung. Hat der Dienst einen vorübergehenden Fehler gemeldet, biete «Erneut laden» mit den bisherigen Kriterien an.

Ist die Ursache offen, genügt «Dieses Projekt ist nicht verfügbar» mit Rückweg zur Übersicht. Gib dabei keine geschützten Details preis. Beim erfolgreichen neuen Abruf oben verschwindet die Taste für den erneuten Versuch. War «Erneut laden» noch fokussiert, wechselt der Fokus zur Zahl «13 Projekte». Wer inzwischen woanders liest, bleibt dort. Eine kurze Statusmeldung bestätigt den Abruf.

<!-- text: states-unknown -->

## Und wenn es um Speichern geht?

«Alpen Nord» kann trotz ausgebliebener Bestätigung gespeichert worden sein. Bewahre den Namen, kläre den [Ausgang der Anfrage](formulare-validierung.md) und verhindere eine zweite Übermittlung. Ein Leseversuch hat andere Folgen als ein zweites Anlegen.

<!-- text: states-evidence -->

## Wenn sich Daten automatisch erneuern

Eine laufende Aktualisierung darf die Zeile unter dem Finger nicht verschieben. Ermögliche bei häufigen Änderungen «Aktualisierung pausieren» und «Fortsetzen». Zeige in der Pause den Stand und kennzeichne danach die neuen Einträge.

[Empty](../komponenten/empty.md) · [Ergebnisliste](suchen-filtern.md) · [Offene Anfrage im Projektpilot](../layout/beispiele/projektpilot.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Die Uhrzeiten, der erfolgreiche Folgeabruf und das Projektbüro sind Beispieldaten. Die Proben arbeiten ohne Netzwerk, Rechtevergabe oder automatische Aktualisierung.

[Cloudscape · Daten aktualisieren](https://cloudscape.design/patterns/general/loading-and-refreshing/) · [Carbon · Leere Zustände](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)
