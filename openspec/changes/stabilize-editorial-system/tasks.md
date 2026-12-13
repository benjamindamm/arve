# Umsetzung nach Priorität

Alle Aufgaben sind offen. Erst nach Umsetzung und dokumentierter Prüfung abhaken. Die Kennungen verweisen auf den [Abnahmeplan](acceptance.md).

## 1. P0 – Bestehende Regeln und Schreibvorgänge sichern

- [ ] 1.1 Bestehende Wege von CMS, API, Seitenbaum und Vergleich bis zum Ereignis erfassen. Payload-Annahmen, Rollen, Feldpfade, URLs und beobachtbares Verhalten als Referenz sichern. A1
- [ ] 1.2 Testdaten in `scripts/page-tree.integration.ts` mit gültigen Seitentypen und Strukturrollen neu aufbauen. Bei Zyklen den Ablehnungsgrund prüfen und alle bisher unerreichten Fälle ausführen. A2
- [ ] 1.3 Arve-Regeln für Rechte, Statuswechsel, Hash, Freigabe und Änderungen aus Payload-Hooks ausgliedern. Importgrenze und Tests ohne CMS einrichten. A1
- [ ] 1.4 Sitzungs-, Transaktions-, Versions- und Wiederherstellungszugriffe kapseln. Schreibvorgänge bei fehlenden Garantien abbrechen und vollständig zurückrollen. A3, A4
- [ ] 1.5 Eine Sperrfunktion und denselben Request für alle beteiligten Schreib- und Prüfschritte verwenden. Gleichzeitige Änderungen mit zwei echten Transaktionen und beiden Ausführungsreihenfolgen testen. A3
- [ ] 1.6 Agentenkonten mit Autorenrechten je System, getrennten menschlichen Konten und nachvollziehbarer Zuordnung in der Betriebsanleitung beschreiben und isoliert prüfen. Bestehende Rollen beibehalten und Vier-Augen-Frage separat dokumentieren. A5
- [ ] 1.7 Entscheidungsroute über HTTP samt Konflikt, Berechtigungsfehler und Abbruch zwischen Freigabe und Veröffentlichung prüfen. Wiederherstellung über HTTP und CMS samt Versionsnachweis testen. A3–A5

## 2. P0 – Payload-Wechsel absichern

- [ ] 2.1 Direkt importiertes `@payloadcms/ui` direkt deklarieren. Versionssatz, Lockdatei, generierte Typen und Import Map gemeinsam prüfen. A1
- [ ] 2.2 Abhängigkeiten von internen Payload-Klassen und der DOM-Struktur aus allgemeinen Arve-Stilen lösen und auf den Seiteneditor begrenzen. CMS-Komponentenplätze und Formular-Hooks hinter kleinen UI-Komponenten halten. A6
- [ ] 2.3 Modell-, Aktions-, Seitenbaum-, Veröffentlichungs- und Review-Regressionstests sowie HTTP- und Browserprüfungen beim Pull Request ausführen. Ausgelassene Pflichtprüfungen sichtbar als offen behandeln. A1–A6
- [ ] 2.4 Für Payload-Änderungen bisherigen Stand und Kandidat isoliert mit neuer und migrierter Datenbank vergleichen. Zwei Systeme und öffentliche Ausgaben prüfen. A1–A7
- [ ] 2.5 Rückkehr zu vorheriger App und passendem Datenstand proben. Freigabe- und Abbruchkriterien, Versionsnachweis und Anleitung im Betrieb festhalten. A7

## 3. P1 – Zuständigkeiten sauber trennen

- [ ] 3.1 Gemeinsame Prüfung des aktuellen Stands aus Liste und Darstellung herauslösen. Detail, Standabfrage und Entscheidung gegen dieselben Abhängigkeiten prüfen. A8
- [ ] 3.2 Listenprojektion, Laden einzelner Fassungen und persönliche Notizen voneinander trennen. Vorhandene Präferenzen erhalten und die Trennung vom Ereignisprotokoll prüfen. A8
- [ ] 3.3 Sprungziele über Block-IDs und explizite Datenattribute anbinden. Rendererwechsel, Verschieben und fehlende Ziele in zwei Systemen testen. A6, A8
- [ ] 3.4 Verbleibende Zugriffe auf interne CMS-Strukturen je Adapter dokumentieren. Änderung einer internen Schnittstelle simulieren und die nötige Anpassung auf den Adapter begrenzen. A1, A6

## 4. P2 – Vergleich skalieren und Prüfstände präzisieren

- [ ] 4.1 Reproduzierbaren grossen Testbestand aufbauen. Laufzeit, Abfragen, übertragene Daten und Spitzenspeicher für Liste und Detail getrennt dokumentieren. A9
- [ ] 4.2 Projektionen oder seitenweises Laden nur bei messbarem Vorteil und unveränderten Ergebnissen übernehmen. Andernfalls den bisherigen Weg mit Begründung beibehalten. A9
- [ ] 4.3 Alternative zur Build-ID gegen inhaltliche und rein technische Änderungen prüfen. Nur bei vollständigem Nachweis einsetzen, sonst den konservativen Prüfstand beibehalten. A9
