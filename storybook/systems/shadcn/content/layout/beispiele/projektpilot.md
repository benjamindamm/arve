---
id: shadcn-projektpilot
title: Projektpilot
type: layout
role: page
parent: shadcn-beispiele
order: 0
pathMode: ancestry
summary: Verfolge P-101 vom Detail über eine Namensänderung bis zurück zur gefilterten Liste. Die drei Proben
  laufen getrennt und ändern keine echten Projekte.
authoringSkillMode: inherit
skill: arve-page-layouts-handbook
skillSource: chapter
path: /systems/shadcn/layout/beispiele/projektpilot
---

<!-- text: pilot-scope -->

## Zum Arbeitsschritt

[Detail](#abschnitt-detail) · [Bearbeiten](#abschnitt-bearbeiten) · [Erstellen](#abschnitt-erstellen) · [Fehler und Rückweg](#abschnitt-fehler-und-ruckweg)

<!-- text: pilot-detail--example -->

## Detail

Benenne «Alpen» in «Bergsee» um. Gehe dann zurück zu Projekten. Die Suche nach «Alpen» und der Status «Aktiv» bleiben erhalten. Der Treffer fällt weg und der Fokus landet auf der Ergebnisüberschrift. Passt das Projekt noch, erhält der Projektlink mit derselben ID den Fokus.

<!-- block: sample-layouts-project -->

<!-- text: pilot-detail--variants -->

## Wenn das Projekt nicht bearbeitet werden kann

Setze die Suche zurück und öffne «Alpen Archiv». Name, Kennung und Status bleiben sichtbar. «Archivierte Projekte sind nur lesbar» erklärt die fehlende Aktion.

Beim Laden bleibt der Rückweg sichtbar. Zeige erst bestätigte Angaben. Bei unvollständigen Daten biete falls möglich einen neuen Abruf derselben ID an. «Projekt nicht gefunden» setzt eine bestätigte Auskunft voraus.

<!-- text: pilot-edit--rules -->

## Bearbeiten

[Zur Projektprobe](#abschnitt-detail). Das Formular startet mit dem bestätigten Namen. Erst «Änderungen speichern» prüft die Eingabe. Bei Gleichstand bleibt das Formular mit «Keine Änderungen zu speichern» offen. Es gibt keine Anfrage. Ohne Änderung kehrt «Abbrechen» direkt zum Detailtitel zurück.

Ein Name braucht 1 bis 80 Zeichen. Zähle zusammengehörige Zeichen als Einheit, etwa ein Emoji mit Hautfarbe. Entferne nur äussere Leerzeichen. Innere Abstände und Schreibweise bleiben erhalten. Gleiche Namen sind erlaubt.

Hier lässt sich «Änderungen speichern» jederzeit prüfen. Im [Teambeispiel](../page-types/create-edit.md) bleibt Speichern bis zur ersten Änderung gesperrt. Das lohnt sich, wenn ein Abgleich mit dem Teamstand erst für einen geänderten Text nötig ist.

<!-- block: sample-layouts-fieldpair -->

<!-- text: pilot-create--example -->

## Erstellen

[Zur Projektprobe](#abschnitt-detail). Wähle im Detail «Zurück zu Projekten» und dann «Projekt erstellen». Das Feld startet leer und ohne Fehler. Bei einer ungültigen Eingabe geht der Fokus zum Feld. Prüfe dieses Feld beim Verlassen erneut, ohne den Fokus zurückzuziehen. Bei mehreren Fehlern hilft eine gemeinsame Übersicht.

Bei leerem Formular führt «Abbrechen» ohne Rückfrage zur Ergebnisüberschrift. Bei ungesendeten Änderungen beginnt die Rückfrage auf «Weiterbearbeiten». Diese Aktion oder Escape führt zum Auslöser zurück. Erst nach der Bestätigung des Speicherns erscheint das neue Detail mit ID und Status «Aktiv».

<!-- text: pilot-edit--unknown -->

## Fehler und Rückweg

Eine fehlende Antwort ist keine Ablehnung. Bei offener Erstellung gibt es noch keine bestätigte Projekt-ID. Halte die Anfragenummer fest, um das Ergebnis später zuzuordnen. Die dritte Probe zeigt eine offene Namensänderung am bestehenden Projekt P-101. Versuche die Seite zu verlassen und kehre zur Anfrage zurück. Der Stand bleibt ungeklärt. Die erforderliche Statusabfrage ist im Pilot noch nicht verfügbar.

<!-- block: sample-layouts-unknown -->

<!-- block: exit-states -->

<!-- text: pilot-limits -->

## Was gilt nur für diesen Piloten?

Eine Rolle sieht bis zu 50 Projekte. Ein Projekt hat genau einen Namen, eine feste ID und einen vom System gesetzten Status. Es gibt weder Archivierung noch Löschen oder Download. Bei gemeinsamen Änderungen braucht es zusätzlich einen [Vergleich mit dem neueren Stand](../page-types/create-edit.md). Dort findest du auch die Fehlerübersicht und die Regeln für mehrere Schritte.

Die Anwendung soll [Suche und Status](../../patterns/suchen-filtern.md) über q und status in der Adresse erhalten. Beim Direkteinstieg ohne beide Angaben öffnet der Rückweg die ungefilterte Liste. Browser-Zurück innerhalb der App braucht denselben Verlustschutz. Neuladen, Schliessen und externe Navigation sind davon ausgenommen.

Die Probe hält die Kriterien im Arbeitsspeicher und bestätigt gültige Eingaben lokal. Sie verändert weder die Adresse noch den Browserverlauf. Während des kurzen Speicherns sperrt sie die Formularaktionen. Der Rückweg bei fehlender Antwort ist separat dargestellt.

<!-- text: pilot-layout -->

## Masse für das Namensformular

Maximal 640 px für das Formular, 24 px zwischen Feldgruppen. Unter 640 px stehen die Aktionen untereinander, die Hauptaktion zuerst. Im Detail darf die lange Aktion bei 48 rem neben die Angaben. Titel und ID brechen um. [Formulare und Validierung](../../patterns/formulare-validierung.md).

<!-- text: guide-evidence -->

## Geltung und Quellen

Grundlage sind die lokalen Projektregeln vom November 2026 für Web und de-CH. Für die Namensgrenze gelten Unicode-Graphemcluster. Serverseitige Bestätigung, Statusprüfung und Verlauf sind Aufgaben der Anwendung.

[Cloudscape · Ungespeicherte Änderungen](https://cloudscape.design/patterns/general/unsaved-changes/) · [WAI · Rückmeldungen](https://www.w3.org/WAI/tutorials/forms/notifications/)
