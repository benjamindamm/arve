# Entwurf der Wiederherstellung

## Entscheidung 1 – Die Leseraufgabe ist die Vergleichseinheit

Eine Seite kann eine behobene Live-Demo und zugleich fehlende Variantenvergleiche haben. Deshalb wird pro Funktion eine eigene Zeile im späteren Abnahmeprotokoll geführt. Beispiel für «Suchen und Filtern» ist die Rückkehr von einem Treffer in eine eingeschränkte Liste. Ein Bild der Liste beantwortet die Frage nach dem Erhalt der Suche nicht.

Vor jeder Änderung werden vier Quellen nebeneinander gelegt. Das sind das ausgelieferte Dokument samt Entwurf, der exportierbare Bestand, die frühere Implementierung und das aktuelle Ergebnis. Historische Komponenten, Assets, Texte, Tastaturfolgen, Grenzfälle und Quellen zuerst wiederverwenden. Die ältere Version ist ein Beleg und darf bei nachgewiesenen Schwächen verbessert werden. Neuere bessere Inhalte bleiben geschützt. Ein überholter Vergleich kann mit dokumentiertem Grund und Freigabe entfallen.

Eine fehlende Darstellung löst zunächst eine technische Diagnose aus. Nur wenn sich die Gestaltungsaufgabe geändert hat, Material fehlt oder die frühere Anleitung fachlich mangelhaft ist, erhält die Redaktion einen begrenzten Änderungsauftrag. Ein Autoren-Skill beschreibt diese Arbeit. Er wählt keine Laufzeitansicht.

## Entscheidung 2 – Vier Ebenen getrennt halten

| Ebene | Führende Daten | Entscheidung |
|---|---|---|
| Struktur | Seitentyp, Kapitelrolle, kanonische Abschnittsschlüssel | Welche Informationen gehören zusammen? |
| Seitenansicht | Explizite Darstellungs-ID und genaue Version aus der vorhandenen Modulregistry | Braucht die ganze Seite ein besonderes Verhalten, etwa Suche im Katalog? |
| Abschnitt | Stabile Block-ID, fachlicher Abschnitt, Reihenfolge, typisierter Inhalt | Welche Skala, Probe oder Gegenüberstellung erklärt die Entscheidung? |
| Laufende Übung | Beispielpaket, Version, Eintrag, Props-Schema, erlaubte Herkunft und Textalternative | Ist echte Eingabe oder Zustandsänderung notwendig? |

Die Standardansicht muss alle darstellbaren Blöcke erhalten. Bestehende Module, validierte CMS-Blöcke und die vorhandene Beispielauflösung haben Vorrang. Keine zweite Registry, keine Ausführung von CMS-Code, kein Laden gelieferter React-Dateien im Portal. Die sieben bisherigen Bindungen bleiben gültig. Eine neue Bindung braucht begründete seitenweite Anforderungen, erlaubte Typen, Eingabevertrag, Version, Textdarstellung und definierte Fehlerfälle.

**Auswahlverfahren für die spätere Umsetzung**

1. In der veröffentlichten oder ausdrücklich autorisierten Entwurfsfassung Seitentyp und Bindung feststellen. Gebundene Darstellung gegen Version, unterstützten Typ und wirksame Modulkonfiguration prüfen. Fehlende Bindung ist ein zulässiger Standardfall.
2. Für jede Sektion Text, zulässige Blöcke und explizite Referenzen auflösen. Gefüllte Abschnitte und Abschnitte mit einer Probe genau einmal anzeigen. Eine leere Textangabe darf eine Probe nicht verschlucken. Vollständig leere Abschnitte entfallen.
3. Bei einer gebundenen Darstellung dokumentieren, welche Blöcke sie übernimmt. Nicht übernommene Inhalte in nachvollziehbarer Reihenfolge über den Standardpfad ausgeben. Keine Auswahl über den ersten Treffer, benachbarte Texte oder den letzten Array-Eintrag. Unbekannte Bestandszuordnungen als verfügbare Inhalte mit redaktionellem Hinweis erhalten.
4. Fachlich unterschiedliche Objekte getrennt lassen. Gleicher Absatz im alten und im kanonischen Feld braucht eine geprüfte Zuordnung. Kein automatisches Löschen anhand ähnlicher Texte. Quellen, Alternativtexte, Bildunterschriften, Verweise und Anker behalten.
5. Bei fehlenden, unzulässigen oder deaktivierten Beiträgen die erlaubte Alternative und eine redaktionelle Diagnose liefern. Ungültige neue Bindungen nach bestehendem Vertrag zurückweisen. Die bisherigen Lesepfade müssen fehlerhafte historische Daten vertragen. Keine implizite Aktivierung und kein Wechsel auf eine neuere Paketversion.

## Entscheidung 3 – Was wiederverwendbar sein muss

| Bedarf | Zuerst prüfen | Fehlende Fähigkeit und Daten |
|---|---|---|
| Abstufung und Messung | Vorhandene Abstands- und Typografieblöcke | Rollen, Einheit, Messbezug, Stufen, tatsächliche Ausgabe und Vergleich an gleichem Inhalt. Verstellbare Dichte nur als Übung |
| Form, Icons und Zustände | Bestehende Proben, Varianten- und Zustandsdaten, Produktbeispiele | Gegenstand, Vergleichsachse, geordnete Fälle, Kennzeichnung des Ausgangsfalls, Bildalternative, Herkunft und Text. Mehrere Fälle pro Abschnitt |
| Farbrollen und Themes | Bestehende Farbseite mit Paletten- und Nutzungsmodus | Gesonderte explizite Nutzungsperspektive, eigene Paare, Flächen, Ebenen, Fokus, Messgrundlage und Zustände. Fehlende Rollen auslassen. Keine fremde Standardpalette einsetzen |
| Komponentenseite | Gemeinsames Abschnittsmodell, heutige Medien, Vergleiche, Demo und Contract-Belege | Unabhängige Darstellungen für erklärende Probe, Live-Beispiel, Varianten, Zustände und Quellen. Aus Contract abgeleitete Daten mit Revision exportieren oder als redaktionelle Daten hinterlegen. Ohne Contract nutzbar |
| Entscheidungsablauf | Workflow-Studie und Meldungsvergleich | Geordnete Schritte, Auslöser, sichtbare Reaktion, Ergebnis und Alternativpfad. Zum Ausprobieren ein echtes Paket mit lokaler Zustandsführung |
| Eingabe, Filter, Dialog und Bewegung | Versionierte Beispielpakete und vorhandenes Einbettungsprotokoll | Startzustand, begrenzte Beispieldaten, definierte Aktionen, Reset, Ergebnis, Tastaturweg und ruhige Alternative. Keine generische Programmiersprache in den Daten |
| Anordnung | Layoutproben und aufgelöste Karten | Regionen, Reihenfolge, Breiten, zulässige Varianten, Testinhalt und Grenzfälle. Vergleichbare Rahmen für lange Texte, wenig Platz und Scrollgrenzen |
| Kataloge und Leitfäden | Bestehende Katalog- und Leitfadenansichten | Ziele, Kategorie und Vorschau explizit pflegen. Regel, Visualisierung und Beleg verknüpfen. Kein Schluss von URL oder Blockname auf eine Ansicht |

Diese Tabelle beschreibt Fähigkeiten. Ob ein vorhandener Block genügt, entscheidet der Pilot anhand des [Abnahmeplans](acceptance.md). Erst eine nachgewiesene Lücke rechtfertigt ein neues Schema. Neue Beispiele klein und direkt neben der Regel halten. Echte Texte, Vektoren und native Bedienung bevorzugen. Kein dekorativer Anwendungsrahmen, erzwungenes «Do»-Bild oder vergrössertes Mockup anstelle einer brauchbaren Probe. Gleiches Motiv und gleicher Inhalt, wenn nur eine Variable verglichen wird.

### Beispiel einer Zuordnung ohne neues Payload-Schema

Für ein unabhängiges System erhält der Abschnitt «Varianten» zwei benannte Gruppen mit stabiler Identität. Eine zeigt die Gewichtung einer Aktion, eine die Grössen. Jede Gruppe trägt Fälle mit eigenem Wert, Beschriftung, Einsatzgrenze und Quelle. Der Abschnitt «Beispiel» enthält zusätzlich eine lokale Simulation mit Anfangswert, Auswirkung und Rücksetzmöglichkeit. Fällt das Paket aus, bleiben beide Gruppen und die Erklärung der Simulation erhalten. Ein anderes System kann stattdessen nur zwei Grössen und keine Gewichtung haben. Ein drittes kann rein redaktionell ohne Contract und ohne Paket arbeiten.

### Grenze zwischen Daten und Produkt

Systeminhalte, Tokens, Illustrationen, Rollenbezeichnungen, Datensätze, Beispielbindungen und fachliche Zuordnungen gehören zum exportierbaren Systembestand. Laufzeitcode darf nur allgemeine Datenverträge, neutrale Darstellung und sichere Bedienung bereitstellen. Bestehende Erkennung über fest verdrahtete Bibliotheksrevisionen, Beispiele, Dateinamen und Blocknamen dient der historischen Analyse und gegebenenfalls einem einmaligen Importwerkzeug. Sie darf keine neue Abhängigkeit im Laufzeitpfad werden. Ein Systemwechsel erfordert keinen Neubau des Portals. Kundenspezifische Beispielartefakte laufen getrennt.

Globale Leitfäden bleiben versionierte Arve-Inhalte mit `pageScope: global`. Allgemeine Proben dürfen dort dieselben neutralen Darstellungsfunktionen nutzen. Verweise aus einem System erzeugen weder eine Inhaltskopie noch eine neue Adresse. Systemkonfiguration darf nicht versehentlich globale Hilfen freischalten oder verändern.

### Übergang von der Illustration zum besseren Containerbeispiel

Die neue Probe übernimmt die fachliche Szene der alten Illustration und macht die entscheidende Änderung erfahrbar. Ein zweites allgemeines Demo unter demselben Text würde die Lücke vergrössern. Für eine prüfbare Übergabe hält die Redaktion Ausgangslage, Beschriftungen, veränderbare Werte, Einschränkungen, erwartetes Resultat und die Aussage bei Ausfall zusammen. Das Paket führt die Interaktion aus und erhält nur die für seinen Eintrag validierten Daten. Wo mehrere Darstellungen dieselben Werte erläutern, verwenden sie eine gemeinsame Datenquelle oder einen nachgewiesenen Gleichheitsvergleich.

| Pilot | Was aus der bisherigen Referenz erhalten bleibt | Was der Container zusätzlich leisten soll | Was getrennt bleibt |
|---|---|---|---|
| Kursfragen | Material sichtbar, zwei weitere Fragen geschlossen | Zweite Antwort öffnen, erste bleibt lesbar, jede einzeln schliessbar | Entscheidung, wann mehrere Antworten sinnvoll sind |
| Monatsverlauf | Sechs belegte Werte, April als Tiefpunkt | Einzelwert per Zeiger und Tastatur erreichen, Markierung und Zahl gemeinsam aktualisieren | Ständig erreichbare Zahlen und Vergleich der Darstellungsformen |
| Aktionsgruppe | Gewichtung, Grössen und Unterschied zwischen verfügbar und deaktiviert | Auslösen lokal bestätigen, erneute Bedienung erlauben, keine echte Transaktion | Vergleich gleichzeitiger Alternativen in Originalgrösse |

Vor dem Entfernen eines bisherigen Hauptbilds muss die Probe auch ohne vorausgesetzten Klick im verständlichen Ausgangszustand stehen. Wenn die alte Illustration diesen Zustand besser vermittelt, bleibt die Lücke offen. Bei einer wirklich interaktiven Aufgabe reicht ein wieder eingeblendetes SVG nicht zur Abnahme. Ein reiner Grössenvergleich braucht dagegen keinen zusätzlichen Schalter. Diese Unterscheidung gilt auch für die 68 historischen SVG-Verweise und für künftige Systeme ohne Bilder.

## Entscheidung 4 – Diagnose vor Migration

Die Redaktion benötigt pro betroffener Funktion eine nachvollziehbare Auskunft. Diese kann zunächst als lesender Bericht entstehen. Sie umfasst Seiten-ID, Fassung, Abschnitt, belegte Quelle, erwartete Funktion, tatsächlich gewählten Weg, Ursache und passende Abhilfe. Keine internen URLs, Dateipfade oder Entwurfsinformationen in öffentlichen Fehlertexten.

| Befund | Folgerung |
|---|---|
| Inhalt fehlt schon vor der Ausgabe | Datenstand, Quelle und Redaktionshistorie prüfen |
| Inhalt vorhanden, aber vom gewählten Pfad nicht konsumiert | Zuordnung und gemeinsamen Ausgabepfad korrigieren |
| Modul gesperrt, deaktiviert oder nicht installiert | Konfiguration getrennt klären, Sperre respektieren |
| Manifest, Version oder Eintrag fehlen | Paketbestand und Installationsvertrag prüfen |
| Paket aufgelöst, aber kein sichtbares Ergebnis | Auslieferung aus Sicht des Lesers, Framing, Protokoll, Ressourcen und Höhe prüfen |
| Interaktion vorhanden, aber Aufgabe nicht lösbar | Mit fachlichem Ausgangszustand und erwarteter Folge abgleichen |
| Nur der Entwurf besitzt die neue Probe | Differenz beibehalten und redaktionelle Entscheidung abwarten |

### Betrieb und Bereitstellung

Pro Umgebung alle angeforderten Paketversionen und Einträge gegen die tatsächlich verfügbaren Manifeste und Artefakte prüfen. Entwicklungscontainer, Produktions-CMS mit getrennter Beispiel-Origin und statische Veröffentlichung sind verschiedene Betriebswege. Den jeweiligen Weg dokumentieren. Ein lokales Verzeichnis oder eine Antwort mit Status 200 belegt keine erfolgreiche Einbettung.

Im Pilot zuerst die unveränderte Komponentenbindung und das Ladepaket in einer isolierten Installation prüfen. Auf Port 3025 existiert bereits ein anderer Dienst. Keine Umwidmung oder ungeprüfte Freischaltung. Bei separatem statischem Host die erwartete Paketidentität und Inhalte prüfen. Kein stilles Umschreiben gepinnter Artefakte. Bei geändertem Paket eine neue Version mit eigens überprüfter Bindung vorsehen. Die Auslieferung muss die geltenden Verträge zu Sandbox, erlaubten Ursprüngen und Nachrichtenprüfung erfüllen. Der Betrieb benötigt weder eine Abhängigkeit vom Nachbarrepository noch dauerhaften Zugriff auf temporäre Arbeitsverzeichnisse.

## Entscheidung 5 – Migration, Trennung und Rückkehr

1. Bestandsstand und historische Belege getrennt sichern. Pfad, IDs, Parent, Abschnittsanker, Modulstand, Revisionen, Freigabehash, Abhängigkeiten, Verweise, Lizenzen und bekannte Abweichungen aufnehmen. Für den Wiederanlauf existierende Artefakte und Konfiguration versioniert festhalten.
2. Im lesenden Probelauf pro Funktion eine Entscheidung treffen. Optionen sind unverändert erhalten, korrekt binden, vorhandene Daten übernehmen, Paket bereitstellen, ergänzen oder begründet ablösen. Mehrdeutige Zuordnungen ausweisen. Keine heuristische Massenkonvertierung.
3. Auf isolierter Kopie je Pilot eine wiederholbare Migration mit geprüftem Ausgangsstand erproben. Unveränderte Fälle erzeugen bei Wiederholung keine neuen Fassungen. Bei konkurrierenden Änderungen abbrechen und Konflikte zeigen. Vorhandene Entwürfe nicht überschreiben. Verbundene Änderungen je Einheit vollständig oder gar nicht übernehmen.
4. Schemaänderungen benötigen einen eigenen geprüften Migrationsweg für Seiten und Versionen, Rückwärtslesen, Versionsübergang, Prüflauf und Wiederherstellung. Kein Schema-Push. Neue Felder sind für fachfremde Systeme optional. Frühere IDs und Blocktypen bleiben lesbar.
5. In der autorisierten Vorschau Altstand, veröffentlichten Stand und Kandidaten getrennt prüfen. Geänderte gemeinsame Renderer können auch ohne Inhaltsfreigabe bestehende Veröffentlichungen ändern. Deshalb den neuen Weg in einer isolierten Umgebung oder über explizit gewählte Versionen abnehmen, bevor er produktiv sichtbar wird.
6. Erst nach gesondertem Auftrag freigeben. Referenzseed aus dem bestätigten Stand und dessen notwendigen Daten erzeugen, gezielten Diff prüfen, frischen Import und erneuten Import vergleichen. Andere Systeme, globale Hilfen, lokale Entwürfe und Installationsdaten bleiben draussen. Der Seed überschreibt keine Kundenänderungen.
7. Bei Verlust von Interaktion, Entwurfsleck, falschem Systeminhalt oder unvollständiger Auslieferung die Welle stoppen. Vorige Auslieferung und Paketkonfiguration reaktivieren, vorherige überprüfte Inhaltsfassung über den regulären Freigabeweg wiederherstellen. Keine gemeinsame Datenbank zurücksetzen. Wiederherstellung pro betroffener Einheit erneut prüfen.

## Verworfene Wege

- Die frühere Auswahl anhand von Systemname und Slug zurückzubringen würde einen zweiten Funktionsumfang nur für eine Referenz schaffen.
- 48 eigene Seitentemplates würden Zuständigkeiten vermischen und auch bereits ersetzte oder nie aktive Wege duplizieren.
- Alle Texte neu zu schreiben würde die Ursachen verdecken. Zum Beispiel bleibt ein nicht geladenes Paket auch nach einer redaktionellen Neufassung nicht verfügbar.
- Ein ausschliesslicher Bildvergleich erkennt weder fehlende Tastaturwege noch einen unveränderten Text mit falschen Daten. Eine ausschliessliche Strukturprüfung erkennt fehlende Ansichten ebenfalls nicht.
