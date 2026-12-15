---
id: shadcn-suchen-filtern
title: Suchen und Filtern
type: pattern
role: page
parent: shadcn-patterns
order: 1
pathMode: flat
summary: Erhalte die Kriterien beim Öffnen eines Ergebnisses. Biete bei einer Suche ohne Treffer einen Weg
  zurück zum ganzen Bestand.
authoringSkillMode: inherit
skill: arve-pattern-handbook
skillSource: chapter
path: /systems/shadcn/suchen-filtern
---

<!-- text: search-patterns -->

## Sofort filtern oder erst anwenden?

Ein vollständig geladener Bestand wie hier reagiert sofort. Muss eine Abfrage erst mehrere Bedingungen erfüllen oder ist sie teuer, sammle die Änderungen bis «Anwenden». Unterscheide dann die gewählten von den wirksamen Filtern. Mache deutlich, ob «Zurücksetzen» erst mit «Anwenden» die Treffer ändert.

<!-- text: search-example -->

## Wie komme ich zu derselben Suche zurück?

«ALP» findet zwei Namen. Mit «Aktiv» bleibt Alpen übrig. Wähle «Suche merken», setze die Suche zurück und rufe sie wieder auf. Das Beispiel merkt sich eine Kombination aus Begriff und Status bis zum Neuladen. «Gemerkte Suche ersetzen» überschreibt sie. Die Treffer werden jeweils neu ermittelt.

<!-- block: sample-patterns-projects -->

<!-- text: search-rules -->

## Was gehört in ein Ergebnis?

Durchsuche Name und ID nach einer zusammenhängenden Zeichenfolge, unabhängig von Gross- und Kleinschreibung. Zusätzlich muss der Status passen. Ohne Suchbegriff wirkt nur der Status. Sortiere nach Namen in Deutsch (Schweiz), bei Gleichstand nach ID.

Halte Name, ID und Status auch bei einem langen Namen zusammen. Ein Tippziel auf dem Namen öffnet das Detail. Lass auf engem Raum den Namen umbrechen und den Status darunter folgen. Die Reihenfolge bleibt gleich. Bei offener Bildschirmtastatur müssen Eingabe und Trefferzahl erreichbar bleiben. Beim Filtern bleibt der Fokus an der Eingabe. Melde die neue Trefferzahl als Status. Nach «Suche zurücksetzen» beginnt die neue Eingabe im Suchfeld.

<!-- text: search-states -->

## Kein Treffer oder kein Bestand?

«Tal» grenzt die Liste auf null ein. Zeige Begriff und Status weiter an und biete einen gemeinsamen Rückweg zu allen Treffern. Ist der [ganze Bestand leer](laden-leer-fehler.md), hilft «Projekt erstellen». Im Pilot bleibt die Aktion auch bei Treffern bis zur Grenze von 50 Projekten erreichbar.

<!-- text: search-context -->

## Rückweg, Direktlink und gespeicherte Filter

Gib der Detailseite einen eigenen Schritt im Verlauf. Erhalte Suchbegriff und Status beim Erstellen und Bearbeiten, im Rücklink und bei Browser-Zurück. Suche das zuletzt geöffnete Projekt über die ID. Setze den Fokus auf seinen Namen, nach einer Umbenennung ohne Treffer auf die Ergebniszahl.

Für teilbare, nicht vertrauliche Suchen kann die Liste q und status in der Adresse ersetzen, ohne jeden Buchstaben im Verlauf abzulegen. Fehlt q, starte leer. Fehlt der Status, gilt «Alle». Erkläre das Zurücksetzen eines ungültigen Status und erhalte q. Direktlinks setzen den Fokus nicht ungefragt.

Für eine gespeicherte Suche über Sitzungen hinweg braucht es einen Namen, einen sichtbaren Geltungsbereich und eine Möglichkeit, sie zu ändern oder zu entfernen. Das Beispiel behält die Kriterien nur im geöffneten Beispiel.

<!-- text: pages-after-filter -->

## Was geschieht mit Seite vier?

Ein neuer Filter beginnt auf der ersten Ergebnisseite. Hier passen noch zwei Aufgaben. Entfernst du das Häkchen, beginnt auch die ungefilterte Liste auf Seite eins. «Zurück zu allen» stellt dagegen die frühere Seite wieder her. Ist sie inzwischen entfallen, zeige die letzte verfügbare Seite und erkläre den Wechsel.

<!-- block: sample-patterns-paged -->

<!-- text: query-order -->

## Wenn Ergebnisse aus dem Netz kommen

Ordne jede Antwort ihrer Anfrage zu. Kommt «A» nach «ALP» an, darf die ältere Antwort weder die Treffer noch die Ansage ändern. Kennzeichne einen unvollständigen Stand. Lass bei einem Fehler die Kriterien für den neuen Versuch stehen.

[Übersicht und Suche](../layout/page-types/overview-search.md) · [Projektpilot](../layout/beispiele/projektpilot.md) · [Pagination](../komponenten/pagination.md) · [Breite Aktivitätsliste](../layout/beispiele/arbeitsflaeche.md)

<!-- text: guide-evidence -->

## Geltung und Quellen

Die lokale Projektliste bildet die Rückkehr innerhalb des Beispiels ab. Adresszeile, dauerhafte Speicherung und entfernte Abfragen sind Vorgaben für die Anwendung. Die elf Aufgaben sind ein eigener Bestand.

[Cloudscape · Filter erhalten](https://cloudscape.design/patterns/general/filter-patterns/filter-persistence-in-collection-views/) · [WAI · Rückmeldungen](https://www.w3.org/WAI/tutorials/forms/notifications/)
