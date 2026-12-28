# Umsetzung für 0.9.0

Alle 26 Aufgaben sind umgesetzt. Die [Abnahmefälle](acceptance.md) liefen lokal mit dem gepackten Archiv, isolierten Projekten und Testdaten. Der [Abnahmebericht](implementation.md) hält die Versionen, Ergebnisse und Grenzen fest.

## 1. Auslieferbares Paket

- [x] 1.1 Ein eigenes npm-Manifest, ein ausführbares `arve` und den Paketbau anlegen. `npm pack --json` und die Hilfe aus dem installierten Archiv im leeren Testprojekt prüfen.
- [x] 1.2 Quellpfade, mitgelieferte Ressourcen und beschreibbare Arbeitsbereiche trennen. Zwei parallele Projekte mit schreibgeschützter Paketinstallation testen.
- [x] 1.3 Kern, Portal, Host, Studio mit und ohne Editor sowie benötigte Handbuch- und Markenressourcen ausliefern. Den Start ohne Arve-Checkout und ohne weitere Installationsbefehle nachweisen.
- [x] 1.4 Dateiliste, Versionsangaben, Prüfsummen und erlaubte Anleitungen dokumentieren. Einen fehlenden Programmeinstieg und eine zusätzliche private Testdatei im Packtest ablehnen.

## 2. Projektmodell und Composition

- [x] 2.1 Versioniertes Schema und gemeinsamen Leser für `arve.config.ts` erstellen. Beispiele für Handbuch, Bibliothek und Kombination mit der echten Prüfung abgleichen. Dynamische Ausdrücke und unzulässige Felder ohne Ausführung abweisen.
- [x] 2.2 Projektgrenze, explizite Konfiguration und Auflösung von Pfaden einschliesslich Markenbildern testen. Aufrufe aus Unterordnern, überlappende Wurzeln und Symlinks abdecken.
- [x] 2.3 System-, Referenz- und Story-Zuordnung an Host, Portal und Katalog anschliessen. Gleiche Story- und Docs-IDs unter einer Domain, getrennte Control-Werte, bereits geladene Vorschauen, konfigurierte Starts, benannte MDX-Seiten und eine dritte Referenz ohne Codeänderung mit dem Archiv prüfen.
- [x] 2.4 Lokale Ausgabeordner und URLs mit eigener nativer Ansicht unterstützen. CORS, Einbettung, verzögerte und unlesbare Indizes, schnellen Wechsel, fehlenden Start und kollidierende Metadaten im Browser prüfen. Grenzen bei Volltext, verschachtelten Hosts und globalen Werkzeugen dokumentieren.

## 3. Einrichtung

- [x] 3.1 Lesende Projekterkennung und Zielauswahl für npm-Projekte, Workspaces und vorhandene Storybooks bauen. Mehrdeutigkeit, pnpm, Yarn Plug’n’Play und unbekannte Paketverwaltung prüfen. Keine fremde Paketverwaltung starten oder Projektregeln lockern.
- [x] 3.2 Einen gemeinsamen Plan für Dialog und Flags entwickeln. Gleiche Antworten müssen dieselben Ziele und Versionen ergeben. Pflichtwerte, `--dry-run`, fehlendes Terminal und widersprüchliche Optionen prüfen.
- [x] 3.3 Den Assistenten mit verständlichen Voreinstellungen, Zurück, Abbruch und detaillierter Vorschau implementieren. Einen vollständigen Terminaldurchlauf mit Tastatur, auf schmaler Breite und ohne Farbe protokollieren.
- [x] 3.4 Das bestätigte Paket mit exakter Version ins richtige Manifest aufnehmen. Den installierten Einstieg, das Lockfile, `--no-install` und den zweiten unveränderten Lauf in isolierten Projekten prüfen.
- [x] 3.5 Handbuch aus der bestehenden Struktur erzeugen oder validierten Bestand einbinden. Die fünf Kapitelrollen, unveränderte vorhandene Quellen, Skill-Prüfsummen und den Konflikt mit einer lokalen Anpassung testen.
- [x] 3.6 Schreibplan vor Anwendung nachprüfen, unvollständige Läufe erkennen und eigene Änderungen gezielt zurücknehmen. Fehler beim Installieren, Abbruch während eines Schreibvorgangs und konkurrierende Änderungen injizieren. Den Wiederanlauf dokumentieren.

## 4. CLI und lokale Dienste

- [x] 4.1 Hilfe, Version, Fehlerklassen, Ausgabekanäle und Exitcodes über das installierte Programm testen. Fehlerprotokolle auf Testschlüssel und Fachinhalte prüfen.
- [x] 4.2 `arve dev` mit laufender Bibliothek oder lokalem Verzeichnis und aktualisierbaren Handbuchquellen verbinden. Geänderte Markdown-Regel über Suche und Direktlink erreichen. Belegte Ports und Aufräumen eigener Prozesse testen.
- [x] 4.3 `arve studio` an die private Konfiguration anbinden und die erforderlichen Verwaltungsbefehle aus dem Paket zugänglich machen. Erststart, falsche Projektzuordnung, getrennte Hostnamen, Zugriff ohne Rolle und fehlende private Ablage testen.
- [x] 4.4 Den Weg von der Bibliotheksauswahl bis zum freigegebenen Export mit installierten Werkzeugen dokumentieren. Dateimodus ohne Git, verwaltete Übernahme, optionalen Editor und Git-Vorschlag mit isoliertem Test-Remote prüfen.

## 5. Statische Leseansicht

- [x] 5.1 Getrennte Release-Eingabe und Prüfung des exakten Inhaltsstands implementieren. Einen bestätigten Studio-Export und einen ausdrücklich zugelassenen Altbestand ohne Studio bauen. Manipulierte Nachweise, veränderte Quellen und lokale URLs ablehnen.
- [x] 5.2 `arve build` an denselben geprüften Stand für Portal, Suche, Medien und eigenständige Docs binden. Bei Teilfehlern die frühere Ausgabe unverändert erhalten und fremde Zielordner schützen.
- [x] 5.3 Den fertigen Unterpfad auf einem statischen Server mit getrennten Origins testen. Die gesamte Ausgabe auf private Testmarker, Redaktionszugänge, absolute Rechnerpfade und unerwartete Dateien prüfen.

## 6. Installation bei Teams und Release-Vorbereitung

- [x] 6.1 Die [Abnahmematrix](acceptance.md) in CI mit dem gepackten Archiv durchlaufen. Leeres Projekt, Nx mit Angular, weitere Frameworks, Builder, Paketmanager und Störfälle ohne Zugriff auf den Arve-Quellbaum prüfen. Abweichende URL-Parameter in der sichtbaren Handbuchvariante erkennen.
- [x] 6.2 Vorher und nachher den unveränderten nativen Storybook-Build prüfen. Paketwechsel, Rückkehr zur Vorgängerversion und Entfernen mit fortbestehenden Kundenquellen dokumentieren und testen.
- [x] 6.3 Gemeinsame Versionsprüfung und Release-Artefakte um das CLI-Paket ergänzen. Im Probelauf mit zwei Archiven den jeweils richtigen Zielnamen, Prüfsummen, Registry und getrennte Freigaben nachweisen. Bei vertauschten Dateien muss die Prüfung fehlschlagen.
- [x] 6.4 npm-Namespace, Lizenz und mitgelieferte Rechtehinweise vor öffentlicher Verteilung festhalten. Die Einrichtung des autorisierten Veröffentlichungswegs und das Verhalten bei bereits belegter Version ohne öffentlichen Versand prüfen.
- [x] 6.5 Einstieg, CLI-Hilfe, Beispielkonfiguration, Betrieb und Release-Anleitung auf den tatsächlich funktionierenden Weg abstimmen. Alle dokumentierten Einstiege aus einem frischen Projekt testen und Ergebnisse samt Grenzen festhalten.

Der [Pages-Workflow](../../../.github/workflows/pages.yml) aktualisiert die Website aus `main`. Für die Veröffentlichung der Pakete von 0.9.0 gilt der separate [Release-Ablauf](../../../docs/releases.md).
