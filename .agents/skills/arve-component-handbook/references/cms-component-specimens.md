# Komponentenproben im CMS

`componentSpecimen` ist ein wiederverwendbarer Inhaltsbaustein für native Eingabefelder, mehrzeilige Textfelder, Buttons und Checkboxen. Er zeigt statische Gestaltung, keine geladene Framework-Komponente und keine ausführbare Zustandsmaschine.

**Einrichten:** Titel, Element und Vergleichsrichtung wählen. Im Darstellungsrezept bekannte Höhen, Innenabstände, Rundung, Schriftgrösse, maximale Breite und Fokusmasse eintragen. Farben als vollständige Hexwerte angeben: Fläche, Inhalt, Kontur, Hoverkontur, Fokus und Fehler. Die native Basis verwendet system-ui, 1,5 Zeilenhöhe und eine 1-px-Kontur. Braucht das Zielsystem andere Basisregeln, passt dieser Renderer noch nicht; nicht stillschweigend Gleichheit behaupten.

**Pro Probe:** Kurztitel, Variante, Zustand und Beschriftung. Je nach Element Wert oder Auswahl sowie Hilfe, Fehlermeldung und Verfügbarkeitsgrund ergänzen. Im Variantenvergleich sind eigene Höhen, horizontale Innenabstände, Rundungen und Grundfarben möglich. Alle Proben bleiben im selben Zustand. Im Zustandsvergleich bleiben Variante und Rezept unverändert; Zustandsfarben kommen aus dem Rezept.

**Zustände:** Normal, Hover, Fokus, Fehler, Fehler mit Fokus, Nur lesen und Nicht verfügbar. Fehler benötigt eine konkrete Meldung; Nicht verfügbar eine sichtbare Begründung. Nur lesen ist auf Textfelder begrenzt. Hover und Fokus sind bewusst eingefrorene Darstellungen. Die Proben sind vom Tab-Ablauf ausgeschlossen und bieten eine Textentsprechung für assistive Technik.

Maximal zwölf Proben, zuerst vier sichtbar. Weitere stehen unter „Weitere Proben“, bleiben aber vollständig im Export und im MCP-Abruf enthalten. Proben nicht in Rich-Text-Tabellen nachbauen. Unter `variants` und `states` direkt den passenden Baustein einsetzen; unter `example` genügt eine einzelne normale Probe. Keine zusätzliche generische Vergleichsgrafik daneben.
