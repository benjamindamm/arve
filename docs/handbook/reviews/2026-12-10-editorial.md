# Redaktion beider Referenzhandbücher

Die Seiten sollen eine Gestaltungsentscheidung erklären: Was passt zur Aufgabe, wie wird es eingesetzt und was muss dabei beachtet werden? Lange Beschreibungen der Referenz und wiederholte Prüfhinweise standen dieser Hilfe im Weg.

## Umfang

| Handbuch | Geprüfte Seiten | Bereiche |
| --- | ---: | --- |
| shadcn | 119 | 69 Komponenten, 9 Grundlagen, 26 Layouts, 6 Fachseiten, 5 Patterns, 4 Übersichten |
| Bootstrap | 51 | 30 Komponenten, 7 Grundlagen, 4 Layouts, 5 Patterns, 5 Übersichten |

Jede Seite wurde einzeln gelesen. Die Redaktion kürzt Wiederholungen, nennt konkrete Handlungen und erklärt die Auswahl zwischen Alternativen. Präzise Regeln zu Tastatur, Zuständen und Semantik bleiben erhalten. Nicht jeder bereits verständliche Absatz braucht eine Änderung.

Die aktuelle shadcn-Fassung liegt im `scripts/content/handbook-snapshot.json`. Bootstrap wird aus `scripts/content/bootstrap-editorial.ts` und der ergänzenden Ladeseite erzeugt. Ältere Entstehungs- und Übernahmeskripte sind kein Ersatz für die aktuelle Redaktion; sie dürfen nicht ungeprüft erneut über den Bestand laufen.

## Gegenprobe

Ein weiterer UX-Redakteur hat zehn Seiten mit unterschiedlichen Aufgaben geprüft. Vier Befunde wurden nachbearbeitet:

- Die Button-Varianten erklären ihre Gewichtung und Verwendung.
- Wiederholte Hinweise zu Demo- und Prüfumfang stehen gebündelt bei den Quellen.
- Die Chart-Typen-Seite enthält keine seitenfremde Erklärung der gesamten Farbsystematik mehr.
- Konkrete Vergleiche ersetzen „geordnete Dimension“ und „gemeinsame Längen“.

Die UX-Pattern-Übersicht nutzt die vorhandene Katalogdarstellung: Suche, verlinkte Fachseiten und nach Aufgaben gruppierte Abläufe. Schritte und Beobachtungsgrenzen öffnen sich je Eintrag. Die 28 Originalbeobachtungen bleiben mit Kennung, Schritten und Quellen erhalten; sie werden dadurch nicht zu freigegebenen Regeln.

## Erhaltene Daten und Prüfungen

Der Vergleich mit dem Ausgangsstand bestätigt unveränderte Seitenidentitäten, Hierarchie, Typen, Veröffentlichungszustände, Contract-/Darstellungsbindungen, Autoren-Skills und externe Links. Inline-Links erzeugen in den kanonischen Komponententexten keine künstlichen Absätze mehr.

Ausgeführt: Typecheck, kanonische Struktur, Handbuchpfade, Bootstrap-Redaktion, Lade-Seiten, MCP-Protokoll und lesende MCP-Unit-Tests. Die isolierten Datenbankprüfungen bestätigen den Entwurfsimport ohne Überschreiben veröffentlichter Inhalte; Wiederholung erhält die IDs, fehlgeschlagene Übernahmen werden zurückgerollt. Der Patternkatalog prüft die vollständige Projektion aller 28 Beobachtungen sowie Suche und Kategorien.

Das ist eine redaktionelle Überarbeitung, keine neue allgemeine Komponentenfreigabe. Bestehende Kundendatenbanken werden nicht automatisch mit Referenztexten überschrieben. Für die weitere Pflege gilt [verständlich schreiben](../authoring/plain-language.md).

Die abschliessende statische Prüfung umfasst 420 HTML-Dateien, alle 170 Handbuchseiten und 42 eingebettete Beispiele. Das separat installierte MCP-Paket lieferte in 1195 Vergleichen dieselben veröffentlichten Daten. Im Browser wurden Kennungssuche, Kategorieauswahl und Aufklappen des Patternkatalogs geprüft; bei 390 Pixeln beträgt die Seitenbreite ebenfalls 390 Pixel, ohne horizontalen Überlauf.
