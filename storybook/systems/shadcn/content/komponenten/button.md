---
id: shadcn-button
title: Button
type: component
role: page
parent: shadcn-komponenten
order: 20
pathMode: flat
summary: Eine Aktion auslösen, ihre Priorität zeigen und während der Verarbeitung Rückmeldung geben.
component: button
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/button
catalogue:
  category: write
  description: Eine Aktion auslösen, ihre Priorität zeigen und während der Verarbeitung Rückmeldung geben.
  shape: button
  keywords: Speichern Absenden Löschen Datei hochladen Upload Aktion Gefahr Download Doppeltipp
contract:
  component: button
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
implementations:
  - name: shadcn Button
    platform: web
    releaseStatus: preview
    packageName: shadcn/ui
    contexts:
      - desktop
      - mobile
    contract:
      revision: fe29eb804f0b742433f143d6b6adbe4787aac0e183fed413f46b94313af9162d
      component: button
      library: shadcn
    verification:
      scope: "Lokales Referenzbeispiel im Container geprüft: Klick, Tastaturfokus, Deaktivierung und Props über das
        Paketprotokoll. Mobile Bedienung, assistive Technologien und Contract-Konformität sind offen."
      evidence: examples/shadcn-examples + extension-packages/dev.arve.shadcn-examples/1.0.0
---

<!-- section: usage -->

## Einsatz und Grenzen

Ein Button verändert etwas oder startet einen Vorgang. Für einen Ortswechsel ist ein Link besser. Gib pro Arbeitsbereich der wichtigsten nächsten Handlung das grösste visuelle Gewicht.

<!-- section: example -->

## Beispiel

Starte «PDF vorbereiten». Der Name zeigt die laufende Arbeit. Ein zweiter Tipp startet keine zweite Anfrage. Für «Versenden» ist eine Adresse nötig.

<!-- block: sample-button-example -->

<!-- text: decision-context -->

[Button Group](button-group.md)  ·  [Toggle & Toggle Group](toggle-group.md)

<!-- section: anatomy -->

## Aufbau

Die Textgrössen xs, sm, default und lg haben im Export Mindesthöhen von 24, 28, 32 und 36 px. Die zugehörigen Symbolformen sind quadratisch. Nutze für häufiges Antippen die grössere Fläche und ausreichend Abstand zur nächsten Aktion.

<!-- block: sample-button-anatomy -->

<!-- section: variants -->

## Varianten

Nutze die gefüllte Variante für den nächsten Schritt, outline für eine gleichzeitige Alternative und secondary für eine nachgeordnete Aktion. Ghost spart Gewicht in Werkzeugleisten. Link ist die zurückhaltende Textdarstellung eines Befehls.

Lass den Einstieg «Löschen …» ruhig. Erst «Entwurf löschen» in der Rückfrage erhält die verlustreiche Gestaltung destructive.

<!-- block: decision-button -->

<!-- section: states -->

## Zustände und Interaktion

Zeige Fokus und Betätigung getrennt vom Ergebnis. Gib während der Verarbeitung einen lesbaren Status aus. Bei einem Fehler muss klar sein, ob die Anfrage wiederholt werden darf. Erkläre eine Sperre ausserhalb des Buttons.

<!-- section: labels -->

## Beschriftung

Schreibe wie im Satz. Das erste Wort, Nomen und Eigennamen beginnen gross. «Neuen Entwurf speichern» benennt das Ergebnis. Bei einem Verlust ist «Entwurf löschen» klarer als «OK». Lange Aktionen dürfen umbrechen oder untereinander stehen. Verwende ein Symbol allein nur bei bekannter Bedeutung und benenne die Aktion für Vorlesesoftware.

<!-- section: keyboard -->

## Tastatur und Fokus

Tab erreicht verfügbare Aktionen. Enter oder Leertaste lösen sie aus. Eine Rückfrage beginnt auf Abbrechen. Nach Abbruch kehrt der Fokus zum Auslöser zurück, nach Löschen zur verbleibenden Aufgabe.

<!-- section: semantics -->

## Semantik und Screenreader

Im Formular sendet nur der Abschluss eine Eingabe ab. Deaktivierte Buttons fehlen in der Tabfolge. Die laufende PDF-Aktion bleibt dagegen fokussierbar und meldet ihre Sperre. Die Anwendung verhindert weitere Aufrufe und gibt den Abschluss als Status bekannt.

<!-- section: sources -->

## Quellen

Button und AlertDialog aus shadcn/ui. Die umrandete Taste hat hier eine stärkere Kontur. Die lokale Vorschau simuliert die Wartezeit und versendet keine Datei.
