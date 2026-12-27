---
id: shadcn-input-otp
title: Input OTP
type: component
role: page
parent: shadcn-komponenten
order: 132
pathMode: flat
summary: Einen kurzen Bestätigungscode mit mehreren Zeichen als einen Wert eingeben.
component: input-otp
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/input-otp
catalogue:
  category: write
  description: Einen kurzen Bestätigungscode mit mehreren Zeichen als einen Wert eingeben.
  shape: digits
  keywords: Formular Passwort Anmeldung Code Bestätigung Einmalcode erneuern
contract:
  component: input-otp
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Input OTP für eine vorgegebene Anzahl von Zeichen. Ein gewöhnliches Eingabefeld ist besser, wenn die Länge offen ist. Das Erscheinungsbild darf Einfügen und Korrigieren nicht erschweren.

<!-- section: example -->

## Beispiel

Ergänze die drei fehlenden Stellen oder füge «482-193» ein. Eine vollständige Eingabe aus der Zwischenablage ersetzt die bisherigen Stellen. Leerzeichen und Bindestriche fallen weg. Die Probe prüft nur das Format. Ein vollständiger Code kann dennoch ungültig oder abgelaufen sein.

<!-- block: sample-input-otp-example -->

<!-- text: related-topics -->

[Input](input.md)

<!-- section: anatomy -->

## Aufbau

Zwei Gruppen mit je drei Stellen spiegeln die Nachricht. Der Zwischenraum trennt die Gruppen optisch. Halte bei schmaler Breite alle Stellen sichtbar und die Prüfaktion oberhalb der Bildschirmtastatur erreichbar.

<!-- section: variants -->

## Varianten

Bei einer unvollständigen Eingabe kann die Person ergänzen. Ist der Code abgelaufen, hilft nur ein neuer. Zeige die Neuanforderung direkt bei dieser Meldung.

<!-- block: sample-input-otp-variants -->

<!-- section: states -->

## Zustände und Interaktion

Erhalte den Wert bei einem Tippfehler. Nach einer Neuanforderung beginnt die Eingabe leer. Zeige Restzeit oder verbleibende Versuche nur bei bestätigter Angabe aus dem Dienst.

<!-- section: labels -->

## Beschriftung

«Ergänze die fehlenden Ziffern» und «Dieser Code ist abgelaufen» verlangen unterschiedliche nächste Schritte. Nenne die Nachricht, aus der der gültige Code stammt.

<!-- section: keyboard -->

## Tastatur und Fokus

Alle Stellen bilden einen Tabstopp. Bewegen, Löschen und Einfügen geschehen im selben Feld. Ein Tipp auf die Gruppe öffnet die Eingabe. Nach einer erneuten Anforderung kehrt der Fokus zum Code zurück.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne das Feld einmal und verknüpfe die geforderte Länge mit ihm. Eine Bestätigung des Formats ist keine Meldung über eine erfolgreiche Anmeldung.

<!-- section: sources -->

## Quellen

InputOTP aus shadcn/ui mit verstärkten Zellrändern und einem innen liegenden Rahmen an der Schreibposition. Die lokale Probe verschickt keine Nachrichten.
