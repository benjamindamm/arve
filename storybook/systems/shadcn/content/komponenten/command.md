---
id: shadcn-command
title: Command
type: component
role: page
parent: shadcn-komponenten
order: 121
pathMode: flat
summary: Einen bekannten Befehl finden und erst nach bewusster Bestätigung ausführen.
component: command
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/command
catalogue:
  category: navigate
  description: Einen bekannten Befehl finden und erst nach bewusster Bestätigung ausführen.
  shape: search-menu
  keywords: Suche suchen Navigation Befehl Palette Schnellzugriff
contract:
  component: command
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Nutze Command bei vielen Aktionen, deren Namen die Person ungefähr kennt. Für wenige bekannte Befehle passt Dropdown Menu. Für die Wahl eines Feldwerts ist eine Combobox geeigneter.

<!-- section: example -->

## Beispiel

Suche nach «export». Die Markierung grenzt das Ziel ein. Erst Enter oder ein Tipp auf «Bericht exportieren» bereitet den Export vor. Suche nach einem unbekannten Begriff und kehre mit «Suche leeren» zurück.

<!-- block: sample-command-example -->

<!-- text: related-topics -->

[Combobox](combobox.md)  ·  [Dropdown Menu](dropdown-menu.md)

<!-- section: anatomy -->

## Aufbau

Setze die Suche vor die Liste. Gruppenüberschriften benennen den Kontext. Ein gesperrter Befehl bleibt durch den sichtbaren Grund verständlich. Halte den markierten Treffer beim Scrollen und mit geöffneter Bildschirmtastatur im Blick.

<!-- section: variants -->

## Varianten

Die eingebettete Suche bleibt bei der Arbeit sichtbar. Die modale Palette spart Platz, verlangt aber einen klaren Abbruchweg. Nutze eine eigene Trefferreihenfolge, wenn fachliche Priorität wichtiger ist als Textähnlichkeit.

<!-- block: sample-command-variants -->

<!-- section: states -->

## Zustände und Interaktion

Eine neue Eingabe ändert die Treffer. Ein Wechsel der Markierung darf keine Aktion auslösen. Beim Antippen muss genau der gewählte Befehl wirken. Eine verlustreiche Folge braucht anschliessend eine eigene Bestätigung.

<!-- section: labels -->

## Beschriftung

Beginne mit Objekt oder Verb und bleibe innerhalb der Gruppe einheitlich. Zeige nur tatsächlich gebundene Kürzel. «Nur die Leitung darf Berichte freigeben» erklärt die Sperre.

<!-- section: keyboard -->

## Tastatur und Fokus

Texteingabe und Zeichenkomposition haben im Suchfeld Vorrang. Pfeile wechseln Treffer, Pos1 und Ende erreichen die Ränder, Enter bestätigt. Escape schliesst die Palette und führt zum Öffner zurück. In der eingebetteten Suche bleibt der Suchtext bei Escape stehen. Globale Kürzel müssen währenddessen aussetzen.

<!-- section: semantics -->

## Semantik und Screenreader

Benenne das Suchfeld und kennzeichne gesperrte Befehle. Prüfe mit «ex» die Ansage «Bericht exportieren». Nach Enter soll der Screenreader das Ergebnis «Export vorbereitet» melden. Lass den ausgeführten Treffer in der eingebetteten Suche markiert, damit kein anderer Name die Bestätigung verdrängt.

<!-- section: sources -->

## Quellen

Command und Dialog aus shadcn/ui. Ein gemeinsamer Fokusrahmen umfasst Lupe und Suchtext. Die lokalen Befehle haben keine globalen Kürzel. Beim Export entsteht keine Datei.
