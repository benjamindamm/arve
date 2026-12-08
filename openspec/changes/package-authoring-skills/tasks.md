# Offene Umsetzung

Nur nach eigenem Implementierungsauftrag beginnen. Die Basis-OpenSpec muss die benötigten Registry-/Publikationsverträge bereitstellen; daraus folgt kein Auftrag, sämtliche Basisphasen zuerst oder gleichzeitig umzusetzen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen.

## 1. Abgestimmter Durchstich

- [x] 1.1 Vorhandene Skill-IDs, Leser und MCP-Verträge gezielt erfassen; Kompatibilitätsfälle sichern. **Umgesetzt:** `.agents/skills`-Leser, `list_authoring_skills`/`get_authoring_skill`, Snapshot-Hash und statischer Export erfasst; Built-ins unverändert.
- [x] 1.2 Deklaratives Paketformat, Namensräume, Hashes und Grössenlimits auf dem Basis-Paketvertrag definieren. **Umgesetzt:** Manifest mit Namespace/exakter Version, Markdown-Dateien mit SHA-256; 40 Skills, 20 Dateien, 256 KB/Datei, 2 MB/Paket.
- [x] 1.3 Zusätzliche Quelle mit Realpath-, Referenz- und Kollisionsprüfung implementieren; Built-ins erhalten. **Umgesetzt:** `skill-packages/` + `ARVE_SKILL_PACKAGES`, `loadSkillPackagesFromEnv`, Duplikat-/Namespace-/Realpath-Prüfung; Built-ins bleiben.
- [x] 1.4 Plugin-/Profil-Empfehlungen anbinden und Herkunft in Portal sowie kompakten MCP-Antworten zeigen. **Umgesetzt:** Quelle/Namespace/Version in `list_authoring_skills`, Anzeige im Portal, Skill-Empfehlung im Standardprofil mit Installationsprüfung.
- [x] 1.5 Traversal, Symlink, übergrosse Dateien, doppelte IDs und eingebettete unzulässige Anweisungen als Daten-/Sicherheitsfälle prüfen. **Umgesetzt:** `skill-packages.test.ts` deckt Hashfehler, Traversal, Namespace-Verstoss, HTML/Skript, Symlink-Escape, Übergrösse und zusätzliche Quellen ab.
- [x] 1.6 Statischen Export ohne Quellverzeichnis lesen und Übereinstimmung der gepinnten Texte nachweisen. **Geprüft:** `skill-packages` wird in den statischen Build kopiert, die Dateien werden als statische Seiten und MCP-Objekte exportiert; `check:static` (44 Skill-Dateien) und `check:mcp:static` grün.

## 2. Abschluss

- [x] 2.1 Datenkompatibilität, ausgeführte Prüfungen und verbleibende Grenzen dokumentieren; Agenteneinstieg aktualisieren. **Umgesetzt:** [docs/contracts/skill-packages.md](../../../docs/contracts/skill-packages.md), Einstieg in [AGENTS.md](../../../AGENTS.md) und `.agents/skills/README.md`.
- [x] 2.2 Releasefolgen gesondert beurteilen. Commit, Push und Veröffentlichung nur auf Nutzerauftrag. **Beurteilt:** Build-Artefakt und statischer Export enthalten die Texte; der Release 0.4.0 wird nach den übrigen Vorhaben neu ausgeliefert.
