---
id: shadcn-dropdown-menu
title: Dropdown Menu
type: component
role: page
parent: shadcn-komponenten
order: 127
pathMode: flat
summary: Mehrere Aktionen und Einstellungen hinter einem benannten Auslöser bündeln.
component: dropdown-menu
authoringSkillMode: inherit
skill: arve-component-handbook
skillSource: chapter
path: /systems/shadcn/components/dropdown-menu
catalogue:
  category: navigate
  description: Mehrere Aktionen und Einstellungen hinter einem benannten Auslöser bündeln.
  shape: menu
  keywords: Menü Aktion Datei Befehle Untermenü
contract:
  component: dropdown-menu
  revision: 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90
  library: shadcn
---

<!-- section: usage -->

## Einsatz und Grenzen

Verwende Dropdown Menu für Befehle zu einem Objekt. Die wichtigste Aktion darf ausserhalb sichtbar bleiben. Für einen einzelnen Formularwert ist Select geeigneter.

<!-- section: example -->

## Beispiel

Öffne die Berichtsaktionen. Wähle «Komfortabel». Das Häkchen wechselt von «Kompakt» zu «Komfortabel». Das Menü bleibt offen. Gehe zu «Exportieren». Erst die Wahl eines Formats bereitet den Export vor.

<!-- block: sample-dropdown-menu-example -->

<!-- text: related-topics -->

[Button](button.md)  ·  [Select](select.md)  ·  [Navigation Menu](navigation-menu.md)

<!-- section: anatomy -->

## Aufbau

Ordne verwandte Einträge zusammen an. Reserviere links Platz für Auswahlzeichen. Halte den Abstand zwischen Export und Löschen auch bei Berührung eindeutig.

<!-- section: variants -->

## Varianten

Das Raster lässt sich unabhängig ein- und ausschalten. Bei der Dichte ist immer eine Option abgehakt, entweder «Kompakt» oder «Komfortabel». Eine weitere Ebene lohnt sich nur für zusammengehörige Optionen wie PDF und CSV. Zeige bei Leserechten, warum Speichern gesperrt ist.

<!-- block: sample-dropdown-menu-variants -->

<!-- section: states -->

## Zustände und Interaktion

Antippen öffnet Menü oder Untermenü. Beim Verschieben durch eine lange Liste darf kein Befehl auslösen. Halte die aktuelle Zeile beim Navigieren sichtbar. «Bericht löschen …» wechselt erst zur Rückfrage. Rechts öffnet hier das Untermenü, links führt zurück. Bei gespiegelter Menüführung kehren sich die Richtungen um. Escape schliesst zuerst die innere Ebene.

<!-- section: labels -->

## Beschriftung

Nutze Verben für Befehle und kurze Werte für Alternativen. Kennzeichne eine folgende Eingabe oder Entscheidung mit Auslassungspunkten.

<!-- section: keyboard -->

## Tastatur und Fokus

Enter öffnet. Pfeil ab springt nach der letzten Zeile zur ersten. Pos1, Ende und Anfangsbuchstaben führen direkt zu einem Befehl. Mit Leserecht bleiben Speichern und Löschen im Pfeilweg, lassen sich aber nicht auslösen. Die Löschfrage startet auf «Abbrechen». Beim Abbruch erhält der Auslöser den Fokus.

<!-- section: semantics -->

## Semantik und Screenreader

Ein Menüknopf macht seinen Öffnungszustand zugänglich. Checkbox und Radio im Menü müssen ihren aktuellen Zustand beim erneuten Öffnen wiedergeben.

<!-- section: sources -->

## Quellen

DropdownMenu aus dem shadcn/ui-Export. Dateivorbereitung und Berechtigungen werden lokal dargestellt.
