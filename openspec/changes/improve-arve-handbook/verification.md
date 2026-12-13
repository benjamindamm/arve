# Abnahme des Arve-Handbuchs

13. Dezember 2026 · Lokale Anwendung und statischer Export mit Basispfad `/arve`. Die [Seitenliste](pages.md) dokumentiert Aufgabe und Sollzustand je Route. Das [Inventar der früheren Darstellungen](../restore-handbook-presentations/inventory.md#ehemalige-systemseiten-im-globalen-handbuch) und die Vorgänger unter `src/docs/page-reworks` im Stand `0b5b6bb` dienten als Vergleich. Die 119 Systemseiten des anderen Vorhabens gehören nicht zu dieser Abnahme.

## P0 · Wissen

Die fünf Übersichten und 14 Beiträge behalten ihre Pfade und die vier Kapitel. Zuvor enthielt die Ausgabe Beschriftungen ohne zugehörige Bedienung. Nun ergänzt die [Registry](../../../src/docs/global-guidance.json) die bisherigen Abschnitte durch strukturierte Blöcke. Such- und MCP-Text enthalten auch die Tabellenwerte, Schritte, Verweise und Codebeispiele. Die Übungen verwenden ausschliesslich lokalen Zustand.

| Beitrag | Beobachtung in der Prüfung |
| --- | --- |
| Auswahl und Suche | Bern in allen drei Varianten gewählt und übernommen. Nach einer Suche ohne Treffer und Leeren des Filters blieb die Auswahl erhalten. |
| Destruktive Aktionen | Abbrechen erhielt den Anfangsfokus. Escape führte zum Auslöser zurück. Abbruch, Entfernen und Zurücksetzen funktionierten. |
| Tabellen und Listen | Atlas blieb nach Sortierung nach Tagen ausgewählt. Teilselektion, Projekt-ID, vier ausgewählte Projekte und leere Auswahl geprüft. |
| Mit dem Handbuch gestalten | Abbruch behielt Alpen. Nach Umbenennung in Gipfel griff die ursprüngliche Suche. Zurücksetzen zeigte Gipfel. Der Pilot ist eine lokale Bearbeitungsübung. |
| Barrierefreiheit | Zwei Fehler führten zur Übersicht, ein Fehler zum einzelnen Feld. Bestätigung, Ablehnung und unklare Antwort samt Statusprüfung ausprobiert. |
| Felder und Fehlermeldungen | Vier Ziele für Aufbau, Prüfung, Eingabe und Text geprüft. |
| Systemzustände | Sechs Situationen haben Meldung und nächsten Schritt. Weiterführende Links zur Übung und Projekttabelle geprüft. |
| Content Design | Vage und konkrete Texte für fünf Schritte stehen einander gegenüber. |
| Komponenten auswählen | Vier Absichten sind den passenden Elementen zugeordnet. Weiterführende Übungen sind verlinkt. |
| Frameworks | Gemeinsame Aufgabe und Prüfungen für Web und native Oberflächen sind getrennt ausgewiesen. |
| Mitwirken | Vier Schritte führen vom Befund zur fachlichen und technischen Übergabe. |
| Releases und Migrationen | Seitenfassung, Contractrevision und Paketversion sind getrennt lesbar. Der fehlende Nachweis für die neue Revision ist ausdrücklich benannt. |
| Technische Anbindung | Werkzeugnamen und Parameter mit dem MCP-Server abgeglichen. Code kopiert. Kein Live-Abruf eines Kundensystems. |
| Von der Quelle zum Release | Vorschau, schreibenden Import und Zuordnung anhand des Connectors unterschieden. Befehle kopiert, keinen Import ausgeführt. |

## P1 · Produktseiten und Arbeitsweg

- Die Übersicht zeigt sechs Gruppen. Die Navigation verbindet alle bestehenden Kapitel, Sprungziele und die Wissensübersicht. Einen mobilen Wechsel von den Autoren-Skills zu Mitwirken und die Rückkehr aus dem Beitrag geprüft.
- Vom Überblick über „Seite einrichten“ zum Vergleich navigiert. Auftrag und Korrekturauftrag per Tastatur kopiert und den Inhalt verglichen. Beide Fragen per Enter und Leertaste geöffnet. Entwurf 1 schloss die erste Antwort, Entwurf 2 liess beide offen. Feldrahmen, Felder, Beispiele, Notiz, Klärung, erneute Prüfung und persönliche Entscheidung durchlaufen.
- In der Statusdemo „Geprüft“ gewählt. Fassung 1 blieb öffentlich. Vom Redaktionskapitel zur Freigabe navigiert, Musterantwort und die offene Entscheidung im Farbdialog geprüft. Fehlende Rechte werden im Text behandelt. Der öffentliche Durchlauf führt keine echten Freigaben aus.

## P2 · Gesamtprüfung

- Chromium öffnete alle 30 Routen in beiden Ausgaben. Bei 320, 360, 768, 1200 und 1280 Pixeln kein horizontaler Seitenüberlauf. Alle 30 Dokumenttitel sind eindeutig. Aktive Navigation, interne Handbuchziele und Abschnittsanker geprüft. Keine Aufrufe geschützter Redaktionsendpunkte beobachtet.
- Die früheren Seitenbreiten von 408 und 454 Pixeln bei einem Fenster von 360 Pixeln wurden auf die Fensterbreite begrenzt. Die Projekttabelle bleibt in einem eigenen Bereich scrollbar. Die Rollenmatrix und inhaltlichen Vergleiche ordnen Werte auf kleinen Bildschirmen untereinander an.
- Skill-Direktlink mit Anker, Aufklappen und Kopieren der Originaldatei, Konfiguration des statischen MCP, Contract-Befehle und Kopierhinweis ohne Zwischenablage geprüft. Die letzte Zeile der Rollenmatrix weist den Portalvergleich allein Administratoren zu.
- Firefox und Orca im isolierten Testcontainer auf der statischen Formularseite. Die Sprachausgabe enthielt Feldnamen, Pflichtstatus, Hinweis, Fehlerübersicht, laufende Übermittlung und bestätigtes Ergebnis. Dies ist eine Stichprobe. Kontrastmessungen und eine vollständige Prüfung mit weiteren Hilfsmitteln stehen aus.
- `npm run typecheck`, `npm run check:canonical-structure`, `npm run check:system-independence` und acht Tests in `global-guidance.test.ts` und `review/model.test.ts` bestanden. Im Export stimmen die kuratierten Links mit den 14 Einträgen von shadcn und neun von Bootstrap überein.

## Exportgrenze

Der reguläre Gesamtbuild benötigt weiterhin eine index.html im Beispielpaket dev.arve.shadcn-handbook 1.0.0. Die 68 im Manifest benannten HTML-Dateien sind vorhanden. Das separat betreute Paket blieb unverändert. Für die Handbuchprüfung wurden die statische Vorbereitung, der Asset-Export mit lokal vorhandenen Artefakten und der Next.js-Export mit Webpack separat durchgeführt. Der Export erzeugte 283 Seiten. Die Prüfung mit `npm run check:static` bestand. Ein vollständiger Neubau aller externen Beispielpakete ist damit nicht belegt. Keine Änderungen am laufenden Container, an der Redaktion oder an den Freigaben.
