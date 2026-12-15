# Arve · Einstieg für Agenten

Bearbeite den konkreten Nutzerauftrag. Plane, implementiere und veröffentliche nicht gleichzeitig ohne entsprechenden Auftrag. Aktuelle Nutzeranweisungen gehen diesen Hinweisen vor.

## Aktuelles Produkt

Arve basiert auf [Storybook](storybook/README.md). [Studio](storybook/studio/README.md) arbeitet optional mit Dateien oder Git. Für Systemquellen gelten der [Quellvertrag](storybook/studio/format.md) und die versionierten Markdown- und YAML-Dateien. Produktanleitungen liegen unter [docs/arve-handbuch](docs/arve-handbuch/). Private Arbeitsstände und Nachweise gehören ausserhalb des öffentlichen Builds.

Die alte Payload-Anwendung, Datenbank, Seeds und Docker-Anleitungen sind [archiviert](docs/payload-einstieg.md). Die bisherigen öffentlich lesbaren Daten stammen aus einem getrennten, unveränderlichen Archiv. Keine alten Start- und Seed-Skripte auf das aktuelle Projekt anwenden.

## Gezielt einsteigen

| Aufgabe | Zuerst lesen |
| --- | --- |
| Projekt verstehen oder starten | [README](README.md), danach nur die verlinkte Anleitung zur Aufgabe |
| Module, Plugins, Inhaltsblöcke und Erweiterbarkeit | [OpenSpec-Übersicht](openspec/README.md), dann den beauftragten Entwurf |
| Handbuchinhalte erstellen oder überarbeiten | [Seitentypen und Autoren-Skills](docs/handbook/authoring/page-types-and-skills.md), [verständlich schreiben](docs/handbook/authoring/plain-language.md), dann den passenden `SKILL.md` |
| Seitenstruktur, Skills, globale Leitfäden | [Kanonischer Seitenaufbau](docs/contracts/canonical-page-structure.md) |
| Betrieb, Rechte, Veröffentlichungen | [Betrieb](docs/operations.md) |
| Freigegebenen Stand exportieren und sichern | [Studio-Betrieb](storybook/studio/betrieb.md) |
| UI Contracts anbinden | [Connector](docs/contracts/connector-usage.md) |
| Beispiele und Stories anbinden | [Beispieldaten](storybook/studio/format.md#bilder-und-beispiele) |
| Autoren-Skills paketieren | [Skill-Pakete](docs/contracts/skill-packages.md) |
| Mehrere Systeme und Composition prüfen | [Storybook-Prüfungen](storybook/README.md#tests) |
| Website auf GitHub Pages ausliefern | [Statischer Build](docs/deployment/github-pages.md) |
| MCP ändern | [Gezieltes Lesen](docs/mcp/progressive-reading.md), danach betroffene Provider und Tests |
| MCP-Bridge für Live-Clients | [Bridge](docs/mcp/bridge.md) |
| Versionen und Releases | [Releases](docs/releases.md) |

Die Modul-OpenSpec ist ein **Entwurf für zukünftige Funktionen**. Ihre Dokumente sind keine Implementierung. Keine der dort vorgeschlagenen Dateien, Umgebungsvariablen oder APIs als vorhanden voraussetzen: zuerst im Code nachsehen. Ein Auftrag zur Dokumentation autorisiert keine Anwendungscode- oder Datenbankänderung.

## Arbeitsregeln

- Vor Änderungen Status und betroffene Dateien prüfen; fremde Änderungen erhalten. Kein pauschales Zurücksetzen, Säubern oder Überschreiben.
- Fachliche Kapitel, Seitentypen, Strukturprofile, Plugins und konkrete Inhaltsblöcke auseinanderhalten. Begriffe und Zustände stehen im OpenSpec-Einstieg.
- Nur freigegebene Daten ausliefern. Entwürfe dürfen nicht über öffentliche Endpunkte oder statische Exporte erscheinen. Der statische MCP-Stand ist ein eigenständiges Archiv.
- UI Contracts ist optional. Keine lokalen Pfade in das benachbarte Repository voraussetzen; importierte, versionierte Pakete verwenden.
- Bestehende Blocktypen, Feldpfade, IDs, URLs, Freigaben und Bestände erhalten. Formatänderungen benötigen einen bewussten Migrationsweg. Alte Datenbanken unangetastet lassen.
- Ausgeblendete Bedienelemente ersetzen keine serverseitige Rechte- und Datenprüfung. Systembezogene Konfiguration ist keine private Mandantentrennung.
- Keine Firmendaten, Secrets, `.env`-Dateien oder lokale Testsysteme wie Werkraum einchecken. Testdaten und Sicherungen isolieren. Keine laufende Redaktion für Versuche benutzen.
- Quellen, Annahmen und eigene Vorschläge unterscheiden. shadcn ist eine Referenz; dessen Texte nicht als Vorgaben anderer Systeme kopieren.
- Historische Berichte, Contract-Archive und alle Handbuchseiten nicht vorsorglich einlesen. Nur relevante Dateien und für konkrete Belegfragen den betreffenden Nachweis öffnen.
- Nur tatsächlich ausgeführte Prüfungen berichten. Für Code passende Prüfungen aus dem jeweiligen `package.json` wählen. Den Produktbuild aus `storybook/` unabhängig von den Prüfwerkzeugen im Projektstamm testen.
- Commit, Push, Release und Veröffentlichung nur auf Nutzerauftrag. Abschluss nennt Ergebnis, tatsächliche Prüfungen und verbleibende Grenzen.

## Harte Bedingung: Design-Systeme sind Daten

Arve muss jedes dokumentierte Design-System gleich behandeln. Kunden pflegen Inhalte in Markdown und YAML. Ein neues System benötigt keine Änderungen am Arve-Code.

- Gemeinsamer Laufzeitcode unter `src/` und in den Arve-Renderern enthält keine design-system-spezifischen Verzweigungen, Pfade, Felddefinitionen, Renderer oder Inhalte. Verboten sind insbesondere `system === 'shadcn'`, feste `/systems/shadcn/...`-Pfade und slugbasierte Auswahlhilfen.
- Neue Design-Systeme funktionieren ohne Codeänderung: allgemeine Seitentypen, allgemeine Felder und generische Renderer.
- Inhalte, Kategorien, Darstellungsbindungen, Versionen und Beispiele liegen in den Systemquellen und den zugehörigen Bibliotheken.
- Kanonische Felder dürfen leer bleiben, wenn ein System das Konzept nicht kennt. Ein allgemeines Freitextfeld deckt Besonderheiten ab; es gibt keine systemspezifischen Pflichtfelder.
- Auch die Seitenhierarchie ist für alle Systeme gleich: ein Systemstart, darunter dieselben Kapitelrollen, darunter die Seiten. Kapitel dürfen leer bleiben; systemspezifische Elternstrukturen sind unzulässig.
- Jede Seite folgt einem festen Seitentyp. Die Skill-Bindung ist datengetrieben und frei gestaltbar: geerbt, überschrieben oder bewusst gelöst. Ohne Seitentyp entsteht keine neue Referenzseite; keine freihändigen Systemtexte und keine neuen Annahmen pro System.
- Allgemeine Leitfäden liegen unter `docs/arve-handbuch/wissen/` und gehören keinem Design-System an. Systemseiten bleiben systemgebunden. Die Systemnavigation verlinkt globale Leitfäden über `guidance` in `navigation.yaml` ohne Kopie oder zweite URL. Die archivierten MCP-Daten behalten ihre Scope-Kennzeichnung.
- Arve-eigene Texte, Produktanleitung und Autoren-Skills sind mit Arve versioniert und bleiben getrennt von Kundeninhalten.
- Arves eigene Produktoberfläche (Admin, Portalrahmen, Suche, Dialoge) ist eine neutrale Produktschicht und darf shadcn/ui als interne UI-Bibliothek nutzen. Sie darf nicht von dokumentierten Design-Systemen abhängen; umgekehrt darf Dokumentationsinhalt die Produkt-UI nicht stylen. Die Systemunabhängigkeitsregel betrifft dokumentierte Systeme, nicht Arves UI-Abhängigkeiten.
- Die mitgelieferte Referenz, Migrationsskripte und Tests dürfen konkrete Systeme benennen. Keine Systemausnahmen im gemeinsamen Laufzeitcode.
- Änderungen an Seitentypen, Templates oder Renderern mit mindestens zwei Systemen prüfen; ein drittes System darf keine Codeänderung erfordern.

## Übergabe

Für grössere Änderungen Ziel, Ist-Zustand, Entscheidungen, offene Aufgaben und Prüfungen in einer passenden Datei festhalten. Einstieg kurz halten und Detaildateien verlinken. Abgeschlossene Tests beweisen nur den geprüften Stand. Offene OpenSpec-Aufgaben erst nach Umsetzung und Prüfung abhaken.
