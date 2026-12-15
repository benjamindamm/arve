# Änderungen prüfen

Redaktionskonzept vom 13. Dezember 2026 · [Stand der Umsetzung](#stand-der-umsetzung)

Vor der Wiederherstellung der Handbuchseiten soll die Redaktion jede betroffene Seite einzeln vergleichen können. Eine Person soll sehen, was sich geändert hat, welche Aufgabe ein Beispiel erfüllt und ob etwas unbeabsichtigt entfällt. Die bestehende Einzelfreigabe bleibt getrennt. Keine Sammelfreigabe.

## Warum zwei Fragen nötig sind

| Frage | Was Arve dafür braucht |
|---|---|
| Was wurde bearbeitet? | Veröffentlichte Seitenfassung und gespeicherter Entwurf mit Feldern, Blockreihenfolge, Verweisen und Darstellungsbindung |
| Was sieht und kann der Leser danach? | Ausgabe der jeweiligen Ansicht, verwendete Medien und Beispielpakete sowie eine kurze fachliche Prüfung |

Beim Accordion enthält der [Referenzstand](../../../scripts/content/handbook-snapshot.json) noch den Link auf [die SVG](../../../public/component-examples/accordion.svg). Die [Komponentenansicht](../../../src/docs/component-page-view.tsx#L49) wählt bei gefüllten Template-Abschnitten einen anderen Ausgabeweg. Dieser übernimmt höchstens ein zusätzliches Beispiel. Die Illustration ist dadurch im Seiteninhalt erhalten und in der Ansicht abwesend. Der [historische Vergleich](../../../openspec/changes/restore-handbook-presentations/analysis.md) trennt diesen Wechsel von der Einführung der Beispielpakete.

Ein Feldvergleich könnte hier «Abschnitte ergänzt» melden. Ein Vergleich der Ausgabe sollte zusätzlich «Illustration entfällt» melden, wenn die frühere Ausgabe belegt ist. Die Redaktion entscheidet, ob das neue Beispiel die frühere Aufgabe besser erfüllt. Beim Accordion öffnet sie zwei Fragen und prüft, ob beide Antworten gleichzeitig lesbar bleiben.

## Arbeitsliste im Admin

«Änderungen prüfen» neben dem Seitenbaum. Im Redaktionsheader öffnet «Vergleichen» dieselbe Detailansicht direkt für die aktuelle Seite. Die Liste startet mit offenen Fällen aller zugänglichen Systeme. Ein Filter «Alle Seiten» macht auch unveränderte Veröffentlichungen auffindbar. Suche nach Titel oder Pfad, Filter nach System, Kapitel, Veröffentlichungsstand, Auswirkung und Prüfstatus. Zurück erhält Filter, Position und Fokus.

Illustrative Zeilen, keine aktuellen Messwerte.

| System und Seite | Veröffentlichung | Arbeitsstand | Auswirkung | Prüfung |
|---|---|---|---|---|
| shadcn · Accordion | Version A | Entwurf B | Illustration durch Live-Beispiel ersetzt | Offen |
| Beispielsystem · Grundlagen | Version C | Entwurf D | Karte hinzugefügt | Geprüft |
| Beispielsystem · Neue Seite | Noch nie veröffentlicht | Entwurf E | Erstfassung | Offen |
| shadcn · Ladezustände | Version F | Unverändert | Beispiel lädt nicht | Klären |

Eine Zeile pro Seite. Änderungen an gemeinsamen Paketen oder Darstellungen lassen sich nach Ursache gruppieren. Jede betroffene Seite bleibt einzeln erreichbar. Bei verschobenen Elternseiten zeigt die Liste auch indirekt geänderte Pfade oder Karten. Unbekannte Auswirkungen werden als ungeprüft ausgewiesen. Eine neu gespeicherte identische Fassung allein zählt nicht als inhaltliche Änderung. Eine zurückgezogene Veröffentlichung bleibt von einer Erstfassung unterscheidbar, soweit der Verlauf das belegt.

Der Seitentitel öffnet den Vergleich. Die Zeile nennt den konkreten Anlass, etwa «2 Felder geändert · 1 Beispiel entfernt». Solange nur der gespeicherte Verweis fehlt, lautet die Meldung «Beispielverweis entfernt». Eine leere Liste nennt ihren Prüfumfang, etwa «Keine geänderten Seitenfelder · Ausgabe und Pakete noch ungeprüft». Bei aktiven Filtern bietet sie «Filter zurücksetzen» an.

## Eine Seite prüfen

1. **Fassungen festhalten.** Links die aktive Veröffentlichung, rechts der letzte gespeicherte Entwurf. Beide mit Versionskennung, Zeitpunkt und soweit bekannt Bearbeiter. Die veröffentlichte Vorschau zeigt die öffentliche Sicht ohne eingeblendete Entwurfskarten. Bei Erstfassungen erscheint nur der Entwurf. Bei rein technischen Änderungen steht auf beiden Seiten dieselbe Inhaltsversion mit unterschiedlich bezeichneten Ausgabeständen.
2. **Änderungen überblicken.** Eine kurze Liste nennt zuerst entfallene Abschnitte, Beispiele und defekte Verweise. Danach folgen Text, Reihenfolge und Metadaten. Ein Klick führt direkt zum betroffenen Abschnitt.
3. **Ansicht wählen.** «Umschalten» erhält Abschnitt und Vorschaugrösse. «Nebeneinander» zeigt gleiche Inhaltsbreiten und frei bedienbare Beispiele. Die Navigation «Vorherige Änderung» und «Nächste Änderung» richtet beide Ansichten am selben Abschnitt aus. Bei fehlendem Gegenstück steht dort ein beschrifteter Hinweis ausserhalb der eigentlichen Seite. Auf schmalen Bildschirmen startet die Einzelansicht.
4. **Felder vergleichen.** «Felder» zeigt nur Unterschiede, auf Wunsch auch unveränderte Bereiche. Beispiel für einen Pfad ist «Grundlagen → Karten → Icons → Zielseite». Vorher und nachher stehen direkt zusammen. Hinzugefügt, entfernt, geändert und verschoben sind auch ohne Farbe erkennbar. Die jeweilige Stelle lässt sich in der Vorschau öffnen.
5. **Entscheiden.** «Bearbeiten» öffnet den vorhandenen Editor. «Klärung nötig» hält eine konkrete Frage fest. «Geprüft» bezieht sich auf genau dieses Paar samt Ausgabestand. Keine dieser Aktionen veröffentlicht. Bei zwischenzeitlichen Änderungen bleiben die betrachteten Fassungen stabil, ein Hinweis bietet den neuen Vergleich an. Eine frühere Prüfung gilt dafür nicht automatisch.

### Vorschau und Feldrahmen

Die [bestehende Fassungswahl](../../../src/docs/editorial-actions.tsx) liefert die Bezeichnungen «Veröffentlicht» und «Entwurf». Im Vergleich kommt «Nebeneinander» als dritte Wahl hinzu. «Felder» und «Beispiele» öffnen die jeweiligen Details. Zurück zur Vorschau führt zur zuletzt gewählten Fassung und Fundstelle.

- Beide Spalten tragen eine sichtbare Überschrift und einen eigenen zugänglichen Namen. Die Leiste nennt die tatsächliche Breite pro Vorschau. Bei 640 px je Spalte können beide Seiten bereits ihr mobiles Layout zeigen. Für die Prüfung in voller Breite genügt ein Wechsel zur Einzelansicht. Die Seiten lassen sich unabhängig scrollen. Nur ein gezielter Sprung richtet sie erneut aus.
- «Feldrahmen anzeigen» ist zunächst ausgeschaltet und gilt für beide Fassungen. Die Rahmen greifen die Feldumrandungen von Arve auf. Sie liegen um die zugeordneten Inhalte, bei einem eingebetteten Beispiel um den ganzen Container. Sie verändern weder Umbruch noch Abstände und verdecken keine Bedienelemente oder Fokusringe. Der redaktionelle Statusrahmen der ganzen Seite bleibt unabhängig.
- «Änderung 2 von 5 · Zielseite geändert» benennt die Auswahl auch bei ausgeschalteten Rahmen. Bei eingeschalteten Rahmen hebt sich das gewählte Feld durch eine stärkere Linie ab. Ein gelöschtes Feld erhält nur links einen Rahmen. Ist ein Feld keinem sichtbaren Element zugeordnet, bleibt sein Wert unter «Felder» mit dem Hinweis «Keine zugeordnete Stelle» lesbar.

### Feldvergleich wie in Git

Pro geändertem Feld steht der lesbare Pfad über einem kurzen Ausschnitt. Bei längeren Texten hebt Arve die geänderten Wörter hervor und lässt den umgebenden Absatz aufklappen. Auf schmalen Bildschirmen folgen die beiden Werte direkt aufeinander. Die Zeichen und ihre Bezeichnungen bleiben auch ohne Farbcodierung verständlich.

Beispiel für «Grundlagen → Karten → Icons → Zielseite» mit illustrativen Werten

```diff
- Veröffentlicht   symbole
+ Entwurf          icons
```

Hat dieselbe Karte zugleich ihre Position gewechselt, steht darüber «Verschoben von Platz 5 auf Platz 3». Unter «Technische Details» lassen sich Feldpfad und Kennung nachlesen. «In Vorschau zeigen» führt zur Karte. Bei unverändertem Linktext bleibt eine Änderung des Ziels als eigener Eintrag sichtbar.

### URLs der Beispielpakete prüfen

Unter «Beispiele» steht jede Verwendung mit Abschnitt und Titel. Der [Beispielblock](../../../src/docs/extension-example.tsx) verweist auf Paket, Version und Eintrag. Die tatsächliche URL ergibt sich erst beim Auflösen. Darum zeigt der Vergleich für beide Fassungen getrennt

| Angabe | Prüffrage |
|---|---|
| Paket-ID, exakte Version, Eintrags-ID und geänderte Parameter | Verwendet die Seite noch dasselbe Beispiel mit denselben Einstellungen? |
| URL im Manifest und aufgelöste URL für die jeweilige Umgebung | Wohin führt das Beispiel tatsächlich? Hat sich nur die Auslieferung geändert? |
| Zustand, Zeitpunkt und Umgebung der letzten Probe | Wurde das Beispiel aufgelöst, zugelassen und in der Vorschau geladen? |

Lange URLs brechen um und lassen sich vollständig kopieren. Unterschiede an Host, Pfad, Abfrage und Fragment bleiben sichtbar. «In Vorschau prüfen» springt zum eingebetteten Beispiel. Für gesperrte, deaktivierte oder fehlende Einträge nennt Arve den Grund und zeigt die verfügbare Alternative. Die Prüfung umgeht keine Sperre und ruft keine frei eingebbaren URLs serverseitig ab.

Der [Beispielhost](../../../src/docs/extension-example-host.tsx) lädt bei Bedarf. Bis zur Probe gilt «Noch nicht geprüft». Erst die gültige Bereitschaftsmeldung des eingebetteten Beispiels belegt «Bereit». Bei Zeitüberschreitung erscheint «Keine Antwort» mit «Erneut versuchen». Die Redaktion probiert die eigentliche Aufgabe im Beispiel aus. Für eine frühere URL braucht es einen damaligen Nachweis, wenn sich die Paketkonfiguration inzwischen geändert hat.

## Wie zuverlässig ist der Vergleich?

- Felder nach fachlicher Bedeutung vergleichen. Bei formatiertem Text auch Links, Hervorhebungen und Alternativtexte beachten. Stabile Abschnitts- und Blockkennungen für die Zuordnung nutzen. Eine Umsortierung einmal als Verschiebung anzeigen. Bei mehrdeutiger Zuordnung beide Seiten zeigen und die Unsicherheit benennen. Technische Speicherzeitpunkte separat halten.
- Pro Ausgabe die sichtbaren Abschnitte, Vergleiche, Medien und Beispiele mit ihrer Quelle erfassen. Zwischen «gespeichert», «zur Ausgabe ausgewählt», «geladen» und «fachlich geprüft» unterscheiden. Ein erfolgreicher HTTP-Abruf belegt keine Bedienbarkeit. Eine fehlende Messung ist kein Fehlernachweis.
- Für redaktionelle Änderungen reichen zwei aktuelle Vorschauen für den direkten Inhaltsvergleich. Bei Änderungen an Arve selbst vor der Umstellung denselben veröffentlichten Datenstand mit bisheriger und geplanter Software prüfen. Dazu die verwendeten Darstellungen, Paketversionen und Artefaktstände festhalten. Eine Änderung am Paket kann viele Seiten betreffen, ohne dass ein Entwurf entsteht.
- Beim Prüfen einen nachvollziehbaren Ausgangsstand sichern. Wenn eine frühere Ausgabe nicht mehr ausführbar ist, können ein gesichertes Verzeichnis und eine damalige Ansicht die sichtbaren Unterschiede belegen. Sie ersetzen keine bedienbare Probe. Fehlt der Nachweis, steht dort «Frühere Darstellung unbekannt». Zwei heute gerenderte Versionen belegen keine historische Gleichheit.
- Nur berechtigte Redaktionsnutzer dürfen Fassungen und Nachweise serverseitig abrufen. Entwürfe bleiben aus öffentlichem Cache, Suche, MCP und Export ausgeschlossen. Alle Ansichten arbeiten systemunabhängig.

## Reihenfolge und Abnahme

**Erste Ausbaustufe** umfasst die lesende Liste, den Feldvergleich, beide Vorschauarten mit Feldrahmen sowie Paketverweise und aktuelle URLs. «Keine Feldänderung» lässt die Ausgabeprüfung ausdrücklich offen. Als Probe dienen eine Komponentenseite und eine Übersicht aus zwei verschiedenen Systemen, jeweils mit Tastatur, bei 390 px und bei 1440 px Fensterbreite.

| Probefall | Erwartetes Ergebnis |
|---|---|
| Neue Seite und veröffentlichte Seite mit Entwurf | Erstfassung und Änderung sind getrennt erkennbar, die öffentliche Version bleibt unverändert |
| Karte verschoben, Link geändert | Eine Verschiebung und ein geändertes Ziel sind einzeln auffindbar |
| Über die gefilterte Liste zur zweiten Änderung und zurück | Wechsel der Ansicht erhält die Fundstelle. Zurück führt zur ursprünglichen Zeile mit Tastaturfokus |
| Feldrahmen in Einzelansicht und nebeneinander ein- und ausschalten | Gleiche Zeilenumbrüche und Positionen, Beispiel weiterhin bedienbar, gelöschtes Feld nur links markiert |
| Paketversion oder Eintrag wechselt | Beide Verweise und die jeweiligen aufgelösten URLs sind vollständig vergleichbar. Fehlende Auflösung ist benannt |
| Zugriff ohne Berechtigung | Weder Entwurf noch Vergleich oder Nachweise sind abrufbar |

**Zweite Ausbaustufe** ergänzt die Laufzeitprobe, den Vergleich technischer Ausgaben und die gespeicherte Prüfentscheidung. Vor der Wiederherstellung lässt sich der Renderer bereits mit einem isolierten Vergleichslauf prüfen. Dazu dieselbe veröffentlichte Seite in zwei Softwareständen mit gleicher Fensterbreite und gleichen Paketen öffnen, sichtbare Beispiele und Medien samt Fundstellen festhalten und die Bedienaufgabe wiederholen. Ein frei wählbarer Versionsverlauf kann später folgen.

| Probefall | Erwartetes Ergebnis |
|---|---|
| Beispiel ausserhalb des sichtbaren Bereichs, danach Zeitüberschreitung | Erst «Noch nicht geprüft», nach der erfolglosen Probe «Keine Antwort», erneute Probe möglich |
| Gespeicherte Illustration fällt aus der Ausgabe | Die Abweichung ist selbst bei unverändertem Bildverweis sichtbar |
| Neues Beispiel lädt, erfüllt aber eine andere Aufgabe | Die Redaktion kann den Unterschied ausprobieren und als offen markieren |
| Paket fehlt ohne Seitenänderung | Betroffene Seiten erscheinen auch ohne Entwurf |
| Frühere Ausgabe fehlt | Keine Behauptung über die damalige Darstellung |
| Entwurf oder Ausgabestand wechselt während der Prüfung | Die alte Prüfung kann den neuen Stand nicht bestätigen |
| Gleiche Seitenfelder, andere Auslieferungsadresse | Der Vergleich weist den URL-Wechsel anhand des gesicherten Ausgangsstands als technische Änderung aus |

Offen zur Entscheidung bleibt, ob eine ungeklärte Abweichung eine spätere Freigabe technisch sperren soll. Für den Einstieg empfiehlt sich ein sichtbarer Hinweis mit dokumentierter Einzelentscheidung. Eine allgemeine Sperre würde auch gewollte Entfernungen betreffen.

## Stand der Umsetzung

Die [Admin-Arbeitsliste](../../../src/app/%28docs%29/redaktion/aenderungen/page.tsx) und der [Vergleich](../../../src/docs/review/comparison.tsx) sind durch die Redaktionssitzung und die Rechte im jeweiligen System geschützt. Die Veröffentlichung und die Entwurfsvorschau behalten ihre eigenen URLs. Der Vergleich lädt beide Ansichten mit dem aktuellen Arve-Stand. Auf der veröffentlichten Seite unterdrückt er die zusätzlichen Entwurfseinträge. Die Vorschau blendet die umgebende Navigation aus. Die angegebene Breite bezieht sich auf das Vorschaufenster.

Der [Feldvergleich](../../../src/docs/review/model.ts) verwendet Block- und Zeilenkennungen. Bei einem Ersatz mit neuer Kennung erscheinen Entfernung und Ergänzung getrennt. Formatierter Text bleibt auf Blockebene zusammen. Das normale Lesen aller unveränderten Inhalte erfolgt in der Vorschau. Eine zusätzliche Rohansicht aller unveränderten Felder und die Wahl zweier beliebiger historischer Versionen gehören zu möglichen späteren Erweiterungen. «Ohne Veröffentlichung» trifft keine Aussage über ältere, zurückgezogene Freigaben.

Das [Verzeichnis](../../../src/docs/review/frame.ts) erfasst sichtbare Überschriften, Inhaltsblöcke, Karten, Medien, Einbettungen und aufgelöste Verweise. «Bildverweis ohne sichtbares Bild» kann auch einen bewusst gesetzten Downloadlink bezeichnen. Die Ausgabe hängt unter anderem von Fensterbreite und geöffneten Abschnitten ab. Bei einer Abweichung die gleiche Breite und denselben Zustand herstellen. Form und Farbgebung lassen sich aus dem Verzeichnis allein nicht rekonstruieren. Ein Austausch der Anwendung hinter einer unveränderten URL erfordert eine erneute Bedienprobe.

Die Markierung unter «Meine Notizen» gilt nur für das eigene Konto. Sie wird über die vorhandenen benutzerbezogenen Payload-Einstellungen gespeichert. Der Vergleich verwendet pro Fassung eine verkürzte Prüfsumme als Kennung. Vor dem Speichern wird der Stand erneut abgefragt. Der vollständige Vergleichsschlüssel umfasst beide Fassungen, Systemstand, Pfad, Kartenziele, Beispielauflösung und Build. Bei einem Wechsel wird «Erneut prüfen» angezeigt. Die Liste prüft die Auflösung der Pakete. Erst beim Öffnen der Vorschau lassen sich tatsächliche Antworten und fehlende Ausgabeelemente untersuchen. Es gibt keine automatischen Netzwerkaufrufe an beliebige gespeicherte URLs.

### Durchgeführte Gegenproben

- Isolierte Produktion mit den Referenzsystemen shadcn und Bootstrap. Eine neue Seite hatte nur eine Entwurfsansicht. Ein umbenannter und verschobener Karteneintrag wurde getrennt nach Position und Titel ausgewiesen. Das Umschalten der Rahmen per Tastatur liess die vermessenen Karten unverändert. Nach der Rückkehr lag der Fokus auf der ursprünglichen Zeile.
- Bei 1440 px wurden die Vorschauen nebeneinander und bei 390 px die Einzelansicht geprüft. Die öffentliche Ausgabe beider Softwarestände wurde bei gleicher Breite an der Grundlagenübersicht und einer Komponentenseite auf Überschriften, Blöcke, Bilder und Karten verglichen.
- Die persönliche Prüfnotiz blieb nach Neuladen erhalten. Ein nicht mehr auflösbares Paket führte mit gleichen Daten zu «Erneut prüfen». Der vorherige Verweis blieb im gespeicherten Verzeichnis sichtbar. Die unveränderte Accordion-Seite zeigte zusätzlich den SVG-Verweis ohne sichtbares Bild.
- Anonyme Aufrufe und ein angemeldetes Konto ohne Administratorrolle erhielten für Liste, Detail und Standabfrage jeweils 404. Der Test umfasste keine Veröffentlichung.

### Kontrolle im lokalen CMS am 13. Dezember 2026

BrowserNeo zeigte den Einstieg im Admin und drei veröffentlichte Seiten mit Änderungen sowie vier Entwürfe ohne Veröffentlichung unter insgesamt 166 Seiten. Auf der Grundlagenübersicht des zweiten Systems zeigte die linke Vorschau vier Karten, die rechte acht. Die vier Ergänzungen wurden nur rechts markiert. Der Sprung aus dem Feldvergleich führte zur Icons-Karte. Beim shadcn-Entwurf «Icons» meldeten alle fünf Paketbeispiele nach dem Scrollen «Bereit». Die URLs waren sichtbar. 70 Seiten mit nicht verfügbaren Paketen blieben als eigene Prüffälle sichtbar. Keine Prüfentscheidung oder Inhaltsänderung wurde im laufenden CMS gespeichert.

Der lokale Container verwendet das Image `arve:editorial-review-2`. Die laufende Compose-Konfiguration, die Datenbank und die Paketverzeichnisse blieben erhalten. Der lokale Docker-Builder unterstützt `COPY --chmod` nicht. Für das lokale Image wurde das Entrypoint-Skript mit denselben Ausführungsrechten vorbereitet. Bei einer Neuerstellung mit Compose das Image über `ARVE_IMAGE` auswählen oder den aktuellen Arbeitsstand neu bauen. Ein Neustart des vorhandenen Containers behält das Image.


### Übernahme im Vergleich · 13. Dezember 2026

Die persönliche Markierung blieb bisher leicht mit der CMS-Freigabe zu verwechseln. Die Arbeitsliste zeigt nun den redaktionellen Stand neben dem Datum und die eigene Markierung separat. Auf breiten Bildschirmen öffnet der Vergleich beide Fassungen, sofern vorhanden. Auf schmalen Bildschirmen beginnt er mit dem Entwurf.

Über **Entwurf übernehmen…** öffnet sich der [Entscheidungsdialog](../../../src/docs/review/decision.tsx). Bei einer schon freigegebenen Fassung heisst der Einstieg **Veröffentlichen…**. Der Dialog nennt Seite, Zeitpunkt und Wirkung. Erst die Bestätigung führt eine Aktion für die gesamte Fassung aus.

- **Freigeben und veröffentlichen** bestätigt den gespeicherten Entwurf und veröffentlicht ihn. Bei bereits vorliegender Freigabe genügt **Jetzt veröffentlichen**.
- **Nur freigeben** speichert den geprüften Entwurf. Die öffentliche Fassung bleibt unberührt.
- **Änderungen anfordern** setzt den Entwurf auf «Zu klären». Die verpflichtende Rückmeldung ersetzt den bisherigen redaktionellen Hinweis und kann später öffentlich erscheinen. Die private Notiz bleibt getrennt.

Der [Endpunkt](../../../src/app/%28docs%29/redaktion/aenderungen/[id]/entscheidung/route.ts) verlangt ein bestätigtes menschliches Konto mit Herausgeberrechten im System oder Administrationsrechten und eine JSON-Anfrage derselben Website. Er liest nach der Dokumentsperre den aktuellen Vergleich erneut. Die Fassung muss zum übergebenen Vergleichsschlüssel passen. Der Browser übermittelt Entscheidung und gegebenenfalls Hinweis. Der Seiteninhalt kommt aus der Datenbank. Payload prüft Zugriffsrechte, Inhaltshash und Freigabe und protokolliert die Änderungen. Ein Fehler bei der Veröffentlichung rollt auch die direkt vorher erteilte Freigabe zurück.

In einer getrennten PostgreSQL-Instanz wurden Freigabe mit späterer Veröffentlichung, direkte Veröffentlichung, Erstveröffentlichung, Rückmeldung, Ablehnung eines veralteten Standes und Rollback bei unzulässiger Abschnittsstruktur geprüft. Die laufende Redaktion ist von diesen Testfällen getrennt.
