---
id: shadcn-section-header
title: Abschnittskopf und Aktionen
type: layout
role: page
parent: shadcn-content-layouts
order: 30
pathMode: ancestry
summary: Halte die wichtigste Handlung beim Abschnitt. Die selteneren Befehle dürfen bei knapper Breite ins Menü.
authoringSkillMode: inherit
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/content-layouts/section-header
presentation:
  key: arve.content-layout-card-header
  version: 1.0.0
---

<!-- text: example -->

## Was bleibt bei «Geplante Projekte»?

Oben stehen die drei Befehle bei ausreichendem Platz neben dem Titel. Darunter bleibt «Projekt anlegen» direkt erreichbar. Kopieren und Drucken stehen unter «Weitere». Wer nur lesen kann, sieht hier ausschliesslich Titel und Inhalt. Die Probe meldet die Auswahl lokal.

<!-- block: sample-layouts-headings -->

<!-- text: legend -->

## Was benennt der Titel?

Ein Abschnitt direkt unter dem Seitentitel erhält eine Überschrift der zweiten Ebene. In einem Unterabschnitt folgt die dritte Ebene. Die Schaltfläche bleibt ausserhalb der Überschrift. Die Aktion für ein einzelnes Projekt steht [beim betroffenen Eintrag](../page-types/detail.md).

Sobald sich die Befehle nur noch auf markierte Projekte beziehen, ersetze die Abschnittsaktionen durch «3 ausgewählt», die passenden Befehle und «Auswahl aufheben». Der Titel bleibt stehen. Nach dem Aufheben kehren die bisherigen Aktionen zurück.

<!-- text: rules -->

## Wann rücken die Aktionen nach unten?

Sobald Titel und Befehle einander verdrängen, stehen die Aktionen unter dem vollständigen Titel. Lasse die Höhe mit dem Inhalt wachsen. Der Abstand zur Liste bleibt sichtbar. «Weitere» lässt sich antippen oder mit Enter öffnen. Escape führt zum Auslöser zurück.

<!-- text: guide-evidence -->

## Geltung und Quellen

Die ersten beiden Köpfe haben dieselben Rechte. Auf schmalen Geräten kann auch die erste Befehlszeile umbrechen. Die Simulation legt kein Projekt an und greift weder auf Drucker noch Zwischenablage zu.

[Cloudscape · Aktionen im Kontext](https://cloudscape.design/patterns/general/actions/incontext-actions/) · [WAI · Überschriften](https://www.w3.org/WAI/tutorials/page-structure/headings/)
