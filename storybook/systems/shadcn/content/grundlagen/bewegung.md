---
id: shadcn-bewegung
title: Animation
type: foundation
role: page
parent: shadcn-grundlagen
order: 70
pathMode: ancestry
summary: Die Bedeutung einer Bewegung prüfen, Weg und Dauer abstimmen und bei wiederholter Bedienung Ablenkung
  vermeiden.
authoringSkillMode: inherit
skill: null
skillSource: none
path: /systems/shadcn/grundlagen/bewegung
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Behalte die Information auch dann bei, wenn sich nichts bewegt. Eine Reaktion auf den Tastendruck und eine Bestätigung des Speicherns sind zwei verschiedene Ereignisse.

<!-- section: roles -->

## Rollen und Verwendung

Wenn der neue Zustand schon eindeutig ist, kannst du die Bewegung weglassen. Wähle eine Rolle und vergleiche, welche Information beim Wechsel erhalten bleiben muss.

<!-- block: motion-role-comparison -->

<!-- text: anm-duration -->

## Wie oft und wie weit?

Beim ersten Speichern kann ein kurzer Übergang zeigen, wo die Bestätigung erscheint. Beim zwanzigsten Mal genügt meist der aktuelle Stand mit Uhrzeit. Keine Animation soll die nächste Eingabe aufhalten.

Vergleiche zuerst drei Zeiten auf derselben Strecke. Für eine kleine Rückmeldung beginne mit der kurzen Dauer. Braucht der Blick mehr Zeit, um dem Ziel zu folgen, probiere die mittlere. 600 ms machen eine mögliche Verzögerung gut sichtbar.

<!-- block: motionDuration -->

<!-- text: distance -->

## Was passiert bei einem Richtungswechsel?

Die folgende Probe verbindet denselben Auslöser mit zwei Wegen. Die Strecke wächst von 16 auf 80 px, die Dauer von 150 auf 300 ms. Löst du während der Bewegung erneut aus, kehrt sie an der erreichten Stelle um. Die aktuelle Aktion bleibt bedienbar.

Bei reduzierter Bewegung springen alle drei Marker direkt ans Ziel. Das Detail bleibt in allen Fällen gleich lesbar.

Was dieselbe Änderung bestätigt, bewegt sich gemeinsam. Staffle nur, wenn zuerst das Ziel sichtbar werden muss. So öffnet sich der Abschnitt, bevor die neue Zeile darin auffällt. Brich die Folge bei einer neuen Eingabe ab. Bei reduzierter Bewegung erscheint gleich der Endzustand.

<!-- block: sample-foundations-travel -->

<!-- text: anm-curve -->

## Welcher Verlauf passt?

Gleichmässige Bewegung macht ein konstantes Tempo sichtbar. Abbremsen lenkt den Blick auf das Ziel. Ein sanfter Start und Abschluss passt, wenn ein sichtbares Element den Platz wechselt.

<!-- block: motionCurves -->

<!-- section: source -->

## Quelle und technische Referenz

Die Zeiten und Kurven sind Vergleichswerte aus der Arve-Gestaltungsstudie für shadcn/ui. Sie legen keine allgemeine Zeitskala für shadcn fest.

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Öffne die Kontaktdetails. Beide Fassungen erscheinen unter dem Namen. Die Probe verwendet 240 ms und eine halbe rem Weg nach unten. Bei reduzierter Bewegung sind die Angaben sofort da. Prüfe mit Tab und Touch, dass die Taste auch bei langen Inhalten erreichbar bleibt.

<!-- block: sample-foundations-contact -->

<!-- block: study-motion -->
