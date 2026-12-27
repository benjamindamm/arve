---
id: shadcn-collapsible
title: Collapsible
type: component
role: page
parent: shadcn-komponenten
order: 119
pathMode: flat
summary: Eine ergänzende Information einblenden und die Hauptaussage jederzeit lesbar halten.
component: collapsible
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/collapsible
catalogue:
  category: navigate
  description: Eine ergänzende Information einblenden und die Hauptaussage jederzeit lesbar halten.
  shape: disclosure
  keywords: aufklappen zuklappen Details ausblenden einblenden Druck
contract:
  component: collapsible
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Wähle Collapsible für eine einzelne Ergänzung. Mehrere gleichrangige Fragen mit gemeinsamer Öffnungsregel gehören in ein Accordion. Ein Pflichtschritt oder eine Fehlermeldung darf beim Schliessen nicht unbemerkt verschwinden.

<!-- section: example -->

## Beispiel

Öffne und schliesse die anfangs verborgenen Projektdetails. «Quartiergarten» und «In Planung» bleiben erkennbar. Nur Standort und Ansprechperson entfallen.

<!-- block: sample-collapsible-example -->

<!-- text: related-topics -->

[Accordion](accordion.md)

<!-- section: anatomy -->

## Aufbau

Der Auslöser steht unmittelbar vor dem Inhalt. Zeige durch seine Position und Beschriftung, welchen Abschnitt er betrifft. Halte den ganzen Auslöser antippbar und die angrenzenden Aktionen getrennt.

<!-- section: variants -->

## Varianten

Beginne geschlossen, wenn nur wenige Personen das Detail brauchen. Mit defaultOpen ist es anfangs sichtbar. Die Anwendung kann den Zustand über open steuern, etwa um einen fehlerhaften Abschnitt gezielt zu öffnen.

<!-- block: sample-collapsible-variants -->

<!-- section: states -->

## Zustände und Interaktion

Beim Schliessen darf kein begonnener Wert verloren gehen. Entfernter Inhalt fehlt auch in der Seitensuche. Bewahre nötige Eingaben ausserhalb oder mit keepMounted. Prüfe die Auffindbarkeit verborgener Angaben und übernimm druckrelevante Werte ausdrücklich in den Ausdruck.

<!-- section: labels -->

## Beschriftung

«Projektdetails» benennt den Inhalt auch geschlossen. Ein zusätzlicher Abschluss im Abschnitt nennt die Handlung «Details schliessen». Eine blosse Pfeilrichtung reicht als Name nicht aus.

<!-- section: keyboard -->

## Tastatur und Fokus

Enter und Leertaste öffnen und schliessen am Auslöser. In der zweiten Probe erreicht Tab den inneren Abschluss. Wird dort geschlossen, muss der Fokus zurück zum sichtbaren Auslöser.

<!-- section: semantics -->

## Semantik und Screenreader

Der Button meldet den Öffnungszustand und verweist auf den Inhalt. Verborgene Aktionen müssen aus der Tabfolge verschwinden. Der Bereich braucht keine eigene Dialogrolle.

<!-- section: sources -->

## Quellen

Collapsible von shadcn/ui. Die zweite Probe führt den Fokus nach dem inneren Abschluss ausdrücklich zurück.
