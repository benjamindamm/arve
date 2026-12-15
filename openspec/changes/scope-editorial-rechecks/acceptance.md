# Bestandsübernahme und Abnahmeplan

## Bestandsaufnahme vom 13. Dezember 2026

Nur lesende Auswertung der laufenden Instanz. Alle 166 Seiten waren veröffentlicht. Keine der 163 Seiten mit Status `checked` hatte einen gespeicherten `publication_proof`. Die Zahlen sind eine Momentaufnahme dieser Installation und keine festen Grenzwerte im Laufzeitcode.

| Gruppe | Anzahl | Befund und nächster Schritt |
| --- | ---: | --- |
| A | 118 | Prüfhash entspricht dem gespeicherten Inhaltshash. Prüfer und Zeitpunkt sind vorhanden. Mindestens ein passendes Ereignis `approved` mit zugehöriger Seitenversion existiert. Eindeutigkeit, Identität, historische Ausgabe und heutige Gleichheit noch prüfen. |
| B | 45 | Kein Prüfhash, Prüfer oder Prüfzeitpunkt im Seitendatensatz und kein Ereignis `approved` für die Seite. Sicherungen und frühere Protokolle prüfen. Ohne belastbare Belege einmalige menschliche Prüfung vor erneuter Verwendung. |
| Ausgeschlossen | 3 | Status `review`. Keine Übernahme und keine automatische Aufwertung. |

Die Verknüpfung für Gruppe A prüfte Dokumenttyp, Seiten-ID, Ereignisaktion, gespeicherten Inhaltshash und die Eltern-ID der referenzierten Version. Sie ersetzt weder die Neuberechnung aus der Version noch den Nachweis der damaligen Darstellung. Die Anzahl sofort übernehmbarer Fälle ist offen.

## P0 · Ablauf je Installation

1. Vor dem Wechsel eine konsistente Sicherung von Datenbank, Versionen, Ereignissen, Medien, Konfiguration, Artefakten und verfügbaren historischen Builds erstellen. Wiederherstellung isoliert prüfen. Fehlende historische Dateien im Inventar markieren.
2. Die Vorschau ohne Schreibzugriff auf den Bestand ausführen. Je System, Seite und geprüfter Version die Freigabekette bis zur aktuell veröffentlichten Fassung verfolgen. Inhalt mit dem passenden historischen Verfahren nachrechnen. Person, Berechtigung zum damaligen Zeitpunkt, Widerrufe, zeitliche Reihenfolge und Versionszuordnung verifizieren. Ein heute bestätigtes Konto belegt keine frühere Handlung.
3. Die damalige Ausgabe aus gesicherten Referenzen oder eindeutig zugeordnetem Build samt damaligen Abhängigkeiten rekonstruieren. Mit der aktuellen Ausgabe vergleichen. Bei fehlender Referenz keine heutige Aufnahme als historischen Beleg verwenden.
4. Genau ein Ergebnis pro Fall ausgeben. Bei fehlender Entscheidung zuerst „Entscheidung ungeklärt“, sonst bei fehlender Vergleichsbasis „Ausgabe ungeklärt“, dann „Ausgabe geändert“ oder „übernehmbar“. Alle weiteren Gründe im Detail erhalten. Im eingefrorenen Ausgangsbestand muss die Summe 163 ergeben. Die drei übrigen Seiten separat ausweisen.
5. Erst nach Prüfung des Berichts die belegten Fälle in einem gesonderten, ausdrücklich ausgelösten Lauf übernehmen. Vor jedem Schreiben die Ausgangsrevision und alle Nachweise erneut abgleichen. Seit der Vorschau veränderte Fälle überspringen und neu einordnen. Neue Entwürfe niemals mit der alten Entscheidung versehen.
6. Je Übernahme einen eigenen, rücknehmbaren Nachweis mit Lauf-ID, Referenz auf Originalentscheidung, Fassung, Vergleichsergebnis und Ausführendem anlegen. Originalereignisse, Inhalte, Versionen, Status und Zeitstempel erhalten. Keine fingierte Freigabe und keine Veröffentlichung erzeugen. Wiederholung darf keine Duplikate anlegen.
7. Abbruch, Fortsetzung und Rücknahme auf der Kopie testen. Rücknahme entzieht nur die Zuordnungen des betroffenen Laufs und protokolliert dies. Spätere echte Entscheidungen bleiben gültig. Vorher-nachher-Inventar, öffentliche Ausgabe und CMS-, MCP-, Such- und Exportzugriffe prüfen.

## Abnahmematrix

| Auslöser | Erwartung |
| --- | --- |
| Neustart, erneuter identischer Build, Änderung der Admin-Oberfläche | Keine zusätzlichen Prüfaufträge |
| Payload-, Next.js- oder Laufzeitwechsel bei gleicher Ausgabe | Keine zusätzlichen Prüfaufträge und weiterhin korrekte Rechte, Versionszuordnung und Konfliktsperren |
| Systemzeitstempel oder ungenutztes Paket geändert | Keine zusätzliche Prüfung |
| Paket, Bild, Modul, Schablone oder Inhaltsblock geändert | Nur Seiten mit tatsächlich veränderter Ausgabe oder ungeklärtem Nachweis erscheinen mit Ursache |
| Globale Styles ändern nur einen Umbruch bei 390 px | Automatischer Vergleich aller potenziell betroffenen Seiten, genau die betroffene Seite erhält eine Aufgabe |
| Linkziel, zugänglicher Name oder Tastaturaktion geändert, Bild identisch | Abweichung erkannt |
| Redaktioneller Inhalt geändert, Darstellung identisch | Neue inhaltliche Freigabe erforderlich |
| Historische Referenz oder externe Revision fehlt | Keine automatische Übernahme, gezielter Hinweis und geschützter Wiederholungsweg |
| Änderung während Vergleich, Ausfall oder Rückwechsel | Kein veralteter Nachweis autorisiert eine Veröffentlichung |
| Gruppen A und B, doppelte und widersprüchliche Ereignisse, Wiederholung | Vollständige Bilanz und keine unbelegte Entscheidung |
| Normales Update nach Abschluss aller Altfälle, keine offenen Entwürfe | Leere Prüfwarteschlange |

Mit zwei Systemen, einem zusätzlichen generischen Testsystem und allen Rollen isoliert prüfen. Den initialen und wiederholten Listenaufruf mit gleicher Datenmenge messen. Vergleichsbilder dürfen beim Listenaufruf weder erzeugt noch vollständig geladen werden. Alle Angaben ausser der Bestandsaufnahme sind geplante Prüfungen.
