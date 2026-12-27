---
id: shadcn-empty
title: Empty
type: component
role: page
parent: shadcn-komponenten
order: 128
pathMode: flat
summary: Eine leere Fläche erklären und den nächsten sinnvollen Schritt zeigen.
component: empty
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/empty
catalogue:
  category: feedback
  description: Eine leere Fläche erklären und den nächsten sinnvollen Schritt zeigen.
  shape: empty-state
  keywords: leer Nulltreffer keine Ergebnisse Suche Fehler Leerzustand Einrichtung Zugriff Treffer
contract:
  component: empty
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Empty, wenn der Grund für fehlende Inhalte bekannt ist. Während einer Abfrage braucht es einen Ladezustand. Scheitert sie, braucht es eine Fehlermeldung. Eine leere Liste behauptet sonst fälschlich, dass es keine Daten gibt.

<!-- section: example -->

## Beispiel

Füge im leeren Dokumentbereich die erste Beispieldatei hinzu. Entferne sie wieder. Die Meldung bezieht sich nur auf diese Sammlung. Der Rest der Seite bleibt benutzbar.

<!-- block: sample-empty-example -->

<!-- text: decision-context -->

[Skeleton](skeleton.md)  ·  [Spinner](spinner.md)  ·  [Alert](alert.md)

<!-- section: anatomy -->

## Aufbau

Beschränke den Hinweis auf die betroffene Fläche. Ein knapper Titel erklärt den Zustand, ein Satz nennt den Grund. Eine konkrete Aktion genügt. Ein Symbol kann die Art der Sammlung verdeutlichen.

<!-- section: variants -->

## Varianten

Beim ersten Besuch hilft Anlegen. Bei null Treffern hilft das Entfernen eines Filters. Fehlen Rechte, nenne die zuständige Stelle. Ohne verbundene Quelle muss zuerst die Einrichtung abgeschlossen werden.

<!-- block: decision-empty -->

<!-- section: states -->

## Zustände und Interaktion

«Zeitraum zurücksetzen» bringt den Septemberbeleg zurück. Eine Zugriffsanfrage bestätigt erst den Eingang. Die Verbindung zum Konto ermöglicht den Import. Vermeide ein voreiliges Erfolgsversprechen.

<!-- section: labels -->

## Beschriftung

«Keine Treffer» bezieht sich auf die Suche. «Noch keine Dokumente» beschreibt die Sammlung. «Kein Zugriff» vermeidet eine Aussage über deren Inhalt.

<!-- section: keyboard -->

## Tastatur und Fokus

Nur die nächste Aktion braucht einen Tabstopp. Nach dem Hinzufügen führt der Fokus zu «Entfernen · Jahresbericht.pdf», nach dem Entfernen zum erneuten Hinzufügen. Auf Touchgeräten löst der beschriftete Button die Aktion aus. Ein Tipp auf die leere Fläche darf keine Datei hinzufügen.

<!-- section: semantics -->

## Semantik und Screenreader

Melde bei einer laufend gefilterten Liste den veränderten Ergebnisstand, ohne den Fokus aus dem Suchfeld zu ziehen. Ersetzt eine Aktion die leere Fläche, muss ihr Ergebnis erreichbar sein.

<!-- section: sources -->

## Quellen

Empty aus shadcn/ui. Die Beispiele ändern nur ihre eigene Anzeige. Es wird keine Datei hochgeladen und keine Anfrage verschickt.
