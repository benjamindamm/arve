# Arve · Einstieg für Agenten

Bearbeite den konkreten Nutzerauftrag. Plane, implementiere und veröffentliche nicht gleichzeitig ohne entsprechenden Auftrag. Aktuelle Nutzeranweisungen gehen diesen Hinweisen vor.

## Gezielt einsteigen

| Aufgabe | Zuerst lesen |
| --- | --- |
| Projekt verstehen oder starten | [README](README.md), danach nur die verlinkte Anleitung zur Aufgabe |
| Module, Plugins, Inhaltsblöcke und Erweiterbarkeit | [OpenSpec-Übersicht](openspec/README.md), dann den beauftragten Entwurf |
| Handbuchinhalte erstellen oder überarbeiten | [Autoren-Skills](.agents/skills/README.md), dann den passenden `SKILL.md` |
| Betrieb, Rechte, Veröffentlichungen | [Betrieb](docs/operations.md) |
| Export und Erstimport | [Systemexport](docs/deployment/system-export.md), [Erstimport](docs/deployment/initial-content-import.md) |
| UI Contracts anbinden | [Connector](docs/contracts/connector-usage.md) |
| Seitendarstellungen prüfen | [Seitendarstellungen](docs/contracts/page-presentations.md) |
| Suchmetadaten pflegen | [Suchmetadaten](docs/contracts/search-metadata.md) |
| Autoren-Skills paketieren | [Skill-Pakete](docs/contracts/skill-packages.md) |
| Design-Systeme löschen und wiederherstellen | [System-Lebenszyklus](docs/contracts/system-lifecycle.md) |
| Architektur mit einem zweiten System prüfen | [Proof Bootstrap](docs/proof/bootstrap-second-system.md) |
| MCP ändern | [Gezieltes Lesen](docs/mcp/progressive-reading.md), danach betroffene Provider und Tests |
| Container und Releases | [Docker](docs/deployment/docker.md), [Releases](docs/releases.md) |

Die Modul-OpenSpec ist ein **Entwurf für zukünftige Funktionen**. Ihre Dokumente sind keine Implementierung. Keine der dort vorgeschlagenen Dateien, Umgebungsvariablen oder APIs als vorhanden voraussetzen: zuerst im Code nachsehen. Ein Auftrag zur Dokumentation autorisiert keine Anwendungscode- oder Datenbankänderung.

## Arbeitsregeln

- Vor Änderungen Status und betroffene Dateien prüfen; fremde Änderungen erhalten. Kein pauschales Zurücksetzen, Säubern oder Überschreiben.
- Fachliche Kapitel, Seitentypen, Strukturprofile, Plugins und konkrete Inhaltsblöcke auseinanderhalten. Begriffe und Zustände stehen im OpenSpec-Einstieg.
- Veröffentlichte Daten sind die gemeinsame Grundlage für Portal und MCP. Entwürfe dürfen nicht über öffentliche Endpunkte oder statische Exporte erscheinen.
- UI Contracts ist optional. Keine lokalen Pfade in das benachbarte Repository voraussetzen; importierte, versionierte Pakete verwenden.
- Bestehende Blocktypen, Feldpfade, IDs, URLs, Freigaben und Bestände erhalten. Änderungen am Payload-Schema benötigen einen bewussten Migrationsweg; kein Schema-Push auf bestehende Datenbanken.
- Admin-Ausblendung ersetzt keine serverseitige Rechte- und Datenprüfung. Systembezogene Konfiguration ist keine private Mandantentrennung.
- Keine Firmendaten, Secrets, `.env`-Dateien oder lokale Testsysteme wie Werkraum einchecken. Testdaten und Datenbankversuche isolieren; nicht die laufende Redaktion als Testdatenbank benutzen.
- Quellen, Annahmen und eigene Vorschläge unterscheiden. shadcn ist eine Referenz; dessen Texte nicht als Vorgaben anderer Systeme kopieren.
- Historische Berichte, Contract-Archive und alle Handbuchseiten nicht vorsorglich einlesen. Nur relevante Dateien und für konkrete Belegfragen den betreffenden Nachweis öffnen.
- Nur tatsächlich ausgeführte Prüfungen berichten. Für Code passende Prüfungen aus `package.json` wählen; Datenbankprüfungen brauchen eine ausdrücklich isolierte Datenbank. `npm run dev` kann durch `predev` die Referenzeinrichtung auslösen: vor einem Start die Umgebung prüfen.
- Commit, Push, Release und Veröffentlichung nur auf Nutzerauftrag. Abschluss nennt Ergebnis, tatsächliche Prüfungen und verbleibende Grenzen.

## Übergabe

Für grössere Änderungen Ziel, Ist-Zustand, Entscheidungen, offene Aufgaben und Prüfungen in einer passenden Datei festhalten. Einstieg kurz halten und Detaildateien verlinken. Abgeschlossene Tests beweisen nur den geprüften Stand. Offene OpenSpec-Aufgaben erst nach Umsetzung und Prüfung abhaken.
