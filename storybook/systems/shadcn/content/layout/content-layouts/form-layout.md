---
id: shadcn-form-layout
title: Formularfelder und Gruppen
type: layout
role: page
parent: shadcn-content-layouts
order: 20
pathMode: ancestry
summary: Gib eigenständigen Feldern eigene Beschriftungen. Bei Antworten auf dieselbe Frage gehört die Frage
  zur ganzen Gruppe.
authoringSkillMode: inherit
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/content-layouts/form-layout
presentation:
  key: arve.content-layout-form-layout
  version: 1.0.0
---

<!-- text: guide-choice -->

## Was muss ich beantworten?

«Kontakt» ordnet den Abschnitt ein. «Name» ist freiwillig. Wer nur «Brief» hört, braucht die Frage nach der Antwortart. Kennzeichne vor der ersten Option, dass eine Antwort erforderlich ist.

<!-- block: sample-layouts-fields -->

<!-- text: guide-rules -->

## Wie wird aus dem Fehler eine Korrektur?

Drücke ohne Auswahl «Angaben prüfen». Der Fokus geht auf die erste Option. Verknüpfe die Meldung mit der ganzen Gruppe. Eine beliebige gültige Wahl hebt den Fehler auf. Die Eingabe im Namensfeld bleibt dabei erhalten.

Bei mehreren Fehlern beginne mit der [Fehlerübersicht](../page-types/create-edit.md). Gehören zu «Brief» weitere Optionen wie A- und B-Post, brauchen sie eine eigene gemeinsame Frage zur Versandart.

<!-- text: guide-adapt -->

## Was muss beim Eintritt in die Gruppe verständlich sein?

Die gemeinsame Frage, der Pflichtstatus und ein vorhandener Fehler gehören zur Auswahl. Nutze für native Eingaben eine Gruppe mit Legende. Die Probe verknüpft die Radiogruppe direkt mit der sichtbaren Frage. Tippe auf eine ganze beschriftete Zeile oder ändere die Wahl mit den Pfeiltasten.

<!-- text: guide-related -->

## Weiter im Entwurf

[Erstellen und Bearbeiten](../page-types/create-edit.md) · [Formulare und Validierung](../../patterns/formulare-validierung.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Die lokale Prüfung sendet keine Angaben. Die Frage benennt die Radiogruppe einmal. Die genaue Reihenfolge der Ansage hängt von Browser und Screenreader ab.

[WAI · Felder gruppieren](https://www.w3.org/WAI/tutorials/forms/grouping/) · [GOV.UK · Fieldset](https://design-system.service.gov.uk/components/fieldset/)
