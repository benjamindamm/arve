# Entscheidungen und Prüfplan

## Ausgangslage und Grenzen

Der Review prüfte die statische Ausgabe bei 360 und 1280 Pixeln sowie einzelne Seiten und Interaktionen in der Anwendung. Bei 360 Pixeln waren „Von der Quelle zum Release“ 408 und „Technische Anbindung und MCP“ 454 Pixel breit. Alle 30 Seiten trugen denselben Browsertitel. Die Beobachtungen dienen als Ausgangspunkt. Eine vollständige fachliche oder barrierefreie Abnahme steht aus.

- [ArveGuide](../../../src/docs/arve-guide.tsx) liefert Produktseiten. Der [Kapitelnavigation](../../../src/docs/arve-chapter-navigation.tsx) fehlt ein Ziel für Wissen. Der mobile Ersatztext nennt Autoren-Skills.
- [Globale Registry](../../../src/docs/global-guidance.ts) und [Detailroute](../../../src/app/%28docs%29/handbuch/wissen/%5Bsection%5D/page.tsx) liefern kanonische Abschnitte als Text. Allein aus einer Beschriftung lässt sich das frühere Verhalten nicht zuverlässig rekonstruieren.
- Der [Seitenvertrag](../../../docs/contracts/canonical-page-structure.md) bleibt gültig. Globale Einträge behalten Identität, Seitentyp, Abschnittsfolge, Skill-Bindung und kuratierte Systemverweise. Produktkapitel bleiben eigene Arve-Seiten.

## P0 · Aufgaben erhalten

Für die 14 globalen Einträge dieselben Nachweise wie in [Wiederherstellung, Aufgabe 5.4](../restore-handbook-presentations/tasks.md) verwenden. Dort werden frühere Aufgaben und Darstellungen ermittelt. Dieser Change beschreibt das Ergebnis für Leser und ergänzt die fünf Übersichten. Vorhandene Proben wiederverwenden, pro Aufgabe einmal prüfen und den Nachweis beidseitig verlinken. Fehlende historische Belege kennzeichnen.

Links, Listen, Tabellen, Code und isolierte Beispiele über typisierte, abschnittsgebundene Daten darstellen. Text bleibt als Text lesbar. Keine Ableitung aus Überschriften, Slugs oder HTML-Fragmenten. Fehlt ein Beispiel, eine zutreffende Alternative und die Einschränkung zeigen. Die versprochene Bedienprobe bleibt dann offen. Fehlende Fachziele durch eigenständig verständliche Hilfe ergänzen, keine erfundenen URLs oder feste Verweise in ein Kundensystem.

## P1 · Vom Einstieg zur Entscheidung

Eine gemeinsame Navigationsstruktur speist Übersicht, Desktop und mobile Auswahl. Die Gruppen ordnen vorhandene Seiten und Sprungziele. Sie erzeugen keine parallele Seitenhierarchie.

| Gruppe | Hauptziele |
| --- | --- |
| Arve kennenlernen | Überblick, Arbeitsweise und Daten, erster Durchlauf |
| Design-System aufbauen | Eigenes System, Seitenstruktur, Autoren-Skills |
| Redaktion | Seitenstatus, Änderungen prüfen, Rechte und Freigabe, Versionsgeschichte |
| Mit Agenten arbeiten | Agenten und MCP, Interaktion, Querverweis zum redaktionellen Vergleich |
| Integration | UI Contracts, statisches MCP, Datenübertragung |
| Gestaltungswissen | Wissensübersicht und alle vier bestehenden Kapitel mit ihren Leitfäden |

Den ersten Durchlauf im Überblick beginnen. Seitenstruktur und Datenübertragung erhalten eigene Sprungziele auf „Ein eigenes System aufbauen“, die Versionsgeschichte bei „Rechte und Freigabe“. So bleiben bestehende Links und Lesepfade erhalten.

Als roter Faden dient „Häufige Fragen“ aus [Änderungen mit Agenten prüfen](../document-editorial-review/page.md). Die bisherige Bedienprobe bleibt erhalten. Eine zusätzliche, als Demo markierte Ansicht zeigt mit erfundenen Daten den tatsächlichen Arve-Vergleich. Beschriftungen und Rechte gegen [Betrieb](../../../docs/operations.md) und [Vergleich](../../../src/docs/review/comparison.tsx) prüfen. Kein Zugriff auf echte Entwürfe oder private Notizen. Der Agent bekommt die Rückmeldung ausdrücklich übergeben. Den unveränderten Stand gibt ein Mensch mit den passenden Rechten frei.

## P2 · Darstellung und Sprache

„Interaktion mit Agenten“ dient als Vorbild für Entscheidungen mit sichtbaren Folgen. Je nach Aufgabe eine Matrix, ein Diagramm, eine kurze Probe oder ein Antwortbeispiel einsetzen. Regeln stehen im Text. Interne Arbeitsnotizen entfallen, relevante Quellen und Grenzen bleiben nachvollziehbar. Gemeinsame Bedienelemente mit [Arve-Produktoberfläche](../arve-product-ui/proposal.md) abstimmen.

## Abnahme je Priorität

Pro betroffener Route Zustand vor und nach der Änderung, Aufgabe, erwartetes und beobachtetes Ergebnis, Ausgabeart, Breite und offene Grenzen dokumentieren. P0 vor P1 und P1 vor P2 prüfen. Unabhängige Textarbeit kann parallel vorbereitet werden.

- Alle 30 Routen in Anwendung und statischem Export mit Basispfad direkt öffnen und über die Navigation erreichen. Interne Ziele samt Ankern, Zurücknavigation, aktive Auswahl und Seitentitel prüfen.
- Bei 360 und 1280 Pixeln prüfen, ergänzend 320, 768 und 1200 Pixel bei Änderungen an gemeinsamen UI-Bausteinen. Lange Pfade umbrechen, Code bei Bedarf innerhalb des Blocks scrollen. Fokus und Bedienelemente bleiben sichtbar.
- Interaktionen mit Tastatur und Zeiger durchführen. Beschriftung, Reihenfolge und Ergebnisrückmeldung mit Screenreader stichprobenartig prüfen. Kopien mit dem angezeigten Inhalt vergleichen und fehlenden Zwischenablagezugriff berücksichtigen.
- Öffentlich ohne Sitzung prüfen. Keine Redaktionsdaten anfordern oder ausliefern. Bei gemeinsamen Renderer- oder Templateänderungen zusätzlich zwei dokumentierte Systeme und deren kuratierte Verweise prüfen.
- Strukturelle Tests, Browserproben und vollständigen Export separat ausweisen. Der frühere vollständige Build scheiterte an einer fehlenden index.html eines Beispielpakets. Vor Abnahme neu prüfen und verbleibende Grenzen benennen.
