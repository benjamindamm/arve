# Arve · Einstieg für Agenten

Bearbeite den konkreten Nutzerauftrag. Plane, implementiere und veröffentliche nicht gleichzeitig ohne entsprechenden Auftrag. Aktuelle Nutzeranweisungen gehen diesen Hinweisen vor.

## Zwei Betriebsarten

Für das dateibasierte Arve unter `storybook/` gelten [Storybook](storybook/README.md), [Studio](storybook/studio/README.md) und der [Quellvertrag](storybook/studio/format.md). Die Systemquellen liegen in Markdown und YAML. Produktanleitungen liegen unter [docs/arve-handbuch](docs/arve-handbuch/). Für diese Arbeiten sind weder Payload noch seine Start- und Seed-Skripte erforderlich. Private Arbeitsstände und Nachweise gehören ausserhalb des öffentlichen Builds.

Die folgenden Regeln zu CMS, Datenbank, Seeds und MCP betreffen die [bestehende Payload-Anwendung](docs/payload-einstieg.md). Die Trennung von Systemdaten und Produktcode, der Schutz von Entwürfen und der Ausschluss von Kundendaten aus Git gelten für beide Betriebsarten.

## Gezielt einsteigen

| Aufgabe | Zuerst lesen |
| --- | --- |
| Projekt verstehen oder starten | [README](README.md), danach nur die verlinkte Anleitung zur Aufgabe |
| Module, Plugins, Inhaltsblöcke und Erweiterbarkeit | [OpenSpec-Übersicht](openspec/README.md), dann den beauftragten Entwurf |
| Bootstrap-Referenz überarbeiten oder übernehmen | [Bootstrap-Referenz pflegen](docs/handbook/authoring/bootstrap-reference.md); aktive Quelle `scripts/content/bootstrap-editorial.ts`, nicht die historischen Erstfassungen |
| Handbuchinhalte erstellen oder überarbeiten | [Seitentypen und Autoren-Skills](docs/handbook/authoring/page-types-and-skills.md), [verständlich schreiben](docs/handbook/authoring/plain-language.md), dann den passenden `SKILL.md` |
| Seitenstruktur, Skills, globale Leitfäden | [Kanonischer Seitenaufbau](docs/contracts/canonical-page-structure.md) |
| Betrieb, Rechte, Veröffentlichungen | [Betrieb](docs/operations.md) |
| Export und Erstimport | [Systemexport](docs/deployment/system-export.md), [Erstimport](docs/deployment/initial-content-import.md) |
| UI Contracts anbinden | [Connector](docs/contracts/connector-usage.md) |
| Seitendarstellungen prüfen | [Seitendarstellungen](docs/contracts/page-presentations.md) |
| Suchmetadaten pflegen | [Suchmetadaten](docs/contracts/search-metadata.md) |
| Autoren-Skills paketieren | [Skill-Pakete](docs/contracts/skill-packages.md) |
| Design-Systeme löschen und wiederherstellen | [System-Lebenszyklus](docs/contracts/system-lifecycle.md) |
| Architektur mit einem zweiten System prüfen | [Proof Bootstrap](docs/proof/bootstrap-second-system.md) |
| MCP ändern | [Gezieltes Lesen](docs/mcp/progressive-reading.md), danach betroffene Provider und Tests |
| MCP-Bridge für Live-Clients | [Bridge](docs/mcp/bridge.md) |
| Beispiel-Container statisch ausliefern | [Statische Beispiel-Artefakte](docs/contracts/static-example-artifacts.md) |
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

## Harte Bedingung: Design-Systeme sind Daten

Arve muss jedes dokumentierte Design-System gleich behandeln. Ein Kunde startet den Container und pflegt Inhalte im CMS; dafür ändert er keinen Code.

- Laufzeitcode unter `src/` enthält keine design-system-spezifischen Verzweigungen, Pfade, Felddefinitionen, Renderer oder Inhalte. Verboten sind insbesondere `system === 'shadcn'`, feste `/systems/shadcn/...`-Pfade und slugbasierte Auswahlhilfen.
- Neue Design-Systeme funktionieren ohne Codeänderung: allgemeine Seitentypen, allgemeine Felder und generische Renderer.
- Inhalte, Kategorien, Darstellungsbindungen, Versionen, Modulkonfigurationen und Beispiele liegen in der Datenbank und in exportierbaren Seeds.
- Kanonische Felder dürfen leer bleiben, wenn ein System das Konzept nicht kennt. Ein allgemeines Freitextfeld deckt Besonderheiten ab; es gibt keine systemspezifischen Pflichtfelder.
- Auch die Seitenhierarchie ist für alle Systeme gleich: ein Systemstart, darunter dieselben Kapitelrollen, darunter die Seiten. Kapitel dürfen leer bleiben; systemspezifische Elternstrukturen sind unzulässig.
- Jede Seite folgt einem festen Seitentyp. Die Skill-Bindung ist datengetrieben und frei gestaltbar: geerbt, überschrieben oder bewusst gelöst. Ohne Seitentyp entsteht keine neue Referenzseite; keine freihändigen Systemtexte und keine neuen Annahmen pro System.
- Allgemeine Arve-Leitfäden ausserhalb der Design-Systeme sind globale Seiten (`pageScope: global`): eine eigene Arve-Handbuch-Wurzel, dieselben Seitentypen, Felder und Skill-Bindungen, aber kein Design-System, keine Systemversion und keine Systemmodule. Systemseiten bleiben systemgebunden; die Scope-Entscheidung ist ein Datenfeld, keine Systemkennung im Code.
- Arve-eigene Texte (Produktoberfläche, Admin-Hilfen, Fehlermeldungen, `/handbuch`, Autoren-Skills und globale Arve-Leitfäden) liegen im Code/Dateisystem, versioniert mit Arve, nicht in der Datenbank oder im Systemseed. Die Datenbank enthält nur kundeneditierbare Design-System-Inhalte und deren Seeds.
- Die Systemnavigation bindet globale Leitfäden nur als kuratierte, datengetriebene Verweise (`system.guidance`) in einem sekundären Bereich ein; keine Kopie, keine zweite URL. MCP, Suche und Statik kennzeichnen `scope: global`.
- Arves eigene Produktoberfläche (Admin, Portalrahmen, Suche, Dialoge) ist eine neutrale Produktschicht und darf shadcn/ui als interne UI-Bibliothek nutzen. Sie darf nicht von dokumentierten Design-Systemen abhängen; umgekehrt darf Dokumentationsinhalt die Produkt-UI nicht stylen. Die Systemunabhängigkeitsregel betrifft dokumentierte Systeme, nicht Arves UI-Abhängigkeiten.
- Ausnahmen nur in Migrations- und Seed-Skripten sowie Tests, nie im Laufzeitcode.
- Änderungen an Seitentypen, Templates oder Renderern mit mindestens zwei Systemen prüfen; ein drittes System darf keine Codeänderung erfordern.

## Übergabe

Für grössere Änderungen Ziel, Ist-Zustand, Entscheidungen, offene Aufgaben und Prüfungen in einer passenden Datei festhalten. Einstieg kurz halten und Detaildateien verlinken. Abgeschlossene Tests beweisen nur den geprüften Stand. Offene OpenSpec-Aufgaben erst nach Umsetzung und Prüfung abhaken.
