# Changelog

Änderungen an Arve. Arve und das [MCP-Paket](packages/arve-mcp/README.md) verwenden dieselbe Versionsnummer.

## [Unreleased]

## [0.3.0] - 2026-12-08

- Versionierte Container-Images aus Docker Hub für Linux AMD64 und ARM64, mit geprüftem Erststart, JSON-Import, MCP und Erhalt von Inhalten beim Neustart. Deployment verwendet ein fertiges Image statt eines lokalen Builds.
- Sicherheitsprüfung des fertigen Images mit Veröffentlichungssperre für behebbare hohe/kritische Lücken und schwere Secret-Funde; SBOMs und Scanberichte pro Architektur. Globale Build-Werkzeuge werden nicht im Runtime-Image benötigt.

- Autoren-Einstieg mit direktem Weg zum Seitenbaum, kontextbezogenem Rückweg aus dem Editor und aktualisierten Anleitungen. Themenwahl und nachgeladene Originaldateien bei Autoren-Skills; systembezogene Live-Beispiele, gesperrte Freigabeauswahl für Autoren und zentrale MCP-Release-Links.

- Seitenbaum pro Design-System im Admin mit Suche, Status, Unterseiten und Einordnung als Entwurf. Bestehende Veröffentlichungen bleiben erhalten; ungültige Elternbezüge und Zyklen werden auch im Editor verhindert.

- Seiteneditor mit getrennten Bereichen für Inhalt, Quellen und Einstellungen; deutsche Admin-Bedienung, gruppierte Bausteine mit Vorschaubildern, benannte Einträge und Farbauswahl. Bestehende Datenpfade bleiben erhalten.

- CMS-Komponentenproben für Varianten und Zustände mit eigenen Darstellungswerten, validierten Vergleichen und vollständigem MCP-Abruf; allgemeiner Komponenten-Autoren-Skill.

- Allgemeine CMS-Layoutprobe mit eigenen Bereichen, vier Anordnungsfamilien, breiten/schmalen Schemata, Geometrieprüfung und vollständigem MCP-Text; Layout-Autoren-Skill ergänzt.

- Wiederverwendbare Typografieproben für Rollen, Schnitte und Textzusammenhänge sowie Abstandsskalen und Feldgruppenskizzen; eigene Werte im CMS, im Portal und über MCP, mit aktualisierten Autoren-Skills.

- Wiederverwendbare CMS-Bausteine für eigene Farbproben und Kontrastvergleiche mit berechneten Ergebnissen, Ausgabe über Portal und MCP sowie aktualisiertem Farb-Autoren-Skill.

- JSON-Download pro Design-System in der Admin-Oberfläche, mit Rechteprüfung und Auswahl des gespeicherten oder veröffentlichten Standes.

- Schreibgeschützter JSON-Export eines frei gewählten Design-Systems aus der Datenbank, kompatibel mit dem Erstimport.

- Validierter JSON-Erstimport über `.env`, atomarer Importnachweis und Schutz bestehender Inhalte beim Neustart.

- Dockerfile und Compose-Deployment mit konfigurierbarer Datenbank, dauerhaftem Upload-Speicher und Healthcheck.
- Erstaufbau der Referenz funktioniert auch im Produktionsmodus; vorhandene Inhalte bleiben beim Neustart erhalten.
- Kürzere README mit Arve-Logo und getrennten Einstiegen für Autoren-Skills, Redaktion und Betrieb.
- Interaktionsgrundlagen mit visuellen Zustandsvergleichen, Fokusringen und optionaler Flying-Focus-Probe; zugehöriger Autoren-Skill.

## [0.2.0] - 2026-11-30

Erste gemeinsam versionierte Arve-Basis mit MCP-Paket. Die bisherige Entwicklungsnummer war `0.1.0`; das veröffentlichte MCP-Paket `mcp-v0.1.0` bleibt unverändert. Frühere Änderungen bleiben in der Git-Historie nachvollziehbar.

### Hinzugefügt

- Mehrere Design-Systeme mit eigenem Seitenbaum und editierbaren Inhalten in Payload CMS.
- shadcn-Referenz mit Grundlagen, Layouts, UX-Patterns und 69 Komponentenseiten; Import als Ausgangspunkt für eigene Systeme.
- Autoren-Skills für die Ausarbeitung von Handbuchinhalten und Zugriff über MCP.
- Redaktionelle Zustände, Rechte je Design-System, Seitenversionen und protokollierte Freigaben.
- Optionale UI-Contracts-Anbindung mit Registry, importierbaren Paketen und frei zugeordneten Komponentenseiten.
- Statischer Export für GitHub Pages und versionierte JSON-Daten für das separat installierbare MCP-Paket.
- Externe Quellen wie Figma und Storybook als Links im Seitenkopf.
- Zentraler dokumentierter Komponentenrelease je Design-System mit optionalen Bibliotheksständen, Anzeige im Seitenkopf und Zugriff über MCP sowie statische Exporte.
- Zentrale Arve-Versionsangabe im Menü und statischen Export; geprüfter Ablauf für Changelog und GitHub-Releases.

### Verbessert

- Kontrastbeispiele zeigen Verwendung, Farbpaar, Messwert und Ziel gemeinsam, auch in schmalen Ansichten.
- Der Farben-Autoren-Skill fordert sichtbare Ergebnisse und ausdrücklich offene Prüfungen statt allgemeiner Kontrasttexte.

### Behoben

- Der Komponentenrelease-Test erzeugt die benötigte MCP-Oberfläche selbst, damit er auch in einer frischen CI-Umgebung läuft.

### Hinweise zum Betrieb

- GitHub Pages zeigt den aktuellen Stand von `main`. Ein Arve-Release erstellt keine zusätzliche Website.
- Bestehende Datenbanken benötigen je nach Ausgangsstand die im README beschriebenen Erweiterungen, für den zentralen Komponentenrelease insbesondere `npm run db:component-release -- --apply`. Ein Code-Release enthält weder Datenbanksicherung noch vollständige Seitenhistorie.
