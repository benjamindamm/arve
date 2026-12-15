# Arve Studio · Änderungen visuell vergleichen, zusammenführen und freigeben

Konzept vom 15. Dezember 2026. Die Aufgabenteilung zwischen Studio und Storybook sowie der eigenständige Dateimodus mit optionalem Git-Adapter sind festgelegt. [OpenSpec zur Umsetzung](../openspec/changes/add-arve-studio/proposal.md) · [Betriebsarten und Architektur](../openspec/changes/add-arve-studio/design.md)

Der [lokale Pilot](../storybook/studio/README.md) ist in Arve 0.8.0 enthalten. Die [Prüfergebnisse und offenen Entscheidungen](../openspec/changes/add-arve-studio/verification.md) grenzen ihn vom weiteren Zielbild ab. Die bisherige Redaktion läuft unabhängig weiter.

**Produktziel** Eine Designerin kann extern erstellte Änderungen vollständig im Browser prüfen, gezielt zusammenführen und freigeben. Autoren und Agenten arbeiten mit beliebigen Werkzeugen an den Projektdateien. Für kleine Korrekturen und Bilder lässt sich ein einfacher Editor zuschalten. Der gesamte Prüfablauf funktioniert auch ohne installierten Editor.

**Leseschlüssel** P0 ist Voraussetzung für einen belastbaren Pilotbetrieb mit echten Entwürfen. P1 gehört zum vollständigen Ersatz der bisherigen Redaktion, soweit die jeweilige Funktion beim Kunden genutzt wird. UX05 und UX10 bilden zusammen ein optionales Modul. P2 ist eine spätere Erweiterung. Betrieb, Datenschutz und Rechte gelten ab dem ersten Einsatz. Die Prioritäten sind Vorschläge. Anforderungen an Versionsgeschichte, Branches, Anbieter und Auslieferung gelten jeweils bei aktivierter Funktion. Der Dateimodus ist eigenständig abnehmbar.

## 1. Produktgrenzen und Architektur

| Aufgabe | Vorgeschlagene Zuständigkeit |
|---|---|
| Prüfen und zusammenführen | Eigenständiges Studio mit Handbuchvorschau und optionalem Basiseditor |
| Handbuch, Struktur, Beispielverweise und Suchbegriffe | Lesbare Markdown-Dateien mit begrenzten strukturierten Metadaten im Kundenprojekt |
| Änderungen und Versionsgeschichte | Dateiadapter mit geschützter Entwurfskopie oder Git-Adapter mit dauerhaftem Versionsverlauf |
| Anmeldung, Rollen, persönliche Einstellungen, temporäre Sicherungen | Arve-Dienst und vorhandene Identitätsverwaltung, getrennt vom öffentlichen Handbuch |
| Diskussionen und Entscheidungen | Geschützte Dateien je Vorgang. Bei externem Review bleibt dessen Gespräch beim Anbieter. Private Notizen bleiben getrennt. |
| Handbuch und interaktive Beispiele | Storybook mit den Arve-Seitentemplates und den Stories des jeweiligen Systems |
| Validierung, Vorschau und Veröffentlichung | Gemeinsame Prüfung für Studio, lokale Arbeit und CI. Der Auslieferungsdienst meldet den tatsächlich aktiven Stand. |

### Speicher und Verantwortung

Studio führt die vorhandene Redaktion mit Seitenbaum, Entwurfsansicht, Vergleich, Gespräch und Freigabe weiter. Ein selbst betreibbarer Dienst prüft die Rechte und führt die gewählte Aktion aus. Studio braucht keine eigene Datenbank. Die Administration wählt je Projekt einen schreibenden Adapter.

- **Dateien** sind der erste Einstieg. Studio hält Ausgangslage und Arbeitskopie getrennt vom Original. „Speichern“ sichert den Entwurf für eine spätere Weiterarbeit. „Übernehmen“ prüft die Originaldateien erneut und ersetzt den freigegebenen Umfang als zusammengehörigen Stand. Bis dahin bleibt der Vorher-nachher-Vergleich erhalten. Eine dauerhafte Versionsgeschichte ist in diesem Modus nicht zugesichert.
- **Git** ergänzt dieselben Abläufe um gemeinsame Branches, Abrufen, Commits, Übertragung und Versionsgeschichte. Ein Anbieteradapter kann zusätzlich Änderungsanträge und externe Prüfungen verbinden. Der Browser braucht kein lokales Git.
- **Beide Betriebsarten** erkennen Beiträge anderer vor dem Schreiben. Unabhängige Änderungen werden nach Prüfung zusammengeführt. Überschneidungen entscheidet die Redaktion visuell. Eine fehlgeschlagene Übernahme darf weder das Original beschädigen noch fremde Beiträge verlieren.

Persönliche Sicherungen, Zuordnungen, Gespräch und Prüfnachweise liegen ausserhalb der öffentlichen Fachquellen im geschützten Arbeitsbereich. Nur eine bestätigte Auslieferung berechtigt zur Anzeige „Veröffentlicht“. Das Portal und reines Storybook bleiben ohne Studio nutzbar.

### Architekturentscheidung zur Storybook-Anbindung

**Studio und Storybook sind technisch lose gekoppelt. Für Designerinnen bilden sie einen durchgängigen Arbeitsablauf.** Studio verantwortet den Vergleich, den optionalen Basiseditor, Seitenstruktur, Templates, Skills, Medien, Speicheraktionen, visuelle Konfliktlösung, Rechte und Freigaben. Storybook stellt Seiten und interaktive Beispiele dar. Die [bestehende Storybook-Struktur](../storybook/README.md) mit nativer Navigation und Docs bleibt eigenständig nutzbar. Studio benötigt weder einen Fork noch ein Add-on im Storybook-Manager.

**Gemeinsame Quellen.** Studio, Entwickler und Agenten arbeiten an denselben Markdown-Dateien, YAML-Metadaten, Medien und Story-Verweisen im Kundenprojekt. Studio bearbeitet die Quellen. Die daraus erzeugten MDX- und Story-Dateien lassen sich jederzeit neu erstellen. Die Komponenten und ihre handgeschriebenen Stories bleiben im jeweiligen Projekt.

**Ein Adapter pro angebundenem Storybook.** Storybook ist die erste austauschbare Darstellungsschicht. Der Adapter liest den Story-Index, löst Verweise auf und öffnet die passende Vorschau. Über Storybook Composition verbindet der Host eigenständige Storybooks, auch bestehende Kundeninstallationen. Studio ordnet jedem System eine stabile Referenz zu. Zusammen mit der lokalen Story-ID identifiziert sie das Beispiel eindeutig, selbst wenn mehrere Systeme dieselbe Story-ID verwenden.

**Prüfen** zeigt die aktuelle Projektfassung, den externen Vorschlag und das geplante Ergebnis im selben Template. Story-Eigenschaften lassen sich testweise ändern. Die öffentliche Ausgabe bleibt davon unberührt.

**Optionaler Basiseditor** Über „Korrigieren“ lässt sich ein Absatz oder Link anpassen. „Bilder“ zeigt die bereits zugeordneten Dateien mit Vorschau und Verwendungsort. Eine Designerin kann ein Bild hochladen oder aus dem Projekt wählen, es einem Abschnitt zuordnen, ersetzen oder die Zuordnung lösen. Vor dem Sichern sieht sie das Ergebnis im Layout. Jede Korrektur geht als neue private Fassung zurück in die Prüfung. Ein vollständiger Seitenbaukasten ist für diesen Ablauf entbehrlich.

Das Arve-Portal kann „Änderungen prüfen“ direkt an einer Systemseite anbieten. Studio prüft die Zugriffsrechte und führt zur passenden Stelle. Der native Storybook-Manager bleibt eigenständig.

**Eigene Produktanleitungen.** Das [Arve-Portal](arve-storybook-portal.md) stellt seine Anleitungen aus Markdown unter `docs/arve-handbuch/` selbst dar. Sie sind in der gemeinsamen Suche als Arve-Handbuch erkennbar und bleiben von den Storybooks der Kunden getrennt. Neue Studio-Anleitungen gehören nach Einführung der jeweiligen Funktion ebenfalls hierhin.

## 2. Was eine Designerin erlebt

Ein Agent ergänzt bei „Button“ einen Touch-Hinweis und ersetzt ein Bild. Die Designerin öffnet „Änderungen prüfen“, testet das Beispiel und vergleicht beide Bilder. Sie übernimmt den Hinweis und behält das bisherige Bild. Ein Kollege prüft das Ergebnis und wählt „Nur freigeben“. Die Originaldateien ändern sich erst bei „Übernehmen“. Erst die bestätigte Auslieferung erscheint als „Veröffentlicht“.

| Sichtbare Aktion | Verhalten im Hintergrund | Rückmeldung |
|---|---|---|
| Änderungen prüfen | Externen Entwurf aus der Übersicht oder an der Seite öffnen | Herkunft, Stand und betroffene Seiten |
| Aktualisieren | Gespeicherte Beiträge und Ziel erneut einlesen | Neue oder inzwischen überholte Änderungen |
| Zusammenführen | Pro Änderung entscheiden und Auswahl sichern | Vorschau des Ergebnisses mit offenen Fragen |
| Zur Prüfung geben | Prüfstand festhalten, Personen zuordnen und bei Anbieteranbindung den Änderungsantrag abgleichen | „Im Review“ |
| Änderungen anfordern | Betroffene Stelle zuweisen und externe Korrektur erneut einlesen | Offene Punkte und erneuter Prüfbedarf |
| Freigeben | Entscheidung der berechtigten Person für die geprüfte Fassung protokollieren | „Produktionsbereit“ |
| Übernehmen | Stand erneut prüfen und die freigegebene Fassung ins Projekt übernehmen | „Übernommen“ oder Hinweis auf neue Beiträge |
| Veröffentlichen | Bei angebundener Auslieferung den übernommenen Stand bereitstellen und Auslieferung verfolgen | „Wird veröffentlicht“, „Veröffentlicht“ oder „Veröffentlichung fehlgeschlagen“ |
| Wiederherstellen | Bei verfügbarem Verlauf frühere Inhalte als neue Änderung vorschlagen | Vorschau und erneute Prüfung |
| Verwerfen | Eigene Änderungen und betroffene Mitwirkende zeigen, nach Bestätigung Vorgang schliessen | Gemeinsame Arbeit bleibt wiederauffindbar |

Speicherzustand, fachliche Entscheidung und Auslieferung sind getrennt. Eine Seite kann gleichzeitig veröffentlicht sein und einen neueren Entwurf besitzen. Ein fehlgeschlagener Upload darf niemals als gemeinsam gespeicherter Entwurf erscheinen.

## 3. Redaktion und Designarbeit

### Kernablauf ohne Editor

| ID | Priorität | Anforderung |
|---|---|---|
| EX01 | P0 | Gespeicherte Änderungen aus einer freigegebenen Arbeitskopie oder einem erreichbaren Git-Branch automatisch und über „Aktualisieren“ einlesen. Kein Plugin im externen Werkzeug nötig. Unvollständige Dateisätze kennzeichnen und bis zur Klärung sperren. |
| EX02 | P0 | Vor externer Arbeit die Basis sichern oder eine vorhandene Kopie einer belegten Ausgangsfassung zuordnen. Wurde das einzige Original bereits überschrieben, ist ohne gesicherte Basis nur eine Ansicht des aktuellen Stands möglich. |
| EX03 | P0 | Änderungen pro Seite, Abschnitt, Feld, Beispiel oder Bild annehmen, ablehnen oder zur Klärung zurückgeben. Entscheidungen bis zur Freigabe zurücknehmen können. Abhängige Teile zusammen prüfen. Das Ergebnis separat auf dem aktuellen Ziel aufbauen. |
| EX04 | P0 | Nur das gezeigte Ergebnis freigeben. Änderungen an Quelle, Ziel, Auswahl oder Abhängigkeiten vor Freigabe und Übernahme erkennen und neu abgleichen. Ausgeschlossene Teile bleiben im externen Vorschlag erhalten. |
| EX05 | P0 | Alle zugeordneten Bilder je Seite und Abschnitt mit Vorschau, Dateiname, Verwendungsort und Alternativtext oder dekorativer Kennzeichnung anzeigen. Neue, ersetzte, entfernte und fehlende Bilder auch bei gleichem Dateinamen erkennen. |

### Bedienung und optionale Bearbeitung

| ID | Prio | Anforderung |
|---|---|---|
| UX01 | P0 | Vollständig im Browser arbeiten. Kein Terminal, kein lokaler Klon, keine technischen Bezeichnungen für die üblichen Aufgaben. Installation und Projektauswahl liegen bei der Administration. |
| UX02 | P0 | Beim Wechsel zwischen Lesen, Prüfen und optionalem Bearbeiten bleiben System, Seite, Abschnitt und möglichst die Scrollposition erhalten. Die Vorschau zeigt dieselbe Ausgabe wie das Handbuch. |
| UX03 | P0 | Persönlicher Einstieg mit eigenen und geteilten Entwürfen, Zuweisungen, Rückfragen, offenen Prüfungen und freigegebenen Änderungen. Nach System, Person, Titel und Status filtern. |
| UX04 | P0 | Neuen Entwurf benennen, bestehendem beitreten, mehrere Seiten aufnehmen, Mitwirkende einladen und Arbeit übergeben. Vor parallelen Entwürfen zur selben Seite auf Überschneidungen hinweisen. |
| UX05 | P1 | Optionaler Basiseditor für Überschriften, Absätze, Hervorhebungen, Listen und Links mit Vorschau, Rückgängig und Wiederholen. Nur unterstützte Bereiche ändern. Komplexere Korrekturen extern ermöglichen. |
| UX06 | P2 | Bei Bedarf umfangreiche Blockbearbeitung, Tabellen, Einfügeknopf, Slash-Menü und formatierte Zwischenablage ergänzen. Tastaturalternativen zum Ziehen anbieten. |
| UX07 | P0 | Eigenschaften am Beispiel ausprobieren. Das beeinflusst weder den Entwurf noch die produktive Komponente. |
| UX08 | P0 | Automatisch zwischensichern, bewusst einen Stand festhalten und fremde Änderungen anzeigen. Bei Sitzungsablauf, Verbindungsabbruch und Tab-Wechsel Arbeit wiederherstellen. |
| UX09 | P0 | Tastatursteuerung, sichtbarer Fokus, Screenreader-Rückmeldungen, Zoom, schmale Ansichten und Touch berücksichtigen. Keine Funktion ausschliesslich über Hover, Farbe oder Ziehen vermitteln. |
| UX10 | P1 | Im optionalen Basiseditor Bilder hochladen, wiederverwenden, zuordnen, ersetzen und lösen. Typ, Grösse, Rechte, Quelle und Alternativtext oder dekorative Verwendung prüfen. Weitere Verwendungen schützen. |
| UX11 | P1 | Vorschau in mehreren Breiten, Themen und Zuständen, auch nebeneinander. Beim Vergleich dieselbe Auswahl auf beide Fassungen anwenden. |
| UX12 | P2 | Live-Anwesenheit, gemeinsame Cursor und gleichzeitige Texteingabe anbieten. Dafür ein eigenes Verfahren zur Echtzeitsynchronisation vorsehen. |

## 4. Struktur, Skills und Beispiele

| ID | Prio | Anforderung |
|---|---|---|
| DS01 | P0 | Mehrere gleichberechtigte Design-Systeme ohne kundenspezifischen Laufzeitcode verwalten. Ein neues System muss über die Oberfläche aus einem Profil oder leer entstehen können. |
| DS02 | P0 | Systemstart, Kapitelrollen, erlaubte Unterkapitel und sechs Seitentypen erhalten. Übersicht, Grundlage, Leitfaden, Layout, Pattern und Komponente behalten ihre definierte Abschnittsfolge. Leere optionale Abschnitte entfallen. |
| DS03 | P0 | Änderungen an Seitentyp, Darstellung und Autoren-Skill getrennt prüfen. Versionierte Templates, frei gestaltete Übersichtsseiten, Karten und Kataloge erhalten. Eine fehlende Darstellung darf keine Inhalte löschen. |
| DS04 | P0 | Skills vom Kapitel oder Seitentyp erben, pro Seite überschreiben oder bewusst lösen. Fachfragen und Beispiele passend zum Abschnitt anbieten. Empfehlungen, belegte Vorgaben und technische Fehler unterscheiden. |
| DS05 | P0 | Struktur und Regeln ohne KI prüfen können. Automatisch prüfbare Regeln explizit definieren. Für inhaltliche Urteile eine begründete menschliche Einschätzung vorsehen. Keine pauschale Vollständigkeitsnote. |
| DS06 | P0 | Stories des gewählten Systems nach Name, Kategorie und Variante suchen, visuell wählen und über unterstützte Eigenschaften konfigurieren. Komplexe oder unbekannte Eigenschaften als solche kennzeichnen. |
| DS07 | P0 | Systemreferenz, lokale Story-ID, Parameter und nachvollziehbaren Versionsstand speichern. Fehlende, umbenannte oder nicht erreichbare Stories sichtbar machen. Ein Standbild als Ersatz kennzeichnen. Bei Ausfall der Vorschau bleiben Entscheidungen speicherbar und das zuletzt veröffentlichte Handbuch unabhängig verfügbar. |
| DS08 | P1 | Farb- und Kontrastproben, Typografie, Abstände, Formen, Icons, Bewegung, Layouts, Zustände, Interaktionen und Datenvisualisierungen unterstützen. Vergleichsvarianten direkt sichtbar anordnen. |
| DS09 | P1 | Tokens und Komponenten mit ihrer Quelle verknüpfen. Verwendung und Folgen einer Änderung auflisten. Änderungen an Programmcode und produktiven Tokens benötigen einen gesonderten Auftrag und passende Rechte. |
| DS10 | P1 | Bestehende Beispielpakete, externe Quellen, optionale UI Contracts, Modulfreigaben und Systemversionen erhalten. Abhängigkeiten und fehlende Ressourcen vor der Veröffentlichung prüfen. |
| DS11 | P1 | Strukturprofile, Skill-Pakete und Vorlagen versioniert übernehmen. Vor einer Aktualisierung Auswirkungen zeigen und bestehende Inhalte bewahren. Globale Arve-Leitfäden separat referenzieren. |
| DS12 | P2 | Aus einem Komponentenkatalog mehrere Seitenentwürfe erzeugen, fehlende Beispiele vorschlagen und Skill-basierte Überarbeitungen als einzeln übernehmbare Änderungen zeigen. |

## 5. Markdown, Monorepo und Suche

| ID | Prio | Anforderung |
|---|---|---|
| MD01 | P0 | Eine lesbare Markdown-Datei pro Seite. Kurze Metadaten für Identität, Typ, Navigation und Bindungen. Deklarative Erweiterungen für Proben. Redaktioneller Inhalt enthält keinen ausführbaren Code. |
| MD02 | P0 | Dauerhafte Kennungen für System, Seite und referenzierbare Blöcke. Bei Umbenennung oder Verschiebung Links, Kommentare, Reihenfolge und veröffentlichte URLs erhalten oder Weiterleitungen anlegen. |
| MD03 | P0 | Öffnen und unverändertes Speichern erzeugt keinen Diff. Eine Textkorrektur ändert nur die betroffene Stelle. Unbekannte Blöcke und Metadaten unverändert bewahren oder das Speichern mit verständlicher Erklärung stoppen. |
| MD04 | P0 | Dokumentiertes Dateiformat mit Beispielen, Schema-Version und geprüften Migrationen. Dateien können unabhängig von Studio, Payload und MCP gelesen, geändert und lokal validiert werden. |
| MD05 | P0 | Projektordner, Inhaltsverzeichnis, Systemzuordnung und Medienpfade konfigurieren. Für Git zusätzlich Repository und Basisbranch festlegen. Gemeinsame Regeln für Studio, Agenten und CI. Extern erstellte Entwürfe erkennen und berechtigt übernehmen. |
| MD06 | P0 | Änderungen an der UI dürfen keine fremden Dateien formatieren, löschen oder mit einchecken. Auch bei sehr grossen Repositories nur benötigte Inhalte laden und aktualisieren. |
| MD07 | P1 | Medienablage für kleine und grosse Dateien festlegen. Versionierte Verweise, portable Exporte und Wiederherstellung auch für separat gespeicherte Medien sicherstellen. |
| SU01 | P0 | Titel, Überschriften, Volltext, Synonyme, Anwendungsfragen, Komponenten und Beziehungen je System indexieren. Treffer zeigen Fundstelle, Ausschnitt und direkten Abschnittslink. |
| SU02 | P0 | Öffentliche Suche aus dem ausgelieferten Stand erzeugen. Entwurfssuche nach Berechtigung isolieren. Nach System, Seitentyp und Kapitel filtern. |
| SU03 | P1 | Suchbegriffe und verwandte Regeln visuell pflegen. Relevanz mit redaktionellen Testfragen prüfen, etwa „Wie bestätige ich das Löschen?“ ohne Kenntnis des Komponentennamens. |
| SU04 | P1 | Statisches Handbuch und optionaler MCP-Zugang verwenden denselben freigegebenen Stand. Für Agenten im Monorepo reichen Dateien, Einstiegshinweise und lokale Prüfungen. |

## 6. Zusammenarbeit ohne Git-Fachwissen

| ID | Prio | Anforderung |
|---|---|---|
| GI01 | P0 | Für jeden Entwurf Basis, aktuellen Stand, zugehörige Änderung, Beteiligte und Ziel eindeutig zuordnen. Im Git-Modus bestehende Branches von Entwicklern oder Agenten nach Berechtigungsprüfung anbinden. |
| GI02 | P0 | Vorschau und Speichern mit dem zuletzt gesehenen Stand verknüpfen. Vor dem Schreiben neue Änderungen abrufen. Bei gleichzeitigem Schreiben den Vorgang neu abgleichen. Kein erzwungenes Überschreiben. |
| GI03 | P0 | Änderungen an unabhängigen Blöcken automatisch zusammenführen und das Ergebnis validieren. Abhängige Änderungen trotz erfolgreicher Textzusammenführung auf gebrochene Referenzen und widersprüchliche Einstellungen prüfen. |
| GI04 | P0 | Bei Überschneidungen die gemeinsame Ausgangslage und beide Beiträge grafisch zeigen. Pro Stelle eine Variante wählen, zusammenführen oder zur Klärung zuweisen. Unbetroffene Arbeit sichern. |
| GI05 | P0 | Löschen gegen Bearbeiten, Verschieben, Umbenennen, geänderte Reihenfolge, Medien und unbekannte Formate berücksichtigen. Keine Konfliktmarker in der Prüfansicht. Nicht darstellbare Fälle sicher an zuständige Personen übergeben. |
| GI06 | P0 | Externe Änderungen per Ereignis oder regelmässigem Abgleich erkennen. Auch extern geschlossene, zusammengeführte oder entfernte Entwürfe behandeln. Wiederholte Anfragen erzeugen keine doppelten Aktionen. |
| GI07 | P0 | Bei dauerhaftem Verlauf Versionen mit Autor, Zeitpunkt und verständlicher Zusammenfassung auflisten. Frühere Versionen vergleichen und als neue Änderung übernehmen. Andere Seiten und spätere Beiträge bleiben erhalten. |
| GI08 | P1 | Mehrere Vorschläge vergleichen, Änderungen in einen anderen Entwurf übernehmen und Entwürfe aufteilen. Abhängige Medien und Referenzen mitführen. |
| GI09 | P1 | Bei weiterer Anbieterintegration Unterschiede in Rollen, Reviews und Freigaberegeln sichtbar machen. Fehlende Schutzfunktionen dürfen nicht stillschweigend entfallen. |

### Wie ein Konflikt aussehen soll

Zwei Personen ändern denselben Button. Eine ändert die Beschriftung, die andere die Grösse. Arve zeigt das kombinierte Ergebnis und markiert beide Änderungen. Ändern beide die Beschriftung, zeigt Arve den bisherigen Button und beide neuen Varianten mit Namen. Die prüfende Person wählt eine Variante oder fordert eine dritte Beschriftung an. Wenn jemand währenddessen erneut speichert, prüft Arve die Entscheidung nochmals gegen den aktuellen Stand.

Eine Änderung an der zugrunde liegenden React-Komponente lässt sich unter Umständen nur im Entwicklungswerkzeug auflösen. Arve zeigt die betroffenen Beispiele, erhält die redaktionelle Arbeit und bietet „An Entwicklung übergeben“ an. Der Designer muss keine Quelldatei bearbeiten.

## 7. Review, Rechte und Veröffentlichung

### Seitenstatus und Freigabe

Jede Seite erhält einen eigenen Redaktionsstatus im vorhandenen YAML-Kopf der Markdown-Datei. Der folgende Ausschnitt ergänzt die bestehenden Felder. Die Kennung verweist auf die geschützte Entscheidung zu genau dieser Fassung.

```yaml
editorial:
  status: checked
  approval: apr_7f32
```

Vor der Freigabe entfällt `approval`. Der Status ist im Arve-Portal mit Redaktionszugriff und in Studio am Seitenkopf und in der Navigation sichtbar. Der Rahmen umfasst die aktive Ansicht und bleibt beim Scrollen stehen. Die Markierungen liegen im Arve-Rahmen ausserhalb des nativen Storybooks.

| YAML-Status | Seitenkopf | Rahmen und Navigationspunkt |
|---|---|---|
| fehlt | Nicht eingeordnet | Grau |
| `draft` | Entwurf | Grau |
| `clarify` | Zu klären | Ocker |
| `review` | Im Review | Blau |
| `checked` mit gültiger Freigabe | Geprüft | Beides entfällt, grünes Statuslabel bleibt |

„Nur freigeben“ aktualisiert den Kopf der privaten Ergebnisfassung. Erst „Übernehmen“ bringt ihn in die Projektdatei. Bei drei geänderten Seiten kann eine bereits geprüft sein, während zwei noch offen sind. Ein gemeinsames Paket wartet auf alle nötigen Entscheidungen.

### Anforderungen

| ID | Prio | Anforderung |
|---|---|---|
| RV10 | P0 | Pro Seite den Status mit 4 px breitem Rahmen, Statuslabel und zugänglich beschriftetem Navigationspunkt anzeigen. Bei Navigation, neuem Stand und Entscheidung synchron wechseln. Nur berechtigte Personen sehen interne Zustände. |
| RV11 | P0 | Freigabe je System, Seite und Fassung im YAML-Kopf referenzieren. Nur eine verifizierte Entscheidung gilt. Nach einer relevanten Änderung erneut prüfen. Unabhängige Seiten behalten gültige Freigaben. |
| RV01 | P0 | Vorher und nachher im tatsächlichen Template darstellen. Änderungen an Text, Metadaten, Reihenfolge, Beispielen, Quellen und entfernten Inhalten einzeln ansteuern. Auf kleinen Geräten gestapelt vergleichen. |
| RV02 | P0 | Kommentare an Seite, Abschnitt oder Block und geprüfte Fassung binden. Antworten, offene Aufgaben, Zuweisung und Erledigung unterstützen. Veraltete Kommentare kenntlich machen. |
| RV03 | P0 | Persönliche Prüfung, private Notizen, gemeinsames Gespräch, Agentenhinweis, fachliche Freigabe und Veröffentlichung trennen. Eine Freigabe bleibt einer berechtigten Person vorbehalten. |
| RV04 | P0 | Geprüften Stand einschliesslich gerenderter Beispiele, Templates und relevanter Abhängigkeiten nachvollziehbar festhalten. Veränderte Ausgabe erneut prüfen. Bei unklarem Nachweis keine alte Freigabe übernehmen. |
| RV05 | P0 | Gesamten Änderungsumfang vor der Freigabe ermitteln. Enthält ein Antrag auch Programmcode oder weitere Systeme, zeigt Arve den Umfang und wartet auf alle zuständigen Prüfungen. Eine redaktionelle Freigabe allein darf keinen fremden Code veröffentlichen. |
| RV06 | P0 | Bei Anbieteranbindung Rollen und Regeln des Git-Anbieters respektieren. Technische Integration, ausstehende Prüfungen und tatsächliche Auslieferung verfolgen. Bei Fehlern letzten funktionierenden Stand erhalten und gezieltes Wiederholen anbieten. |
| RV07 | P0 | Geschützte Vorschau des gesamten Entwurfs für berechtigte Personen. Keine Entwürfe über Portal, öffentliche Suche, Medienlinks, Caches, statische Exporte oder MCP ausliefern. |
| RV08 | P1 | Prüfwarteschlange, nächste Freigabe, Benachrichtigungen und Rückfragen mit direktem Link zur betroffenen Stelle anbieten. |
| RV09 | P1 | Frühere Veröffentlichung mit ihren Abhängigkeiten wiederherstellen. Auslieferungsstand und Repository anschliessend abgleichen. Abweichungen ausdrücklich anzeigen. |

### Vorgeschlagene Rollen

| Rolle | Erlaubte Tätigkeiten im zugewiesenen Bereich |
|---|---|
| Leser | Veröffentlichte Inhalte ansehen |
| Autor | Eigene und zugewiesene Entwürfe bearbeiten, andere zur Prüfung einladen |
| Prüfer | Zugewiesene Änderungen vergleichen, kommentieren und zurückgeben |
| Herausgeber | Fachlich freigeben und im erlaubten Umfang Veröffentlichung anstossen |
| Administrator | Systeme, Repository-Verbindungen, Zugänge, Profile und Betrieb verwalten |
| Agent | Im freigegebenen Bereich Vorschläge, Änderungen und Prüfberichte liefern, keine menschliche Freigabe erteilen |

Rollen können kombiniert werden. Administrationsrechte allein ersetzen keine vorgeschriebene fachliche Prüfung. Berechtigungen im Studio und direkte Zugriffe auf das Repository sind getrennt zu betrachten. Wer das gesamte Monorepo lesen darf, kann dort gespeicherte Entwürfe ausserhalb der Oberfläche lesen. Bei vertraulichen Entwürfen muss die Ablage entsprechend getrennt werden.

## 8. Betrieb, Sicherheit und Umstieg

| ID | Prio | Anforderung |
|---|---|---|
| OP01 | P0 | Dienst im Kundenumfeld betreibbar machen. Anmeldung, Sitzungsablauf, Rollenwechsel und Entzug von Zugriffen serverseitig durchsetzen. Berechtigungen je System, Aktion und Entwurf prüfen. |
| OP02 | P0 | Nur definierte Aktionen anbieten. Keine freie Shell aus dem Browser. Programme mit getrennten Argumenten starten, Pfade und Verweise prüfen, Schreibbereich einschliesslich symbolischer Links begrenzen. |
| OP03 | P0 | Bei Git-Anbindung Zugangsdaten ausschliesslich serverseitig, kurzlebig und mit minimalen Rechten verwalten. Handelnde Person und Dienstkonto unterscheiden. Personenbezogene Freigabe gegenüber dem Anbieter nachweisen. |
| OP04 | P0 | Arbeitsstände isolieren, Schreibvorgänge koordinieren, Zeit- und Speichergrenzen setzen. Keine fremden Build-Skripte oder Repository-Hooks mit Rechten des Redaktionsdienstes ausführen. Vorschau-Builds getrennt betreiben. |
| OP05 | P0 | Markdown und Medien sicher verarbeiten, externe Beispiele isoliert aus erlaubten Quellen laden. Vorschauen erhalten keine Zugangsdaten der Redaktion. Direkte Dateiänderungen ebenfalls prüfen. |
| OP06 | P0 | Sicherungen, Ablauf und Löschung temporärer Arbeitsstände, Aufbewahrung von Reviews und Wiederanlauf nach Ausfall definieren. Wiederherstellung von Projektdateien, Medien und redaktionellen Zusatzdaten testen. |
| OP07 | P0 | Fehlgeschlagene Übertragungen, blockierte Prüfungen und fehlende Auslieferungen erkennen. Support erhält eine Vorgangskennung. Protokolle enthalten keine Geheimnisse oder unnötigen Inhaltskopien. |
| OP08 | P1 | Unternehmensanmeldung, Gruppen und automatischen Rechteentzug anbinden. Datenschutz, Aufbewahrungsfristen und Speicherorte mit dem Betreiber klären. |
| OP09 | P1 | Systeme anlegen, kopieren, exportieren, archivieren und wiederherstellen. Entfernen aus dem Handbuch und endgültige Datenlöschung aus Historie und Sicherungen ausdrücklich unterscheiden. |
| MI01 | P1 | Vor dem Umstieg Payload-Bestand inventarisieren. Veröffentlichungen, offene Entwürfe, historische Fassungen, Diskussionen, Freigaben, Rechte, Medien, URLs, IDs und Abhängigkeiten getrennt zuordnen. |
| MI02 | P1 | Migration in isolierter Umgebung wiederholbar testen. Fehlende Zuordnungen melden, Altstände nachvollziehbar archivieren und niemals offene Entwürfe in die veröffentlichte Fassung übernehmen. |
| MI03 | P1 | Mindestens zwei unterschiedliche Systeme vollständig vergleichen und ein drittes ohne Codeänderung anlegen. Seitenzahlen, Links, Inhalte, visuelle Beispiele, Suche und Berechtigungen abnehmen. |
| MI04 | P1 | Für den Wechsel genau eine schreibende Quelle bestimmen, letzte Änderungen übernehmen, Rückkehr zum gesicherten Altstand erproben. Payload erst nach bestätigter Abnahme ablösen. |

## 9. Abnahme des Piloten

| Fall | Nachweis für die Abnahme |
|---|---|
| Seitenfreigabe | Zwei Seiten einzeln prüfen. Nur die geprüfte Seite verliert Rahmen und Punkt. Ein extern geändertes Bild macht genau die abhängigen Freigaben ungültig. Ein kopierter YAML-Eintrag verleiht keine Freigabe. |
| Dateimodus | Ohne Studio-Editor, Git oder Datenbank eine extern bearbeitete Kopie nach Neustart vergleichen und gezielt übernehmen. Ohne belegte Basis keine Freigabe. |
| Ohne Git-Erfahrung | Mindestens vier von fünf Designern vergleichen, kombinieren und übergeben einen externen Vorschlag ohne Hilfe, Konsole oder eigenen Checkout. |
| Gemeinsame Arbeit | Ein Agent ändert die Quelle während der Prüfung. Studio bewahrt Entscheidungen, zeigt neue Beiträge und fordert die betroffene Prüfung erneut an. |
| Visuelle Entscheidung | Einen Hinweis übernehmen und ein ersetztes Bild ablehnen. Bei einer Überschneidung eine Variante wählen oder extern eine dritte anfordern. Nur das geprüfte Ergebnis gelangt ins Projekt. |
| Storybook Composition | Zwei Systeme verwenden dieselbe lokale Story-ID. Auswahl, Vorschau und erneutes Öffnen des Entwurfs zeigen jeweils das Beispiel des gewählten Systems mit den gespeicherten Eigenschaften. |
| Entwurfsvorschau | Extern gespeicherte Änderungen erscheinen privat. Bei Vorschauausfall bleiben Vergleichsdaten und Entscheidungen erhalten. Eine fehlende Prüfung blockiert die Freigabe. |
| Dateitreue | Unveränderte Dokumente bleiben bytegleich. Eine kleine Bearbeitung erzeugt nur einen lokalen Diff. Unbekannte Blöcke, Verweise und IDs bleiben intakt. |
| Verbindungsabbruch | Nach einem abgebrochenen Speichervorgang und Neuladen lässt sich die Arbeit wiederherstellen. Wiederholung erzeugt keinen doppelten Entwurf. |
| Prüfung nach Änderung | Nach Freigabe ändert ein Agent das Beispiel. Die alte Freigabe reicht für den neuen Stand nicht aus. |
| Gemischter Antrag | Ein Antrag ändert Dokumentation und Anwendungscode. Ein Herausgeber kann die Dokumentation prüfen, aber keine erforderliche Codeprüfung umgehen. |
| Auslieferung scheitert | Trotz erfolgreicher Integration bleibt die bisherige Veröffentlichung sichtbar. Studio erklärt den Fehler und zeigt die tatsächlich aktive Version. |
| Sichtbarkeit | Eine eindeutige Textmarke und ein Entwurfsbild sind vor Veröffentlichung auf keiner öffentlichen Ausgabe auffindbar. Unberechtigte Konten erhalten keinen Vorschauzugriff. |
| Gestaltungsqualität | Typografie, Beispiel und Übersicht stimmen in Prüfvorschau und veröffentlichter Seite überein. Tastatur, Screenreader, schmale Ansicht und Touch auf einem realen Gerät werden geprüft. |
| Suche | Für mindestens neun von zehn vorab festgelegten Alltagsfragen erscheint die passende Regel unter den ersten drei Treffern. |
| Reaktionszeit | Vorgeschlagene Zielwerte im vereinbarten Test-Monorepo bei üblicher Verbindung sind unter 100 ms für lokale Eingaberückmeldung, unter zwei Sekunden für Seitenwechsel und unter fünf Sekunden für bestätigtes Speichern nach der Bündelung, jeweils im 95. Perzentil. |

Die Zahlen sind vorgeschlagene Abnahmekriterien. Es liegen keine Messungen oder Testergebnisse vor.

## 10. Entscheidungen je Betriebsart

Der erste Durchlauf nutzt Dateien. Die Wahl des Git-Anbieters und der zugehörigen Konten betrifft erst die optionale Integration.

1. **Git-Anbieter** Welcher Anbieter und welches Betriebsmodell werden zuerst unterstützt? Empfehlung ist der tatsächlich eingesetzte Dienst des Pilotkunden.
2. **Zugänge** Brauchen alle Redakteure ein Konto beim Anbieter oder vermittelt Arve den Zugriff? Persönliche Freigaben und die Regeln des Kunden müssen in beiden Fällen nachvollziehbar bleiben.
3. **Veröffentlichung** Kann das Handbuch getrennt von der Anwendung ausgeliefert werden? Empfehlung ist eine eigene Dokumentationspipeline mit gemeinsam versionierten Quellen.
4. **Review-Einheit** Empfehlung ist ein gemeinsamer Entwurf für zusammengehörige Seiten mit sichtbarer Prüfung pro Seite. Bei gemischten Anträgen gelten zusätzlich die Regeln der Entwicklung.
5. **Designumfang** Im Piloten konfiguriert die Redaktion Beispiele. Änderungen an produktiven Token-Dateien oder Komponenten wären eine eigene Produktentscheidung.
6. **Zusammenarbeit** Zum Start wird asynchron gespeichert und aktualisiert. Live-Cursor und gleichzeitige Texteingabe sind ein späteres Vorhaben.
7. **Altbestand** Welche Historie muss im Studio bearbeitbar bleiben und welche darf als lesbares Archiv erhalten werden?

**Empfohlener erster Praxistest** Den Button-Ablauf aus Abschnitt 2 ohne Editor durchführen. Danach optional den Basiseditor einschalten, einen Satz korrigieren und ein Bild mit Alternativtext ergänzen. Die neue Fassung muss nach Abschalten des Editors extern lesbar und vollständig prüfbar bleiben.

## Bezugspunkte

Der heutige Funktionsumfang ist in [Redaktion und Betrieb](operations.md), [Seitenstruktur](contracts/canonical-page-structure.md), [Darstellungen](contracts/page-presentations.md) und [Suchmetadaten](contracts/search-metadata.md) beschrieben.

Für die technische Machbarkeit sind [Prozessaufrufe in Node.js](https://nodejs.org/api/child_process.html), [Git-Arbeitsverzeichnisse](https://git-scm.com/docs/git-worktree) und [Git Push](https://git-scm.com/docs/git-push) relevant. GitHub dient als Beispiel für [Reviews über eine API](https://docs.github.com/en/rest/pulls/reviews) und [Regeln für geschützte Branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).
