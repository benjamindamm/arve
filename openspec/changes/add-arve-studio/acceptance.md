# Pilotabnahme und Abdeckung des Konzepts

Der [Prüfbericht](verification.md) ordnet den Fällen A bis Q die ausgeführten Tests und verbleibenden Praxisprüfungen zu. Der Dateipilot muss ohne Git, Anbieter, Payload und Datenbank bestehen. Der Git-Pilot wiederholt die gemeinsamen Fälle mit aktivem Adapter. Anbieter- und Auslieferungsfunktionen werden nur bei tatsächlich eingerichteter Integration als geprüft ausgewiesen.

## Erster Praxistest

Eine Designerin öffnet ohne installiertes Editorpaket die extern geänderte Seite „Button“ und die zugehörige Regel. Sie übernimmt einen Touch-Hinweis und lehnt ein neues Bild ab. Eine widersprüchliche Beschriftung gibt sie zur externen Korrektur zurück. Nach „Aktualisieren“ prüft eine zweite Person das Ergebnis und gibt beide Seiten einzeln frei. Vor der Übernahme bleiben Original und externer Vorschlag unverändert.

| Fall | Durchführung und erwarteter Nachweis |
|---|---|
| A · Bekannte Redaktion | Vergleich, Beispiele, private Notizen und Gespräch öffnen. Alle Statusfarben, verständliche Labels, Rahmen und Navigationspunkte bei Seitenwechsel und Einzelfreigabe prüfen. Die zweite Seite bleibt offen. |
| B · Dateitreue | Alle Referenzseiten ohne Änderung speichern und Bytes vergleichen. Bei einer Textkorrektur nur den betroffenen Bereich ändern. Unbekannte Daten und fremde Dateien bleiben intakt. |
| C · Privater Entwurf | Markdown und Bild nacheinander extern speichern. Unvollständige Vorschau sperren. Gleichen Dateinamen mit anderem Inhalt erkennen. Bei Ausfall Auswahl sichern und nach Neustart wiederherstellen. |
| D · Mehrere Systeme | Dieselbe lokale Story-ID in zwei Systemen prüfen, Einstellungen ausprobieren und unveränderte Quellen nachweisen. Drittes System konfigurieren. Storybook ohne Studio bauen. |
| E · Gemeinsame Arbeit | Unabhängige Beiträge zusammenführen, gleiche Eigenschaft visuell klären und währenddessen eine neue Änderung einspielen. Löschung, Verschiebung und unbekanntes Format ohne stillen Verlust behandeln. |
| F · Sichtbarkeit | Eindeutige Marker in Entwurf, Medium und persönlicher Notiz verwenden. Öffentliche Artefakte, Portal, Referenzindizes, Suchvorschläge, Medien, Cache und gegebenenfalls MCP prüfen. Unberechtigte Direktzugriffe und widerrufene Sitzungen müssen scheitern. |
| G · Neuprüfung | „Nur freigeben“ schreibt nur in den privaten YAML-Kopf. Verweis kopieren, Bild und Template ändern. Betroffene Seiten verlieren „Geprüft“, unabhängige behalten es. Ohne Status keine automatische Migration. |
| H · Übernahme | Basis, geändertes Original und Entwurf vergleichen. Wiederholung nach Abbruch lässt genau einen vollständigen Stand zurück. Kein „Veröffentlicht“ ohne aktiven Nachweis. |
| I · Datei allein | Ohne Git und Editorpaket starten. Externen Ordner mit und ohne belegte Basis öffnen. Fehlende Basis verhindert Freigabe. Übergabe mit zwei Konten nach Neustart und unsichere Schreibkoordination prüfen. |
| J · Zugang und Bedienung | Vier von fünf Designern sollen Vergleichen, Zusammenführen und Übergeben ohne Hilfestellung schaffen. Tastatur, Screenreader, Zoom, 320 und 390 Pixel Breite sowie Touch auf einem echten Gerät prüfen. Beispiel und Template mit der endgültigen Ausgabe vergleichen. |
| K · Git-Synchronisation | Zwei Arbeitsverzeichnisse verwenden denselben Branch. Gleichzeitige Änderungen, abgewiesene Übertragung, verlorene Bestätigung und erneuten Versuch prüfen. Beiträge und eindeutige Commit-Zuordnung nachweisen. |
| L · Externe Vorgänge | Aus demselben Commit nur den Text übernehmen. Bild und Quellbranch unverändert lassen. Separaten Antrag und Ziel kontrollieren. Externe Schliessung und selektive Wiederherstellung prüfen. |
| M · Adapterwechsel | Entwürfe mit offenen Fragen in beide Richtungen übertragen. Inhalte, Identitäten und Zugriffsrechte vergleichen. Fehlgeschlagene Umstellung zurücknehmen und fehlende Historie anzeigen. |
| N · Externe Prüfungen | Gemischten Antrag mit Anwendungscode, Dokumentation und zweitem System prüfen. Teilfreigabe, fehlende Anbieterberechtigung, doppelte Ereignisse und neue Zielrevision dürfen die Gesamtprüfung nicht umgehen. |
| O · Auslieferung | Fehler nach erfolgreicher Integration auslösen. Alte Ausgabe bleibt aktiv. Erneute Auslieferung derselben Fassung erzeugt keine zweite Integration. Ohne Auslieferungsdienst stattdessen Zustand „Übernommen“ nachweisen. |
| P · Betrieb und Qualität | Sicherungen, Ablauf privater Daten, Support sowie Suche und Laufzeit je Modus prüfen. |
| Q · Optionaler Editor | Text korrigieren, Bild mit Alternativtext hochladen, zuordnen, ersetzen und lösen. Ungültigen Upload ablehnen. Andere Verwendungen schützen. Erneute Prüfung, private Ablage, externe Lesbarkeit und Review nach Abschaltung nachweisen. |

Zielwerte aus dem Konzept sind Vorschläge. Vor Testbeginn zehn typische Fragen und erwartete Ziele festlegen. Mindestens neun sollen unter den ersten drei Treffern landen. Im vereinbarten Testprojekt das 95. Perzentil für lokale Eingabe unter 100 ms, Seitenwechsel unter zwei Sekunden und tatsächlich bestätigtes Speichern nach der Bündelung unter fünf Sekunden prüfen. Projektgrösse, Verbindung, Messpunkte und Fehlerfälle mitliefern. Lokale Zwischensicherung zählt nicht als empfangene Übertragung.

## Zuordnung der 73 Anforderungen

Die Kennungen beziehen sich auf das [Konzept](../../../docs/arve-studio-anforderungen.md). Die gemeinsame Abnahme erfolgt ohne Editor. Q gilt nur bei gewähltem Modul. Für die beiden Adapter gelten die gleichen fachlichen Standards.

| P0 aus dem Konzept | Normativer Einstieg | Aufgaben | Abnahme |
|---|---|---|---|
| UX01–UX04, UX07–UX09, EX01–EX02 | [Externe Beiträge](specs/studio-intake/spec.md) | 3.2–3.5, 4.1 | A, C, E, I, J |
| EX03–EX05, RV10 | [Vergleich und Anzeige](specs/studio-review/spec.md) | 3.4–3.6, 4.1, 5.4 | A, C, E, G, L |
| RV11 | [Seitenfreigabe](specs/studio-content/spec.md) | 2.2, 3.6 | A, G, H |
| DS01–DS05, MD01–MD06 | [Inhalt](specs/studio-content/spec.md) | 2.1–2.5, 5.2 | B, D, L |
| DS06–DS07, SU01–SU02, RV07 | [Vorschau](specs/studio-preview/spec.md) | 3.4, 4.2–4.4 | C, D, F, P |
| GI01–GI02, GI06 im Dateimodus | [Dateien](specs/studio-files/spec.md) | 3.1–3.8 | C, E, H, I |
| GI01–GI02, GI06–GI07 mit Versionsverwaltung | [Git](specs/studio-git/spec.md) | 5.1–5.6, 6.2 | K, L, M, N |
| GI03–GI05, RV01–RV06 | [Abgleich und Review](specs/studio-review/spec.md) | 3.5–3.7, 4.5–4.7, 6.2–6.3 | A, E, G, H, N, O |
| OP01–OP07 | [Betrieb](specs/studio-operations/spec.md) | 1.3–1.4, 5.1, 5.5, 6.1–6.5 | F, H, I, M, P |

## Abgegrenzte Folgevorhaben

Diese Punkte bleiben im Konzept erhalten. Sie sind keine Voraussetzung für den ersten Dateidurchlauf und müssen vor einer vollständigen Ablösung für den jeweiligen Kunden bewertet werden.

| Priorität und Kennungen | Gegenstand |
|---|---|
| P1 · UX05, UX10 | [Optionaler Basiseditor](specs/studio-editor/spec.md) für Text und Bilder, Aufgaben 7.1–7.3 und Zusatzabnahme Q |
| P1 · UX11, MD07 | Erweiterte Medienablage und parallele Vorschau mehrerer Themen, Breiten und Zustände |
| P1 · DS08–DS11 | Zusätzliche Designproben, Quell- und Tokenbeziehungen, vollständige Paket-, Modul-, Contract-, Profil- und Vorlagenpflege. Bestehende Bindungen sind bereits im Pilot zu schützen. |
| P1 · SU03–SU04 | Visuelle Pflege der Suchbegriffe und optionaler Zugriff auf die freigegebene Ausgabe über MCP |
| P1 · GI08–GI09 | Entwürfe aufteilen, Änderungen übertragen, weitere Anbieter und deren Schutzregeln anbinden |
| P1 · RV08–RV09 | Erweiterte Prüfwarteschlange, Benachrichtigungen und Wiederherstellung kompletter früherer Veröffentlichungen mit Abhängigkeiten |
| P1 · OP08–OP09 | Unternehmensgruppen, automatisierter Rechteentzug und vollständiger Systemlebenszyklus |
| P1 · MI01–MI04 | Separater Payload-Umstieg mit Inventar, geschützter Historie, isolierter Probe, Abgleich zweier realer Systeme, genau einer schreibenden Quelle und Rückkehrplan |
| P2 · UX06, UX12, DS12 | Erweiterte Blockbearbeitung, gleichzeitiges Schreiben mit Live-Cursorn sowie katalog- und skillgestützte Massenvorschläge |
