## Context

Die [Bestandsanalyse](analysis.md) trennt übertragbare Redaktionserfahrung von Payload-Zugriffen. Die entscheidende Grenze verläuft zwischen dem gemeinsamen Arbeitsablauf und der Art, wie ein Projekt dauerhaft gespeichert wird. Ein Kunde soll mit einem Ordner beginnen, später Git anschliessen und jederzeit reines Storybook ausliefern können.

## Goals / Non-Goals

Ziel ist die vollständige visuelle Prüfung externer Beiträge im Browser. Diese Installation braucht weder Editorpaket noch Git. Ein kleiner Editor für Text und Bilder kann später unabhängig vom Speicheradapter hinzukommen. Ein Seitenbaukasten, Anwendungscode, produktive Tokens, beliebiges MDX, synchrone Texteingabe und der Payload-Umstieg liegen ausserhalb des Piloten.

## Decisions

### 1. Ein Arbeitsablauf, zwei Speicheradapter

```text
Arve-Portal ── Änderungen prüfen ── Studio im Browser
                                  │
                       selbst betreibbarer Dienst
                   Rechte · Entwürfe · Prüfung · Abgleich
                         │                     │
                gemeinsames Quellformat     Vorschau und Suche
                         │                     │
                  Datei oder Git        privates Storybook
                         │
                  Übernahme ── Auslieferung ── aktiver Stand
```

Der Dienst arbeitet im Kundenumfeld. Er kann für einen lokalen Projektordner auf demselben Rechner laufen. Ein statisch ausgeliefertes Portal benötigt für Schreibaktionen einen erreichbaren, autorisierten Dienst. Es erhält keine Schreibgeheimnisse. Eine reine Leseinstallation benötigt weder Studio noch Git.

| Sichtbare Aktion | Dateien | Git | Zusätzliche Anbieterfunktion |
|---|---|---|---|
| Vorschlag öffnen | Private Kopie mit gesicherter Basis zuordnen | Branch und gemeinsame Basis mit Ziel ermitteln | Bestehenden Änderungsvorschlag zuordnen |
| Zwischensichern | Persönliche Auswahl und Notizen | Persönliche Auswahl und Notizen | Keine |
| Ergebnis sichern | Separate private Fassung | Separate Fassung, bei Bedarf eigener Branch | Prüfstand verknüpfen |
| Aktualisieren | Original und gemeinsame Kopie erneut lesen | Änderungen abrufen, Branch und Ziel abgleichen | Externe Ereignisse abgleichen |
| Prüfen | Ausgangslage, aktuelle Quelle und Entwurf | Gewählte Basis, aktuelles Ziel und Entwurf | Kommentar oder Prüfung verknüpfen |
| Übernehmen | Geprüfte Dateien gemeinsam zum neuen Stand machen | Geprüften Stand nach Zielregeln integrieren | Geschützten Änderungsantrag verwenden |
| Verlauf | Vergleich bis zur Übernahme, keine garantierte Historie danach | Commit-Historie und Wiederherstellung als neuer Entwurf | Anbieterentscheidungen anzeigen |
| Veröffentlichen | Nur mit angebundener Auslieferung | Nur mit angebundener Auslieferung | Aktiven Stand abfragen |

Die Administration wählt pro Projekt genau einen schreibenden Adapter. Die Oberfläche fragt Fähigkeiten wie gemeinsame Ablage, dauerhaften Verlauf, entfernte Synchronisation, externe Prüfung und Auslieferungsnachweis ab. Der Dienst prüft sie bei jeder Aktion erneut. Ein unerreichbarer Git-Server macht aus einem Git-Projekt niemals ein Dateiprojekt. In einem rein lokalen Ordner heisst die Bestätigung „Entwurf gespeichert“. Nur bei nachgewiesener gemeinsamer Ablage darf „Im Team gespeichert“ erscheinen.

### 2. Gemeinsamer Vertrag und Datenhaltung

Die folgenden Namen beschreiben den Entwurf einer Schnittstelle. Der Browser sendet Projekt-, System-, Seiten- und Entwurfskennungen, die gesehene Revision und eine Vorgangskennung. Er sendet weder Befehle noch frei wählbare Serverpfade.

| Operation des Dienstes | Ergebnis und Garantien |
|---|---|
| Projekt öffnen und auflisten | Erlaubte Systeme, Quellen, Fähigkeiten und Aktionen. Fehlende oder nur lesbare Quellen kenntlich machen. |
| Entwurf anlegen, öffnen, übergeben | Stabile Kennung, Basis, gemeinsamer Stand, persönliche Änderungen und Berechtigungen. Mehrere Seiten eines Systems pro Entwurf. |
| Lesen, vergleichen und aktualisieren | Unveränderliche Sicht auf Basis, gemeinsame Fassung, Original bzw. Ziel und lokale Änderung. Externe Abweichungen auch beim erneuten Öffnen erkennen. |
| Sichern und abgleichen | Nur den vereinbarten Änderungssatz gegen die erwarteten Revisionen übernehmen. Ergebnis bestätigt, ausstehend, neue Beiträge, ungültig oder verweigert. |
| Zur Prüfung geben und entscheiden | Genauen Stand einfrieren, Ausgabe belegen, offene Punkte und Person zuordnen. |
| Übernehmen, schliessen, wiederaufnehmen | Vorbedingungen erneut prüfen. Bei unklarem Ergebnis denselben Vorgang abfragen. Schliessen löscht keine fremde Arbeit. |
| Optional Verlauf und Wiederherstellung | Nur bei verfügbarer Historie frühere Inhalte als neuen Vorschlag übernehmen. |

Eine Revision ist für die Oberfläche ein undurchsichtiger Wert. Im Dateimodus umfasst sie Pfade, Inhaltshashes, Hinzufügungen, Löschungen und relevante Abhängigkeiten. Git liefert Commit- und Baumbezug. Eine ungesicherte Arbeitskopie hat zusätzlich eine eigene Version. Ein Zeitstempel allein genügt nie.

**Ohne eigene Datenbank.** Vorgeschlagene Ablage im privaten Arbeitsbereich des Dienstes, ausserhalb von Repository, öffentlichem Webroot und Exportquellen. Der Pilot hat einen schreibenden Dienst pro Projekt mit exklusiver Koordination. Strukturierte Dateien werden versioniert im Sinn eines dokumentierten Schemas und atomar ersetzt.

| Information | Führende Quelle |
|---|---|
| Fachinhalte, Medien, Navigation und Bindungen | Markdown, deklarative YAML-Dateien und freigegebene Assets im Projekt. Git versioniert dieselben Dateien. |
| Entwurfsname, Zuordnung, Basis, Bearbeitungsstand | Geschütztes Manifest je Entwurf. Im Dateimodus Basiskopie und Änderungen. Bei Git verweist das Manifest auf den Branch und bestätigte Revisionen. |
| Persönliche Zwischensicherung und Notizen | Getrennte, zugriffsgeschützte Dateien je Person und Projekt mit Lösch- und Aufbewahrungsregeln. Sicherungen zeitlich begrenzen. Keine privaten Inhalte im Teambranch. |
| Gespräch, Aufgaben, fachliche Entscheidungen | Standgebundene, geschützte Dateien je Vorgang. Bei angebundenem externem Review bleibt dessen Gespräch beim Anbieter. Nur Verweise und Abgleichstand lokal halten. |
| Rechte, Zugang und technische Prüfungen | Kundenidentität und geschützte Projektkonfiguration ausserhalb bearbeitbarer Quellen. Anbieter entscheidet zusätzlich über seine Integrationsregeln. |
| Laufende Übernahmen, Wiederholungen und Auslieferung | Kleines Dateiprotokoll je Vorgang mit Zustand und Ergebnis. Der Auslieferungsdienst belegt den aktiven Stand. |
| Suchindex, Vorschau, generierte MDX- und CSF-Dateien | Aus Quellen und Berechtigungen regenerierbar, nach Entwurf getrennt. |

Die gemeinsame Fachquelle bleibt ohne die Zusatzdateien vollständig lesbar. Ein Verlust der Zusatzdateien kann offene Entscheidungen betreffen. Deshalb gehören sie in die Sicherung. Fehlende Nachweise führen zu erneuter Prüfung. Keine eingebettete SQL-Datenbank, kein verpflichtender separater Such-, Sitzungs- oder Warteschlangendienst.

### 3. Erste Umsetzung mit dem Dateiadapter

1. Die Administration verbindet einen erlaubten Ordner. Studio prüft Lesbarkeit, Schreibgrenzen und sichere Übernahmemöglichkeiten. Anbieter, Git-Binärdatei und Repository-Metadaten sind entbehrlich.
2. Zu Beginn die gemeinsame Ausgangsfassung der betroffenen Dateien unveränderlich festhalten. Unbearbeitete Abhängigkeiten über ein Manifest binden. Später aufgenommene Seiten erhalten eine nachvollziehbare Basis. Vor jeder Prüfung den gesamten Abhängigkeitsstand abgleichen.
3. Externe Werkzeuge erhalten nur den vorgesehenen Entwurfsordner. Der Dienst liest gespeicherte Dateien ein. Basis, Prüfprotokoll und separate Ergebnisfassung bleiben vor externen Schreibzugriffen geschützt. Eine vorhandene Arbeitskopie braucht eine belegbare Zuordnung zur Basis.
4. Vor der Übernahme Original, gemeinsame Kopie und Prüfstand erneut lesen. Für parallel geänderte Dateien denselben visuellen Drei-Wege-Abgleich wie bei Git verwenden. Bei veränderter Ausgabe erneut prüfen.
5. Alle Zielinhalte vorbereiten und vollständig validieren. Bei einer Datei unter exklusiver Schreibkoordination im selben Dateisystem atomar ersetzen. Für mehrere Dateien einen konsistenten, vorbereiteten Verzeichnisstand über einen gemeinsamen Zeiger aktivieren oder alle Leser und Schreiber während einer protokollierten Transaktion ausschliessen. Auch unveränderte und fremde Dateien erhalten. Einzeln umbenannte Dateien ergeben allein keine atomare Gruppe.
6. Kann der Speicher konkurrierende Fremdschreiber oder einen sichtbaren Zwischenstand nicht ausschliessen, die betroffene Übernahme blockieren. Entwurf und Vergleich bleiben verfügbar. Eine Sperre nur innerhalb eines Browser-Tabs reicht nicht.
7. Nach einem Abbruch anhand des Vorgangsprotokolls den letzten vollständigen oder den bestätigten neuen Stand herstellen, bevor Lesezugriffe freigegeben werden. Erst nach Bestätigung technische Rückfallkopien gemäss Aufbewahrung entfernen. Das ist keine dauerhafte Versionsgeschichte.

### 4. Git ergänzt denselben Dienst

Jeder gemeinsame Entwurf entspricht einem zugeordneten Feature-Branch. Neue und ausdrücklich zugeordnete bestehende Branches sind möglich. Der Dienst verwendet getrennte Arbeitsverzeichnisse und lässt den Checkout des Kunden unangetastet. Nur vereinbarte Dateien in einen Commit aufnehmen. Autorenidentität, handelnde Person und Dienstkonto unterscheiden.

Vor jedem Speichern entfernte Änderungen und Zielstand ermitteln. Den gesehenen Stand mit der gemeinsamen Ausgangslage und den offenen Änderungen vergleichen. Nach erfolgreicher Validierung die Referenz nur gegen den erwarteten Vorgänger aktualisieren. Wird der Push abgewiesen, Beiträge erneut abrufen und neu abgleichen. Nach Verbindungsabbruch zunächst den entfernten Stand und die Vorgangskennung prüfen. Keine erzwungene Aktualisierung, kein blindes Wiederholen.

Git funktioniert ohne Anbieter-API mit den verfügbaren Git-Funktionen. Bei geschützten Zielbranches bleibt die Integration ausstehend, bis der verwendete Prozess sie bestätigt. Ein optionaler Anbieteradapter für Änderungsanträge, Prüfungen und Statusmeldungen kann später ausgetauscht werden. GitHub ist wegen des vorhandenen Projekt-Remotes ein möglicher erster Kandidat. Der Pilotkunde hat keinen Anbieter festgelegt.

### 5. Redaktionsansicht und visueller Abgleich

„Änderungen prüfen“ öffnet die Vorschläge zur aktuellen Seite. Die Übersicht bietet denselben Einstieg über alle berechtigten Systeme. Die bisherige Redaktion liefert Felder, Beispiele, persönliche Prüfung und Gespräch. Auf kleinen Bildschirmen stehen die Fassungen untereinander. Abschnitt, Fokus und Rückweg bleiben erhalten.

1. **Einlesen.** Beim Öffnen, auf „Aktualisieren“ und nach Dateiereignissen oder periodischem Abruf ermittelt der Dienst den extern gespeicherten Stand. Bei einem entfernten Git-Branch zählen nur dort verfügbare Commits. Der Browser benötigt keinen Zugriff auf das Dateisystem. Der Dienst kopiert Markdown, YAML, Navigation und referenzierte Medien in einen privaten Prüfstand und vergleicht die Manifeste vor und nach dem Lesen. Bei Abweichung erneut lesen. Bei fehlenden Bezügen oder laufendem Speichern Freigabe sperren und den letzten vollständigen Stand kennzeichnen.
2. **Vergleichen.** Die Basis ist eine gesicherte Ausgangskopie oder die eindeutige gemeinsame Git-Vorgängerversion. Fehlt sie, bleibt nur die Ansicht der verfügbaren Daten. Studio zeigt Änderungen des externen Vorschlags und des aktuellen Ziels gegenüber dieser Basis. Bei Bildern zählen Dateiinhalte und Zuordnung. Die Bildübersicht zeigt auch unveränderte Anhänge.
3. **Zusammenführen.** Auf einer separaten Kopie des aktuellen Ziels nur ausgewählte Änderungen anwenden. Unabhängige Zieländerungen erhalten. Bei Überschneidungen beide Varianten zeigen. Eine offene Frage sperrt den betroffenen Prüfstand. Verknüpfte Änderungen wie Bilddatei und Verweis gemeinsam validieren. Auswahl und Rücknahme verändern keine fremden Quellen.
4. **Freigeben.** Das Ergebnis im echten Template gegen den Zielstand zeigen. Quelle, Basis, Ziel, Auswahl, Ergebnis und Abhängigkeiten an die Entscheidung binden. Vor Freigabe und direkt vor Integration erneut vergleichen. Bei Abweichungen stoppen, neu berechnen und die neue Gesamtfassung bestätigen lassen. Nur belegbar unveränderte Einzelprüfungen bleiben gültig.
5. **Übernehmen.** Bei Teilauswahl in Git den ausgewählten Stand auf dem geprüften Ziel in einem eigenen Branch bereitstellen. Den Quellbranch unverändert lassen. Ein bestehender Antrag darf nur bei identischer Integrationsfassung verwendet werden. Ohne sicheren Weg bleibt die Übernahme blockiert.

**Optionaler Basiseditor.** „Korrigieren“ öffnet unterstützte Textfelder und die Bildzuordnung. Änderungen liegen als eigene Korrektur auf der geprüften Fassung und durchlaufen denselben Abgleich. Der Dienst prüft Uploads und sichert sie privat. Ein neues Bild erhält eine eigene Referenz, damit andere Verwendungen des bisherigen Bildes erhalten bleiben. Erst die Übernahme aktiviert die ausgewählten Dateien und Verweise gemeinsam. Ohne Modul bleiben Ansicht, Bildliste, Auswahl, Rückfragen und Freigabe vollständig verfügbar.

Eine gemeinsame Strukturprüfung erkennt auch semantische Widersprüche nach einem technisch erfolgreichen Abgleich. Der Dienst ändert gezielte Quellbereiche der Markdown-Datei und ihrer Begleitdateien. Unbekannte Inhalte bleiben unverändert oder sperren den betroffenen Schreibvorgang. Keine pauschale Neuformatierung. Der öffentliche Storybook-Index ermöglicht Auffinden und Auswahl. Nur eine geprüfte Zuordnung zum Quelldokument verleiht Bearbeitbarkeit.

### 6. Vorschau, Prüfung und Übernahme

Eine Vorschau kombiniert den aktuellen Zielstand mit der Auswahl im privaten Arbeitsbereich. Die Vorschau verwendet dieselben Templates und Generatoren wie die endgültige Ausgabe. Überholte Ergebnisse werden verworfen. Der veröffentlichte Host und sein Suchindex erhalten keine Entwurfsreferenzen. Ein privater Host verbindet nur erlaubte, passend versionierte Bibliotheken. Eine fremde Storybook-Installation darf lesbar bleiben, auch wenn sie keine Bearbeitungszuordnung oder keinen Kommunikationskanal anbietet.

Der bestehende Manager-Adapter bleibt eine optionale Portalhilfe. Für Feldrahmen und Abschnittssprünge liefert eine kontrollierte Vorschau stabile Zielkennungen über eine eng begrenzte Nachrichtenschnittstelle. Herkunft, Fenster, Entwurf und Revision müssen passen. Ohne diese Möglichkeit zeigt Studio den Feldvergleich ausserhalb der Vorschau und kennzeichnet die fehlende Zuordnung. Ungeprüfte Beispiele gelten niemals als erfolgreich getestet.

| Dimension | Beispiele für sichtbare Zustände |
|---|---|
| Speichern | Geändert, zwischengesichert, Entwurf gespeichert, Übertragung ausstehend, im Team gespeichert |
| Abgleich | Aktuell, neue Beiträge, Klärung erforderlich, extern geschlossen |
| Seitenstatus | Nicht eingeordnet, Entwurf, Zu klären, Im Review, Geprüft |
| Gesamtentscheidung | Offen, Änderungen angefordert, produktionsbereit |
| Übernahme | Ausstehend, blockiert, übernommen, fehlgeschlagen |
| Auslieferung | Unbekannt, wird veröffentlicht, veröffentlicht, fehlgeschlagen |

Der Nachweis verbindet den vollständigen Änderungssatz mit Quellrevision, Rendererversion, relevanten Abhängigkeiten, Vorlagen, Story-Referenzen, Beispielen und festgelegten Prüfbedingungen. Fachliche Entscheidungen gelten für den geprüften Umfang. Bei neuer Revision darf eine frühere Einzelprüfung nur mit belegter Gleichwertigkeit im betroffenen Umfang fortgelten. Anbieterregeln und Rechte werden immer neu geprüft. Vor Übernahme die tatsächliche Integrationsfassung einschliesslich zwischenzeitlicher Zieländerungen prüfen.

„Nur freigeben“ hält die Entscheidung fest. „Übernehmen“ aktualisiert die Fachquelle. „Freigeben und veröffentlichen“ kann die Schritte bei vorhandener Auslieferung zusammen anstossen. Die Aktionen bleiben einzeln nachvollziehbar. Ein erfolgreicher Commit, eine Dateiübernahme oder ein Merge ist kein Auslieferungsbeleg.

### Seitenweise Freigabe und Navigation

Das [Konzept](../../../docs/arve-studio-anforderungen.md) definiert die Anzeige je Status. Studio und die berechtigte Arve-Navigation lesen denselben Stand je System, Seite und Fassung. Ein privater Statusindex liefert die Punkte auch für ungeöffnete Seiten. Navigationseinträge beeinflussen den Rahmen der aktiven Seite nicht. Die äussere Umrandung bleibt auch bei eingebetteter Vorschau sichtbar und fängt keine Eingaben ab. Im Vergleich bezeichnet sie die aktive Ergebnisfassung. Beide Vergleichsseiten tragen eigene Labels. Öffentliche Indizes und das native Storybook brauchen keine internen Prüfdaten.

Der bestehende Markdown-Kopf erhält optional `editorial.status` und bei Freigabe `editorial.approval`. Zulässige Werte sind `draft`, `clarify`, `review` und `checked`. Fehlende Angaben bleiben beim Lesen unverändert. Ein unbekannter Wert erzeugt einen Prüfhinweis. „Änderungen anfordern“ setzt den betroffenen Stand auf `clarify`. Ein erneuter Prüfauftrag setzt ihn auf `review`. Nur der Dienst kann eine gültige Entscheidung zu `checked` hinterlegen.

Die undurchsichtige Kennung verweist auf einen geschützten Nachweis mit Projekt, System, Seiten-ID, prüfender Person, Zeitpunkt, Berechtigung, Inhalts- und Ausgabefingerabdruck. Für diesen Fingerabdruck nur die beiden Statusfelder ausnehmen, damit der Eintrag seine eigene Freigabe nicht entwertet. Alle fachlichen Metadaten, aufgelösten Medien, Stories und Vorlagen zählen mit. Den vollständigen Dateistand einschliesslich Freigabefeldern zusätzlich vor Übernahme prüfen. Bei ungültigem oder fremdem Verweis „Zu klären“ anzeigen. Geänderte Inhalte erneut als Entwurf vorlegen. Beim blossen Lesen bleiben die Quellen unberührt.

Eine Freigabe schreibt nur den privaten Ergebnisstand und seinen Nachweis. Beim Übernehmen werden die zugehörigen Köpfe zusammen mit den geprüften Inhalten aktiviert. Eine entfernte Seite wird über ihre bisherige Kennung und die geprüfte Löschung im Protokoll erfasst. Gemeinsame Änderungen erfordern gültige Entscheidungen aller betroffenen Seiten. Ein Ausfall des Nachweisspeichers blockiert neue Übernahmen, die bisherige öffentliche Ausgabe bleibt verfügbar.

## Risks / Trade-offs

- **Betrieb ohne Datenbank.** Dateisperren und Wiederanlauf müssen im Zielsystem funktionieren. Mehrere unabhängige Schreibinstanzen bleiben ausserhalb des Piloten.
- **Direkter Dateizugriff.** Personen mit Zugriff auf ein Repository oder einen privaten Ordner unterliegen dort den Rechten der Infrastruktur. Studio schafft keine Mandantentrennung für solche Zugriffe.
- **Dateitreue.** Eine allgemeine Markdown-Serialisierung kann Kommentare und Reihenfolge verändern. Gezielte Änderungen für Zusammenführung und optionale Korrekturen am echten Bestand nachweisen.
- **Vorschau aus fremden Quellen.** Ausführung von Builds in einer getrennten Umgebung ohne Schreibrechte und ohne Zugangsdaten des Redaktionsdienstes. Keine ungeprüften Skripte im Dienst.
- **Verworfene Alternative.** Direktes Überschreiben beim Speichern entfernt die Ausgangslage, erschwert den Vergleich und gefährdet Änderungen anderer. Eine Arbeitskopie ist deshalb auch ohne Git Teil des Entwurfs.

## Migration Plan

Mit isolierten Dateikopien beginnen. Nach erfolgreichem Durchlauf denselben Test über Git wiederholen. Vor einem Adapterwechsel Schreibzugriffe pausieren, offene Entwürfe samt Basis, persönlichen Daten und Prüfstand sichern, Zuordnungen vorab vergleichen und nur bei vollständiger Übernahme umschalten. Unklare Fälle bleiben im alten Modus zugänglich. Bei Rückkehr zuerst neue Beiträge sichern und abgleichen. Ein Wechsel ohne Git ersetzt keine verloren gegangene Versionsgeschichte. Die laufende Payload-Redaktion bleibt bis zu einem separat beauftragten Umstieg unverändert.

## Open Questions

Vor dem ersten Kundeneinsatz klären, welche Dateisysteme sichere Übernahmen erlauben, welche Identitätsverwaltung und Aufbewahrungsfristen gelten und wie die Auslieferung bestätigt wird. Vor der Anbieterintegration den Pilotanbieter und die personenbezogene Freigabe festlegen. Vor einem späteren Umstieg festlegen, welche Altfassungen bearbeitbar bleiben. Diese Entscheidungen verhindern den lokalen Dateipiloten mit Testdaten nicht.
