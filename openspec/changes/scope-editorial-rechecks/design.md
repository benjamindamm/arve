# Vergleich und Fortgeltung

## Ausgangspunkt

`src/access/output-evidence.ts` nimmt die Build-ID in die Abhängigkeiten auf. `src/docs/review/data.ts` und `src/access/approval-evidence.ts` vergleichen zusätzlich den Systemzeitstempel. Diese Signale eignen sich als Auslöser einer technischen Prüfung. Sie belegen für sich genommen keine sichtbare Änderung. Auch zwei Fassungen, die beide mit dem heutigen Renderer angezeigt werden, belegen keine historische Gleichheit.

## P0 · Entscheidungsregel

Arve verwaltet vier getrennte Informationen pro freigegebener Fassung.

| Information | Zweck |
| --- | --- |
| Normalisierter Inhalt und Version | Eine echte Inhaltsänderung verlangt eine neue menschliche Entscheidung, auch bei gleichem Bild. |
| Versionierter Ausgabenachweis | Enthält die tatsächlich wirksame Ausgabe pro Darstellungsvariante und den Bezug zu den verwendeten Ressourcen. |
| Technische Herkunft | Build-ID, Payload-Version, Renderer, Systemrevision, Abhängigkeiten und Vergleichsverfahren bleiben für Wiederholung und Audit erhalten. |
| Menschliche Entscheidung | Ursprüngliche Person, Rolle, Zeitpunkt, Auftrag und gegebenenfalls Vier-Augen-Prüfung bleiben nachvollziehbar. Aktuelle Schreibrechte werden neu geprüft. |

Ein gemeinsamer Arve-Dienst entscheidet für Liste, Detail, Vorschau, CMS, API, Agentenzugriffe und Veröffentlichung. Die fachliche Entscheidung kennt keine Payload-internen Datenstrukturen. Konflikterkennung über Ausgangsversion, Sperren und Berechtigungsprüfung bleiben unabhängig vom visuellen Vergleich aktiv.

1. Bei Inhaltsänderung die bestehende Freigabe nur für die ursprüngliche Fassung erhalten. Einen neuen Entwurf separat prüfen.
2. Bei geänderter technischer Herkunft die betroffenen Seiten ermitteln. Bei globalen oder unbekannten Auswirkungen alle potenziell betroffenen Seiten automatisch vergleichen.
3. Bei identischer Ausgabe und gültiger Entscheidung einen überprüfbaren Verweis vom Kandidaten zur freigegebenen Referenz speichern. Keine neue menschliche Entscheidung erzeugen.
4. Bei nachgewiesener Abweichung genau eine Prüfaufgabe je betroffener Seite und Fassung mit allen Ursachen erzeugen. Bei fehlender Evidenz den Zustand „Nachweis fehlt“ mit Wiederholungsmöglichkeit ausweisen. Laufende Berechnungen sind keine redaktionellen Aufgaben.
5. Vor dem Schreiben unter Sperre Version, Entscheidungsstand, Vergleichsgrundlage, aktive Abhängigkeiten und Rechte erneut prüfen. Veraltete Ergebnisse verwerfen und bei Konflikten HTTP 409 liefern. Eine ungeklärte Ausgabe darf keine erneute Veröffentlichung autorisieren. Die öffentliche Fassung bleibt erhalten.

## P0 · Belastbare Vergleichsbasis

Beim Freigeben eine unveränderliche Referenz der geprüften Ausgabe sichern. Inhaltsdaten, Medien, Module, externe Artefakte und Renderer revisionsgenau zuordnen. Für ein Update Referenz und Kandidat isoliert mit demselben Datenstand und derselben Variante ausführen. So lassen sich ein während des Updates entstandener Entwurf und eine technische Änderung unterscheiden. Immer gegen die gültige Freigabereferenz vergleichen, damit sich kleine Abweichungen nicht über mehrere Updates summieren.

Den gerenderten Inhalt einschliesslich sichtbarer Texte, Reihenfolge, Links, Alternativtexte, zugänglicher Namen, relevanter Interaktionszustände und Layouts erfassen. Nur dokumentierte, nachweislich wirkungslose Werte wie zufällige technische IDs unter Erhalt ihrer Beziehungen normalisieren. Unterschiedliche URLs, blockierte Beispiele und verlorene Bedienbarkeit dürfen nicht durch gleiche Pixel verschwinden. Blosse Änderungen technischer Hashes führen zur Neuberechnung. Ein identischer DOM-Baum allein beweist keine visuelle Gleichheit.

Der Abhängigkeitsindex erfasst tatsächlich verwendete Blöcke, Schablonen, Module, Styles, Schriften, Medien, Vertragsdateien, verlinkte Inhalte und versionierte Beispiele einschliesslich eingebetteter URLs. Änderungen indirekt verfolgen und Zyklen begrenzen. Bei externen Beispielen auch den Inhalt innerhalb des Frames über geprüfte Artefakte nachweisen. Ein leeres oder nicht geladenes Frame ist kein Gleichheitsbeleg. Keine Netzabrufe in der Schreibtransaktion.

## P1 · Automatische Vergleiche und Bedienung

Referenz und Kandidat in identischer Browserumgebung mit festgelegten Schriften, Sprache, Daten, Zeit und Bewegungszuständen vergleichen. Mindestens 320, 390, 768, 1024 und 1440 Pixel sowie relevante Zustände und Varianten abdecken. Semantik, Tastaturverhalten, Geometrie und Referenzbilder gemeinsam auswerten. Nicht deterministische Ergebnisse wiederholen und bei verbleibender Unsicherheit offen ausweisen. Keine pauschale Pixeltoleranz oder automatische Ersetzung der Referenz.

Berichte an Quellstand, Artefakt, Datensicherung, Prüfumgebung und Vergleichsversion binden. Bestehende technische Release-Sperren gelten weiter. Vor Aktivierung vollständige Zuordnung sicherstellen. Ein technischer Bericht ersetzt keine menschliche Freigabe. Bei einem Rückwechsel nur zum wieder aktiven Stand passende Nachweise verwenden. Alte Vergleichsbilder und Entwürfe bleiben zugriffsgeschützt.

Liste und Detail zeigen etwa „Vergleichstabelle bei 390 px umgebrochen“ oder „Beispielrevision nicht rekonstruierbar“. Vorher, nachher und Differenz mit Textalternative zeigen. Nach System, Ursache und Nachweisstatus filtern. Fehlende technische Belege zuerst dem Betrieb zuordnen. Historische Fälle ohne belegte Entscheidung separat von neuen Änderungen führen. Eine neue menschliche Prüfung kann eine fehlende historische Referenz ersetzen, sobald die aktuelle Ausgabe sicher belegt ist.

## P2 · Betrieb

Vergleiche ausserhalb der Seitenanfrage berechnen. Ergebnisse versionsgebunden und atomar aktivieren. Nach Ausfall oder Indexverlust vollständig neu berechnen. Regelmässig gegen einen vollständigen Lauf abgleichen. Anzahl geprüfter, unveränderter, geänderter und ungeklärter Seiten sowie Laufzeit und Fehlalarme protokollieren. Bei Abweichungen den betroffenen Index verwerfen und die Ursache untersuchen.
