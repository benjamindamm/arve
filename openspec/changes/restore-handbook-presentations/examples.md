# Können die 69 Containerbeispiele die frühere Illustration ersetzen?

**Ziel** ist eine bessere Demonstration derselben Gestaltungsentscheidung. Die frühere Illustration dient als fachliche Referenz. Wenn die neue Probe alle notwendigen Zustände vermittelt, entfällt die doppelte Abbildung im normalen Lesefluss. Eine erklärende Variante, ein dauerhaft sichtbarer Wert oder ein Vergleich mehrerer Zustände braucht gegebenenfalls eine eigene kompakte Darstellung.

**Methode.** Beispielabschnitte des [Snapshots](../../../scripts/content/handbook-snapshot.json) und die dort hinterlegten Props wurden mit der [Zuordnung im Beispielpaket](../../../examples/shadcn-examples/src/examples/index.ts), dem [Paket-Host](../../../examples/shadcn-examples/src/main.tsx) und den Implementierungen unter [examples](../../../examples/shadcn-examples/src/examples/) verglichen. Der Vergleich betrifft die Quelltexte des Pakets 1.0.0. Die lokale Installation zeigt den Ausfall des Pakets. Aus dem Quelltext folgt keine Abnahme in der eingebetteten Laufzeit.

Im Seed sind bei 65 Einträgen die Props leer. Vier enthalten Angaben zu Button, Input, Checkbox oder Switch. Der bestehende Host übergibt ein Label. Andere Datensätze, Zustandsfolgen und Auswahlregeln benötigen in diesen Fällen eine bewusst versionierte Anpassung auf der Paketseite. Eine neue Einstellung im Seitentemplate reicht dafür nicht aus.

**Einstufung** nach dem vorrangigen Unterschied, als redaktionelle Bewertung.

- **F · 21 Fälle mit anderer Funktion oder fehlendem entscheidenden Zustand.** Vor einem Austausch muss der konkrete fachliche Unterschied behoben sein.
- **D · 43 Fälle mit anderen Daten, anderem Kontext oder fehlenden Darstellungsdetails.** Bestehenden Mechanismus prüfen und den Fall passend ausarbeiten.
- **N · 5 Fälle mit naher Übereinstimmung.** Ergänzung und Nachweis bleiben erforderlich.

Ein abweichender Beispieltext ist für eine allgemeine technische Zusatzdemo zulässig. Sobald das Beispiel die Anleitung oder die frühere Illustration ersetzen soll, muss es die beschriebene Entscheidung selbst vermitteln. Die Tabelle nennt im ersten Teil der jeweiligen Zeile den Befund und anschliessend die empfohlene Übernahme. Historische Warnhinweise bleiben bis zur Prüfung sichtbar.

| Eintrag | Einstufung | Aufgabe im Handbuch | Paketstand und nötiger Abgleich |
|---|---|---|---|
| `accordion` | F | Fragen vor dem Kursbesuch | Zwei technische Fragen, nur eine offen. Drei Kursfragen mit Materialliste als Start und gleichzeitig lesbarer Anreise nachbilden. |
| `alert` | F | Speicherfehler verständlich auffangen | Allgemeiner Hinweis zur Veröffentlichung. Bestätigte Ablehnung, erhaltene Eingaben und lokales Wiederholen zeigen. |
| `alert-dialog` | D | Ein Projekt endgültig löschen | Projektlöschung mit Abbruch vorhanden. Konkretes Projekt, Verlustumfang und Ergebnis der lokalen Bestätigung ergänzen. |
| `aspect-ratio` | D | Eine Vorschau für einen Ausflug | 16:9-Fläche mit Zahl. Landschaftsbild samt unabhängigem Titel und Bildausschnitt prüfen. |
| `attachment` | F | Zwei Belege zu einem Spesenantrag | Eine Datei contract.json. Zwei Belege mit unterschiedlichem Übertragungszustand und lokalem Wiederholen zeigen. |
| `avatar` | D | Eine Ansprechperson für den Projektbericht | Initialengruppe und Überlauf. Person mit Namensbezug, Ersatzbild und separater Erreichbarkeit zeigen. |
| `badge` | D | Dokumente nach Bearbeitungsstand überblicken | Vier isolierte Statuslabels. Status an die richtigen Dokumentenzeilen binden. |
| `breadcrumb` | D | Vom Schulhaus zur Projektübersicht | Drei Stufen mit Komponentenbegriffen und Ankern. Projektpfad und echte Rückziele im Beispiel herstellen. |
| `bubble` | D | Eine Rückfrage zum Bericht | Frage und Antwort über Arve. Sprecher am Berichtsdialog auch im Umbruch benennen. |
| `button` | F | Button ausprobieren | Aktionsgruppe mit Label, aber ohne die versprochene Aktivierungsrückmeldung. Klick, Eingabe und Leertaste lokal bestätigen, deaktiviert ohne Wirkung. |
| `button-group` | F | Zwei Aktionen am Monatsbericht | Tag, Woche und Monat legen Auswahl nahe. Zwei gleichrangige Berichtsbefehle zeigen und von Auswahl abgrenzen. |
| `calendar` | F | Liefertermin mit sichtbarer Bestätigung | Dynamisches Tagesdatum. November 2026, 12. gewählt und 13. gesperrt, Erklärung und sichtbare Bestätigung herstellen. Fokuswarnung beachten. |
| `card` | D | Projektstand mit klarem nächsten Schritt | Allgemeiner Projektstatus mit Öffnen. Zieldaten und nächste Handlung der Bibliothekskarte nachvollziehbar verbinden. |
| `carousel` | D | Drei Berichte zum Monatsabschluss | Drei nummerierte Flächen. Drei erkennbare Berichte mit Positionsangabe und korrekten Grenztasten zeigen. |
| `chart` | D | Monatswerte mit jederzeit lesbaren Zahlen | Wiederverwendete Balken mit anderen Monatswerten. Zahlen ständig als Text zugänglich machen. |
| `chart-area` | D | Sechs Monate, ein deutlicher Einbruch | April 273 statt 73 und Juni 264 statt 214 verfälschen den Einbruch. Reihe und Beschriftung angleichen. |
| `chart-bar` | D | Desktop-Besuche im ersten Halbjahr | Dieselben abweichenden Monatswerte. Februar, Minimum und Tabelle an denselben Datensatz binden. |
| `chart-line` | D | Besucherzahlen mit erkennbarem Rückgang | Der dokumentierte Rückgang fehlt in dieser Stärke. Verlauf aus der beschriebenen Reihe ableiten. |
| `chart-pie` | D | 200 Anmeldungen, drei Eingangskanäle | Vier Komponentengruppen statt drei Anmeldekanälen. 100, 60 und 40 auf das Total 200 beziehen. |
| `chart-radar` | D | Sechs Monate, eine Besuchsreihe | Vier Bereiche mit Abdeckung. Sechs Monatsachsen mit den dokumentierten Besuchswerten prüfen. |
| `chart-radial` | D | Anfragen nach Eingangskanal | Ein Wert «Geprüft» mit 72. Alle fünf Eingangskanäle mit vergleichbarer Skala zeigen. |
| `chart-tooltip` | D | Ein Datum, zwei Aktivitätswerte | Monatsreihe statt Aktivitätstage. Die beiden Werte des 15. Juli gemeinsam erreichbar machen. |
| `checkbox` | F | Inhalte für einen Export wählen | Ein Abonnement. Drei unabhängige Exportoptionen mit zwei Haken und einer freien Option zeigen. |
| `code-block` | D | Eine Konfiguration übernehmen | Kurzes TSX-Beispiel. Konfiguration mit Dateiname, Zeilenbezug und kopierbarem Inhalt einsetzen. |
| `collapsible` | D | Ein Projekt mit ergänzenden Angaben | Allgemeines Aufklappen. Permanenten Projekttitel und Status ausserhalb des wechselnden Teils erhalten. |
| `combobox` | D | Einen Abholort eingrenzen | Komponentenwahl. Zwei Treffer auf Bern, Hervorhebung und bestätigte Auswahl unterscheiden. |
| `command` | D | Aktionen für einen Bericht | Allgemeine Befehle. Passende Berichtsbefehle mit Tastatur auswählen und lokale Ausführung sichtbar machen. |
| `context-menu` | F | Ein Bericht mit sichtbarem Aktionszugang | Rechtsklickfläche für Kopieren, Teilen und Löschen. Einen sichtbaren alternativen Zugang zu denselben Berichtsaktionen anbieten. |
| `data-table` | F | Zahlungen nach E-Mail filtern | Sortierung einer Komponentenliste. Zahlungen nach E-Mail filtern, sortieren und mit Auswahl und Seitenausschnitt prüfen. |
| `date-picker` | F | Ein Lieferdatum mit einer Sperre | Leeres Datum ohne sichtbare Sperre. Festen Liefertermin, gesperrten Folgetag, Erklärung und Fokuskorrektur prüfen. |
| `dialog` | F | Beispiel: ein Projekt umbenennen | Komponente prüfen ohne Eingabefeld. Namen vorbelegen, ändern, lokal übernehmen und unverändert abbrechen. |
| `drawer` | F | Filter öffnen, auswählen und übernehmen | Filterbegriffe als Text. Auftragsfilter tatsächlich auswählen, anwenden und verwerfen. |
| `dropdown-menu` | F | Ein Bericht mit Aktionen und Ansicht | Aktionsliste ohne die beschriebene Ansichtssteuerung. Befehle und persistierende Auswahl unterscheidbar machen. |
| `empty` | F | Der erste Dokument-Upload | Keine Suchergebnisse mit Filteraktion. Unbenutzten Dokumentbereich und ersten Upload als anderen Fall abbilden. |
| `field` | D | Eine Kontaktadresse korrigieren | Projektname und fehlerhafte Kennung. Fehler und dauerhafte Hilfe beim Korrigieren einer Kontaktadresse nebeneinander erhalten. |
| `hover-card` | D | Ein Profil vor dem Öffnen ansehen | Arve-Vorschau. Profilziel mit Name, Rolle und unabhängig erreichbar bleibendem Link zeigen. |
| `input` | N | Ein Projekt verständlich benennen | Projektname passt. Dauerhafte Hilfe und verständliche Korrektur am gleichen Feld ergänzen. |
| `input-group` | D | Bericht suchen und Betrag erfassen | Website mit Protokollpräfix. Suchwert, Symbol und Betragszusatz anhand der zwei beschriebenen Aufgaben zeigen. |
| `input-otp` | N | Sechs Ziffern aus einer Nachricht | Sechs Plätze vorhanden. Beschriftung, Hinweis, Einfügen und Korrektur der sechs Ziffern prüfen. |
| `item` | D | Ein Bericht mit eigener Aktion | Dateizeilen mit Öffnen. Geschäftsjahr, Seitenzahl und getrennte Berichtsaktion zuordnen. |
| `kbd` | D | Ein Hinweis neben «Speichern» | Tastenkürzel mit Befehlstaste. Plattform kennzeichnen, dokumentierte Ctrl-S-Kombination mit sichtbarer Aktion verbinden. |
| `label` | D | Kontaktangaben mit klaren Erwartungen | Ein Feld mit generischem Label. Pflicht und optionale Angabe im selben Beispiel erkennbar machen. |
| `marker` | D | Neue Beiträge im Verlauf abgrenzen | Einzelne Marke «Neue Antwort». Trennlinie zwischen gelesenen und neuen Nachrichten in Kontext setzen. |
| `menubar` | D | Ein Bericht mit Datei-Menü | Datei und Bearbeiten mit Standardbefehlen. Speichern und Exportieren am Bericht auffindbar machen. |
| `message` | D | Eine Antwort mit Dokument | Kurze Frage und Antwort. Metadaten, Supportrolle und Dokument derselben Nachricht zuordnen. |
| `message-scroller` | F | Eine frühere Abmachung nachlesen | Feste Nachrichtenliste. Beim Nachlesen eine neue Nachricht hinzufügen und Leseposition samt Rückweg prüfen. |
| `native-select` | D | Eine Region für das Formular wählen | Rollenauswahl. Region Schweiz vorwählen und Wechsel mit der nativen Bedienung testen. |
| `navigation-menu` | D | Berichte öffnen, Übersicht behalten | Komponentenkategorien. Aktuelle Übersicht und geöffnete Berichtsziele getrennt kenntlich machen. |
| `pagination` | N | Belege mit sichtbarer Position | Seite 2 markiert, Ziele als Anker. Den Inhalt des Belegarchivs und die Randfälle beim Wechsel prüfen. |
| `popover` | F | Einen Projektnamen ändern | Nur Veröffentlichungshinweis. Projektnamen im Feld bearbeiten, speichern und ohne Änderung schliessen. |
| `progress` | D | Ein Upload mit erkennbarem Umfang | Import mit 64 %. Beim Upload 8 von 20 MB und 40 % aus derselben Datenquelle ableiten. |
| `questionnaire` | F | Einen Projektbericht einrichten | Eine Paketfrage. Drei zusammengehörige Fragen mit optionalem Teil und nachvollziehbarem Abschluss zeigen. |
| `radio-group` | D | Eine Zustellart auswählen | Standard und Kompakt. Drei Lieferalternativen mit gemeinsamer Frage, genau einer aktiven Wahl und Tastaturweg. |
| `scroll-area` | D | Projektaktivitäten neben den Stammdaten | Zwölf nummerierte Einträge. Aktivitätsliste neben bleibenden Stammdaten bis zum Ende bedienen. |
| `select` | D | Versandart ändern | Rollenliste. Standardversand als bestätigten Wert beim Hervorheben von Express bis zur Übernahme erhalten. |
| `separator` | D | Kontaktdaten und Versand auseinanderhalten | Vertikale Trenner zwischen Begriffen. Den Übergang zwischen Kontakt und Versand auch mit Umbruch zeigen. |
| `sheet` | F | Einen Projektnamen ändern | Seitliche Einstellungen mit Text. Echte Namenseingabe samt Speichern, Abbrechen und Rückkehr bereitstellen. |
| `sidebar` | D | Berichte neben der Übersicht | Arve-Leiste mit aktivem Komponentenbereich. Berichtsnavigation und aktive Übersicht an den Inhalt koppeln. |
| `skeleton` | D | Eine Kontaktliste kündigt ihren Inhalt an | Ein Porträtplatzhalter. Zwei Kontaktzeilen und zugehörige Ladeinformation gemeinsam zeigen. |
| `slider` | D | Lautstärke mit verständlicher Skala | Deckkraft bei 40. Lautstärkewert mit Prozentangabe, Skalenenden und laufender Aktualisierung verbinden. |
| `spinner` | N | Kontakte werden geladen | Ladetext vorhanden. Konkreten Kontaktabruf, zugängliche Bezeichnung und ruhige Darstellung prüfen. |
| `switch` | N | Benachrichtigungen für einen Arbeitsbereich | Benachrichtigungen als Label vorhanden. Wirkung und Geltungsbereich beim Umschalten nachvollziehbar machen. |
| `table` | D | Raumnutzung auf einen Blick | Komponentenstatus. Drei Räume mit ausgewiesenen Einheiten und ausgerichteten Zahlen vergleichen. |
| `tabs` | D | Ein Bericht, zwei Blickwinkel | Übersicht und technische Details. Zwei Sichtweisen auf denselben Monatsbericht zeigen. |
| `textarea` | D | Eine Rückmeldung verständlich erfassen | Generische Nachricht mit Platzhalter. Dauerhafte Frage und Hilfestellung beim Schreiben der Rückmeldung erhalten. |
| `toast` | F | Eine archivierte Notiz wiederfinden | Erfolgsmeldung zum Speichern. Archivierung, Fundort und tatsächlich ausführbare Folgeaktion als lokalen Vorgang zeigen. |
| `toggle-group` | F | Formatierungen beim Schreiben | Einfachwahl zwischen Ansichten. Fett und Kursiv müssen gleichzeitig aktivierbar sein. |
| `tooltip` | D | Speichern bleibt auch ohne Hinweis verständlich | Kopieren mit Linkhinweis. Eigenständigen Namen und denselben Hinweis für Dokument speichern prüfen. |
| `trace` | F | Ein Bericht wartet auf die Verbindung | Erfolgreiche, aktive und ausstehende Schritte. Fehler der Berechnung sichtbar machen und den Export als wartend erklären. |

## Abnahme für den Ersatz

Zu jeder Zeile die alte Illustration oder den alten Codefall, den fachlichen Text, die neue Paketversion und einen beobachteten Endzustand zusammen prüfen. Eine sichtbare Fehlermeldung des Containers zählt als Ausfall. Eine funktionierende, aber fachlich andere Demo zählt als offener Abgleich. Erst nach bestandenem Vergleich kann die alte Illustration als Hauptbeispiel entfallen. Die ursprüngliche Quelle und die vorherige Paketbindung bleiben für Rückverfolgung und Wiederherstellung erhalten. Für rein visuelle Elemente ist eine echte, passend gerenderte Komponente ohne künstlich erfundene Klickfunktion ausreichend.
