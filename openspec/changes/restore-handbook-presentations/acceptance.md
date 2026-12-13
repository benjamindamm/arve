# Abnahmeplan für die spätere Umsetzung

**Status offen.** Die Ergebnisse der [Bestandsanalyse](analysis.md) sind Ausgangswerte. Sie sind keine Abnahme der vorgeschlagenen Lösung. Umfang sind [119 Systemseiten](pages.md), [48 historische Schlüssel und der Projektpilot](inventory.md), die 14 globalen Nachfolger sowie [69 Paketaufgaben](examples.md). Diese Mengen überlappen sich. Neue und weggefallene Seiten zum Umsetzungszeitpunkt als Differenz ergänzen.

## Protokoll pro Funktion

| Nachweis | Pflichtangabe |
|---|---|
| Gegenstand | System oder globaler Bereich, Seite und ID, Pfad, Fassung, Abschnitt, Funktion, zuständige Rolle |
| Grundlage | Historischer Stand und tatsächlicher Aufrufpfad, aktuelle Veröffentlichung, vorhandener Entwurf, Quellen und Rechte |
| Leseraufgabe | Konkretes Ziel, Anfangszustand, Eingaben, erwarteter sichtbarer und angesagter Zustand, Rückweg |
| Kandidat | Datenzuordnung, Darstellung und Version, Paket, Eintrag, getesteter Assetstand, Alternativtext |
| Prüfung | Zeitpunkt, Browser, Eingabemethode, Breite, Theme, tatsächliches Ergebnis und reproduzierbarer Beleg |
| Vergleich | Erhalten, verbessert, teilweise, verloren, ungeprüft oder begründet entfallen. Abweichungen und Entscheidung zu jeder Ausgangsfunktion |
| Abschluss | Verantwortliche Abnahme, offene Punkte, geprüfter Rückweg, getrennte Inhalts- und Auslieferungsfreigabe |

Zuerst ein aktuelles Vergleichsbild und die beobachtete Bedienfolge dokumentieren. Soweit verfügbar, einen historischen Stand nur mit synthetischen Daten isoliert wiedergeben. Wenn die Ausführung nicht möglich ist, Quellbeleg und verbleibende Unsicherheit angeben. Kein fingierter Alt-Screenshot. Ersatz und Altstand mit gleicher Aufgabe, vergleichbaren Daten, Schriftgrössen und Breiten prüfen.

## Pilot mit gezielten Gegenbeispielen

| Fall | Aktion | Erforderliches Ergebnis |
|---|---|---|
| Suchen und Filtern | Projekt per Name und ID finden, Status setzen, leere Menge erzeugen, Filter lösen, Detail öffnen und zurück | Ergebnis, Auswahl und Filter bleiben nachvollziehbar. Eine lokale Simulation verspricht keine ungetestete Browserhistorie |
| Accordion | Materialliste öffnen, Anreise ergänzen, Abmeldung geschlossen lassen | Zwei Antworten stehen gleichzeitig zur Verfügung. Die zweite Aktion entfernt die erste Information nicht |
| Button | Priorität und Grösse vergleichen, Beispiel per Tastatur aktivieren und deaktivierte Variante prüfen | Wirkung wird lokal bestätigt, keine echte Datei wird geladen. Drei Vergleichsgruppen bleiben auch bei Paketausfall verständlich |
| Toggle Group | Fett und Kursiv aktivieren und nur Fett ausschalten | Mehrfachauswahl bleibt möglich. Eine einzelne Ansichtsumschaltung würde diesen Test verfehlen |
| Calendar und Date Picker | Einen belegten Liefertermin und den gesperrten Folgetag mit Tastatur prüfen | Gesperrter Tag, Erklärung, bestätigtes Datum und Rückkehr stimmen. Bestehende Fokuswarnungen erst nach erfolgreichem Nachweis ändern |
| Diagramme | April und Juni ablesen, dieselben Werte in Hinweis und Textalternative vergleichen | Bei der dokumentierten Besuchsreihe stehen dort 73 und 214. Der Verlauf zeigt den Einbruch. Bei anderer fachlicher Reihe alle abhängigen Inhalte gemeinsam prüfen |
| Themes | Dieselbe Rolle vor und nach Themewechsel und bei zusätzlichem Fokus vergleichen | Eigene Tokenpaare, Ebenen und Fokus bleiben unterscheidbar. Die Farbpalette wird nicht versehentlich anstelle des Nutzungsmodus angezeigt |
| Projektpilot und Zusatzbereich | Zwischen vier Varianten wechseln, Zusatzbereich verlängern, verengen, entfernen und wiederherstellen | Die letzte Handlung bleibt sichtbar. Kein verschachtelter Bereich fängt den Tastaturweg dauerhaft ab |
| Globale Arbeitshilfe | Auswahlübung aus zwei Systemen aufrufen, suchen, auswählen, zurücksetzen | Identisches globales Ziel ohne private Daten und ohne Kopie je System |

## Prüfung jeder Welle

1. **Gestaltungsentscheidungen.** Kann eine UX-Fachperson direkt anhand der Probe zwischen zwei Alternativen wählen und die Konsequenz benennen? Ist das entscheidende Merkmal im Gebrauch sichtbar? Überschrift, Probe und Erklärung dürfen auf schmalen Bildschirmen nicht auseinanderfallen. Fachliche Abnahme und technische Tests getrennt dokumentieren.
2. **Browser.** Bei 320, 390 und 1200 CSS-Pixeln prüfen. Zusätzlich Vergrösserung, lange Texte und wenig Höhe. Überlauf innerhalb absichtlich breiter Datenbereiche zulassen, alle anderen Inhalte samt unterem Rand, Fokus und letzter Aktion erreichbar halten. Hell und Dunkel sowie reduzierte Bewegung prüfen, wo unterstützt.
3. **Bedienung.** Maus, Berührung und Tastatur mit Vorwärts- und Rückwärtsweg. Bei Auswahl, Dialog, Eingabe und Rückmeldung den relevanten Namen, Wert, Zustand und die Fokusfolge mit Screenreader prüfen. Statische Gegenüberstellungen eindeutig kennzeichnen. Keine Gleichsetzung einer simulierten Ansicht mit einem Bediennachweis.
4. **Fehlerfälle.** Fehlende Bindung, ungültige Version, deaktiviertes Modul, fehlendes Manifest, falscher Eintrag, nicht erreichbare oder gesperrte Origin, fehlende Initialisierung, Ressourcenausfall und abgeschnittene Höhe getrennt provozieren. Ausschliesslich in isolierter Umgebung. Keine funktionierende Probe und keine unbeteiligte Seite darf ausfallen.
5. **Portabilität.** shadcn und ein zweites eigenständiges System mit eigenen Rollen, Schriften und Inhalten vergleichen. Treno nur in einer autorisierten isolierten Kopie, alternativ ein unabhängiges Testsystem. Drittes synthetisches System mit anderen Slugs, anderer Reihenfolge, ohne Contract und ohne optionale Module anlegen. Keine Änderungen am Produktcode zur Einrichtung. Ein fremder Systemname in den Beispieldaten ist ein Fehler.
6. **Veröffentlichungsgrenze.** Unterschiedliche Fassungen und einen reinen Entwurf prüfen. Admin-Vorschau, anonymes Portal, Navigation, Direktlinks, Quellen, Suche, MCP, Export und statische Ausgabe inkl. Pfadpräfix kontrollieren. Keine privaten Bindungen in öffentlichen Antworten, Suchtreffern oder Caches. Ausführbare Beispiele erhalten eine verständliche semantische Entsprechung.
7. **Rundlauf.** Erneut aus dem freigegebenen Referenzstand exportieren, in einer leeren isolierten Installation importieren, wiederholen, den gezielten Konflikt mit einer lokalen Änderung prüfen und den vorigen Stand wiederherstellen. Daten, Dateien, erreichbare Beispielzustände, Anker und Weiterleitungen vergleichen.

## Abschlussbedingungen

- Jede Zeile im Seiteninventar hat einen überprüften Ausgang und eine eindeutige Entscheidung. Jeder historische Schlüssel, der zusätzliche Pilot und jede globale Zuordnung sind erfasst. Für bewusst abgelöste Funktionen ist die Zustimmung festgehalten.
- Für alle 69 Komponenteneinträge und das Ladepaket liegen Paket- und Funktionsnachweise vor. Alle 68 früheren Illustrationen haben einen fachlich gleichwertigen Ersatz, einen bestätigten eigenen Zweck oder eine begründete Freigabe zum Entfall. Button wird separat beurteilt. Jede der 142 ermittelten Vergleichsgruppen ist einzeln zugeordnet. Die Anzahl späterer Bilder oder Gruppen ist keine Zielquote.
- Kein nicht erklärter Ausfall im vorgesehenen Referenzbetrieb. Eine absichtlich deaktivierte optionale Funktion in einem anderen System ist mit brauchbarer Alternative zulässig. Kein ungelöster Verlust, keine fehlende Bedienaufgabe, keine unautorisierte Veröffentlichung und kein Widerspruch zwischen Bericht und Aufgabenliste.
- Ein technischer Teilabschluss darf offen gebliebene fachliche Fragen nicht als erledigt kennzeichnen. Ein grünes OpenSpec-Ergebnis bestätigt nur die Dokumentstruktur.
