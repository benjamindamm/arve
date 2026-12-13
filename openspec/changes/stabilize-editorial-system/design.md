# Grenzen zwischen Arve und Payload

## Ausgangslage

Das [Review](../../../docs/proof/editorial-review-2026-12-13.md) bezieht sich auf Payload 3.93.0 und PostgreSQL 16. Es belegt die Kopplungen im installierten Stand. Die gegenseitige Sperre ist ein aus dem Code abgeleitetes Risiko. Ein Versionswechsel wurde dabei nicht erprobt.

Die Update-Prüfung, die kritischen Adapter und die Absicherung des CMS rücken aus P1 des Reviews nach P0. Ein grüner Build allein erkennt weder geänderte Hook-Reihenfolgen noch einen abgeschnittenen Speichern-Knopf.

## Geplante Aufteilung

| Verantwortung | Arve bestimmt | Die Payload-Anbindung übernimmt |
| --- | --- | --- |
| Zugriff | Rolle, Systemzuordnung, erlaubte Aktion | Sitzung und Benutzer lesen, Systemrechte auf CMS-Abfragen anwenden |
| Redaktion | Zustandsübergänge, Inhalts-Hash, Freigabeentzug, Vergleich und Prüfstand | Dokumente und Versionen in Arve-Daten übersetzen, Hooks aufrufen |
| Schreiben | Sperrreihenfolge, Konfliktregel, Übereinstimmung von Version und Ereignis | Request, Transaktion, PostgreSQL-Sperren, Versionsoperation und Ereignisspeicherung |
| Oberfläche | Aktionen, Beschriftungen, Vergleich, Sprungziele | Komponentenplätze, Formular-Hooks, Navigation, Präferenzen und eng begrenzte CSS-Anpassungen |

Der Fachkern kennt einfache Arve-Daten wie System-ID, Akteur, Seitenfassung und Aktion. Er importiert weder Payload, generierte Payload-Typen, Datenbankadapter noch CMS-Komponenten. Der Anwendungsdienst führt die Schritte über kleine Schnittstellen zusammen. Nur die Integrationsschicht übersetzt zwischen diesen Schnittstellen und dem CMS. Eine Importprüfung schützt die Grenze auch vor indirekten Abhängigkeiten über Sammelmodule. Ein Test mit einem Speicherersatz führt die Regeln ohne CMS-Start aus. Ein separates Vertragsprüfprogramm prüft die echten Adapter.

Die Aufteilung gilt für neue und migrierte Teile der Redaktion. Bestehende Collection-Definitionen bleiben Payload-Einstiegspunkte. Kein zweites Versionsarchiv und keine allgemeine Plugin-Plattform. Fachregeln für CMS, API und Vergleich werden gemeinsam genutzt.

## P0 – Verlässlicher Schreibpfad

1. Die Sitzung einmal prüfen. System, Rolle und Absicht aus dem authentifizierten Kontext ableiten. Bei Benutzeraktionen die Zugriffskontrolle des CMS eingeschaltet lassen. Vertrauenswürdige Importpfade getrennt halten.
2. Für Seiten immer zuerst die Baumsperre und danach die betroffenen Seitensperren in aufsteigender ID-Reihenfolge nehmen. Dieselbe Funktion für Editor, API, Vergleich, Wiederherstellung und Seitenbaum nutzen. Bei neuen Seiten ohne ID beginnt die Operation unter der Baumsperre. Eine innere Operation übernimmt die vorhandene Transaktion.
3. Unter der Sperre den aktuellen Prüfstand erneut lesen. Eine inzwischen geänderte Fassung beendet die Entscheidung mit HTTP 409. Der Client fordert zum Neuladen auf und wiederholt die Freigabe nicht automatisch.
4. Zustandsübergang und Inhalt prüfen, Änderung speichern, konkrete Version zuordnen und Ereignis im selben Vorgang schreiben. Bei jeder Abweichung alles zurückrollen. Der Abschluss einer kombinierten Freigabe und Veröffentlichung ist atomar. Die Regeln für Implementierungen und Modulkonfigurationen bleiben erhalten.
5. Ein gescheiterter Zugriff auf die Transaktion oder eine fehlende Version stoppt den Schreibvorgang. Es gibt keinen Ersatz durch ungesperrtes Speichern, blindes Vertrauen in „latest“ oder eine getrennte Verbindung.

### Empfindliche Payload-Annahmen

| Heute zu prüfen | Grenze und Nachweis |
| --- | --- |
| [Transaktionszugriff](../../../src/access/transaction-lock.ts) über `db.sessions[id].db` | Bevorzugt unterstützte Schnittstellen verwenden. Jeden unvermeidbaren internen Zugriff an einer Stelle mit Versionsbezug und Ausfalltest dokumentieren. |
| [Hooks und Protokoll](../../../src/access/publication.ts) mit `args`, `context.isRestoringVersion` und `latest` | Operation und Entwurfsabsicht typisiert übersetzen. Zeitpunkt und Zuordnung der Version für jede betroffene Collection prüfen. |
| [Wiederherstellung](../../../src/access/restore-draft.ts) über `restoreVersionOperation` und eigenen Versionspfad | HTTP-Routing und Versionsknopf bis zum gespeicherten Entwurf testen. Die öffentliche Fassung bleibt gleich. |
| [Entscheidung](../../../src/app/(docs)/redaktion/aenderungen/[id]/entscheidung/route.ts) und [Lesen](../../../src/docs/review/data.ts) | Die Prüfung übernimmt denselben authentifizierten Request und Transaktionskontext. Der HTTP-Handler übersetzt Eingaben und Fehler, der Dienst trifft die Entscheidung. |
| [Admin-CSS](../../../src/admin/editor.css) und [Seitenaktionen](../../../src/admin/page-tree-links.tsx) | Öffentliche Komponentenplätze bevorzugen. Verbleibende Abhängigkeiten von `.doc-controls__wrapper`, `.nav` und der DOM-Struktur separat erfassen und nur im Seiteneditor anwenden. |

### Menschliche Verantwortung

Für jeden Redaktionsagenten ein eigenes, dem jeweiligen System zugeordnetes Autorenkonto vorsehen. Keine geteilte Administratorsitzung für Agentenaufträge. Freigeben und Veröffentlichen bleiben berechtigten Personen vorbehalten. Rollen allein können einen Menschen nicht erkennen. Kontozuordnung, Rechteprüfung und Audit sind deshalb gemeinsam abzunehmen. Der Frontendvergleich bleibt auf Administratoren beschränkt. Herausgeber arbeiten im CMS.

**Offene Produktentscheidung:** Soll für jeden Inhalt ein anderer Mensch als der letzte Autor freigeben müssen? Der Entwurf führt keine solche Pflicht ein. Falls sie gewünscht wird, sind Identität, Vertretung und bestehende Freigaben gesondert zu regeln.

## P1 – Vergleich und Anzeige

Die minimale Standprüfung aus P0 wird die gemeinsame Quelle für Detailansicht, Aktualitätsabfrage und Entscheidung. Sie berücksichtigt veröffentlichte Fassung, Entwurf, Systemstand, Pfade, verknüpfte Ziele, darstellungsrelevante Pakete und Build. Inhalts-Hash und Prüfstand erfüllen verschiedene Aufgaben. Eine veraltete persönliche Prüfung darf keine Freigabe erzeugen oder zurücknehmen.

Die [Liste](../../../src/docs/review/data.ts) liefert Zusammenfassungen. Der Vergleich lädt das gewählte Paar. Persönliche Notizen werden über eine eigene Schnittstelle pro Benutzer und Seite gelesen. [Ereignisse](../../../src/collections/PublicationEvents.ts) bleiben davon unabhängig. Das [Änderungsmodell](../../../src/docs/review/model.ts) liefert fachliche Schlüssel. Die [Vorschau](../../../src/docs/review/frame.ts) löst diese über stabile Block-IDs und explizite Datenattribute auf. Fehlt ein Ziel, bleibt die Änderung lesbar. Der Sprung darf nicht auf ein anderes Feld zeigen.

## P2 – Entscheidungen nach Messung

Bei grossen Beständen zunächst Zeit, Abfragen, Datenmenge und Spitzenspeicher messen. Projektionen und seitenweises Laden nur mit Vergleich gegen dieselben vollständigen Ergebnisse übernehmen. Die Build-ID bleibt Bestandteil des Prüfstands, bis eine alternative Kennung auch Änderungen an Renderern, Stilen und Beispielpaketen zuverlässig erkennt. Bei unklarer Zuordnung bleibt eine erneute Prüfung erforderlich.
