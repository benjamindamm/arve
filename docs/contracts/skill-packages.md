# Autoren-Skills als Pakete

Autoren-Skills liegen standardmässig unter `.agents/skills`. Zusätzlich können administrativ kontrollierte **Skill-Pakete** eingebunden werden; sie liefern ausschliesslich Markdown, keinen ausführbaren Code.

## Paketformat

Ablage: `<namespace>/<version>/manifest.json` unter `skill-packages/` oder einem Pfad aus `ARVE_SKILL_PACKAGES` (doppelpunktgetrennt).

```json
{
  "formatVersion": 1,
  "namespace": "dev.arve.reference-skills",
  "version": "1.0.0",
  "skills": [
    {
      "id": "dev.arve.reference-skills.handbook-checklist",
      "title": "Handbuch-Checkliste",
      "description": "Prüfschritte für eine Handbuchseite.",
      "files": [{"path": "skills/checklist/SKILL.md", "sha256": "…"}]
    }
  ]
}
```

Regeln:

- Namespace als Reverse-Domain, exakte Version; jede Skill-ID beginnt mit dem Namespace. Ein Paket kann damit keine Arve-ID still überschreiben.
- Nur Markdown-Dateien, relative POSIX-Pfade, SHA-256 pro Datei. Höchstens 40 Skills, 20 Dateien pro Skill, 256 KB pro Datei, 2 MB pro Paket.
- Pfade werden per Realpath auf das Paket begrenzt; Traversal, herausführende Symlinks, unbekannte Felder und doppelte IDs werden abgelehnt.
- Markdown wird als Anleitung gelesen, nicht als HTML ausgeführt; eingebettete Skript-/Frame-Konstrukte werden abgelehnt.
- Built-in-Skills bleiben unverändert. Ein fehlendes Paket biegt keine gespeicherte Referenz auf einen anderen Skill um.

## Lesen und Herkunft

Die [Paketprüfung](../../src/docs/skill-packages.ts) verarbeitet versionierte Pakete unter `skill-packages/` und optional in `ARVE_SKILL_PACKAGES` angegebene Verzeichnisse. Prüfe Herkunft, Versionsnummer und Prüfsummen vor einer Verwendung. Der [statische MCP-Stand](../deployment/github-pages.md) führt die früher veröffentlichten Dateien mit ihren damaligen Prüfsummen. Neue lokale Pakete werden dadurch nicht veröffentlicht.

## Grenzen

- Keine Payload-Hooks, Shell-Skripte oder dynamisch geladenen Agentencode in Paketen.
- Keine private Zugriffsebene: nur ausdrücklich zur öffentlichen Dokumentation bestimmte Pakete einbinden.
- Ein Skill ist Arbeitsanleitung und Quellenmaterial; er ersetzt keine fachliche Prüfung, Rechteprüfung oder Freigabe.
