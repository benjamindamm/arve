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

- `list_authoring_skills` liefert ID, Titel, Beschreibung, Quelle (`builtin` oder `package`) und bei Paketen Namespace/Version sowie Datei-Hashes. `get_authoring_skill` liest die exakte Datei schrittweise.
- Im Portal unter **Handbuch → Autoren-Skills** wird bei Paket-Skills `Paket <namespace>@<version>` angezeigt.
- Strukturprofile können Skill-IDs empfehlen; die Profilaufnahme prüft, dass jeder empfohlene Skill installiert ist. Das Standardprofil empfiehlt die Referenz-Checkliste.

## Statischer Export

Der statische Export übernimmt die aufgenommenen Dateien mit Version und Hash. Nach dem Export sind die Texte ohne das ursprüngliche `skill-packages`-Verzeichnis lesbar; der statische MCP-Server liest die exportierten Inhalte.

## Grenzen

- Keine Payload-Hooks, Shell-Skripte oder dynamisch geladenen Agentencode in Paketen.
- Keine private Zugriffsebene: nur ausdrücklich zur öffentlichen Dokumentation bestimmte Pakete einbinden.
- Ein Skill ist Arbeitsanleitung und Quellenmaterial; er ersetzt keine fachliche Prüfung, Rechteprüfung oder Freigabe.
