# Changelog

Änderungen an Arve. Arve und das [MCP-Paket](packages/arve-mcp/README.md) verwenden dieselbe Versionsnummer.

## [Unreleased]

### Hinzugefügt
- Container-Images nach dem Release: eigener Workflow baut AMD64/ARM64 nativ, prüft den Erststart und veröffentlicht nach GHCR und Docker Hub. Der Quellen-Release bleibt unabhängig und wiederholbar.
- Referenzauswahl beim Erststart: `ARVE_REFERENCE_SYSTEMS=none|shadcn|bootstrap|both` (auch als Liste). Neue Installationen starten mit beiden Systemen zur Orientierung; `none` erzeugt eine leere, aber vollständig eingerichtete Datenbank.
- Der Container-Workflow veröffentlicht zusätzlich die Beispiel-Origins `arve-shadcn-examples` und `arve-bootstrap-examples` für AMD64 und ARM64.
- Design-Systeme lassen sich als Ganzes löschen: Seiten inklusive Versionen, Implementierungen, Contract-Bindings, Modulkonfiguration, Medien und Benutzerrechte in einer Transaktion; Bestätigung per Systemkennung und Audit-Marke.
- Gelöschte Referenzsysteme werden beim Neustart nicht wieder angelegt. `npm run reference:restore -- --system <slug>` stellt sie ausdrücklich wieder her.
- Referenz-Seed für mehrere Systeme; shadcn und weitere Systeme teilen sich Format, Rechte und Löschweg.
- Bootstrap 5.3.9 als zweites Referenzsystem **ohne UI Contracts**: 34 Seiten, 14 offline gebündelte Beispiele, eigene Suche und MCP-Ausgabe. Belegt die Optionalität der Contract-Dateien.

### Hinweise zum Betrieb
- Bestehende Datenbanken additiv migrieren: `db:seed-tombstones` (mit `--apply`).

## [0.4.0] - 2026-12-08

### Hinzugefügt
- Modulare Design-System-Basis: versionierte Systemkonfiguration pro Design-System, Registry für native Module, Rechte- und Freigabeprüfung, Exportformat v2 und portable Block-IDs. Bestehende Inhalte, Slugs und Freigaben bleiben erhalten.
- Native Proben-Module für Farbe, Typografie, Abstände, Layout und Komponenten; UI-Contracts sind pro System optional zuschaltbar.
- Strukturprofile: deklaratives Standardprofil, Vorschau und idempotente Anlage leerer Entwürfe; Admin-Panel „Strukturprofil“.
- Externe Beispiele: versioniertes Paketmodell mit Manifest, begrenztem Props-Schema, Protokoll und isoliertem Host; URL-Embeds mit admin-gepflegter Origin-Allowlist; `extension:csp`-Generator für Beispiel-Origins.
- Referenzpaket `dev.arve.shadcn-examples@1.0.0` mit 69 bedienbaren shadcn-Beispielen, eigenem Container und gemeinsamem Referenz-Stack (`compose.reference.yaml`).
- Contract-Dateien pro Komponente in der Datenbank, mit festen Admin-Feldern für technisches Interface, Tokens/CSS, Verhalten und Accessibility; Export und MCP liefern Einzeldateien.
- Versionierte Seitendarstellungen (Pilot Grundlagenübersicht) mit expliziten Darstellungskarten und Legacy-Fallback.
- Suchmetadaten pro Seite: begrenzte Synonyme, Aufgaben- und Quellenbeziehungen als veröffentlichter Inhalt; Live-Suche, MCP und statische Ausgabe nutzen dieselbe Projektion. Die historischen Sonderzuordnungen liegen als Seed in den shadcn-Seiten.
- Autoren-Skills als versionierte Pakete: Manifest mit Namespace, exakter Version und Datei-Hashes, ausschliesslich Markdown, Realpath- und Grössenprüfung; Herkunft in Portal und MCP, Installationsprüfung für Profil-Empfehlungen.

### Verbessert
- Referenzbeispiele auf die Standard-shadcn-Bibliothek umgestellt; Angular/Spartan aus Demos, Abhängigkeiten und Referenzinhalt entfernt.
- Admin: Beispiel-Picker mit Vorschau, Profil-Panel, Contract-Upload mit Feldprüfung und Seitenbaum.
- MCP und statische Ausgabe nutzen dieselbe veröffentlichte Auflösung für Module, Beispiele und Contract-Dateien; `static:capture` löst Beispiele beim Export auf.
- Erststart: Das Basis-Schema wird einmal eingespielt; die Referenz ist in Sekunden statt Minuten verfügbar.

### Behoben
- Beispiel-Overlays (Popover, Dialoge, Menüs, Toasts) reservieren im iframe ausreichend Platz; der Fehlerzustand bietet „Erneut versuchen“.
- Statische Seiten-Contract-Assets verlinken korrekt auf `/contracts/page/<revision>/…`.

### Hinweise zum Betrieb
- Bestehende Datenbanken additiv migrieren: `db:module-configurations`, `db:page-block-ids`, `db:profile-chapter-key`, `db:extension-origin-blocks`, `db:extension-example`, `db:contract-asset-sets`, `db:external-embeds`, `db:presentation-pilot` und `db:search-metadata` (jeweils mit `--apply`).
- Release veröffentlicht keine vorgebauten Container-Images mehr. Betreiber bauen aus dem gewünschten Tag mit `docker compose ... up -d --build --wait`; der Release enthält Compose-Datei, Umgebungsbeispiel und MCP-Paket.
- Der Referenz-Stack ist lokal: `docker compose -f compose.reference.yaml up --build`. Produktions-Origins benötigen HTTPS; die Referenz-Manifeste nutzen die Entwicklungsausnahme für localhost.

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
