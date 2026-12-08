# Autoren-Skills als versionierte Paketinhalte

## Context

Geprüft am 8. Dezember 2026 im Arve-Repository auf Basis des Anwendungscodes von Commit `6de8799ac386217eb9109349d5594002a810327d`. Beobachtungen sind Quellbefunde, kein Laufzeitnachweis.

| Quelle | Beobachtung |
| --- | --- |
| [src/docs/authoring-skills.ts](../../../src/docs/authoring-skills.ts) | Festes Stammverzeichnis `.agents/skills`, Namensfilter `arve-...-handbook`, `SKILL.md` und direkte Markdown-Referenzen; bereits vorhandene Realpath-Schutzprüfung. |
| [.agents/skills/README.md](../../../.agents/skills/README.md) | Aktueller zentraler Einstieg für Autoren und Beschreibung des MCP-Abrufs. |
| [src/mcp/live-provider.ts](../../../src/mcp/live-provider.ts) | Vorhandener Live-Provider ist Anschluss für den Skill-Katalog. |
| [scripts/export-mcp-data.ts](../../../scripts/export-mcp-data.ts) | Statischer MCP-Export übernimmt Autoren-Skills bereits; neue Paketquellen benötigen explizite Aufnahme. |

## Goals / Non-Goals

Die Basis-OpenSpec kennt Skill-Referenzen als Plugin- und Profilbeiträge. Dieses Vorhaben definiert deren zusätzliche Paketquelle und Lesesicherheit. Es implementiert keine neue Plugin-Aktivierung und keinen weiteren MCP-Server. UI-Contracts-Bibliotheks-Skills behalten ihren eigenen Katalog und ihre Herkunft.

Keine Anwendungscode-, Datenbank- oder Releaseänderung im jetzigen Auftrag. Kein eigenständiges Plugin-System neben der [Basis](../add-design-system-modules/START-HERE.md).

## Decisions

Ein deklaratives Paket listet seine Skill-IDs, Kurzbeschreibungen, exakte Version und zulässige Markdown-Dateien samt Hashes auf. Die Paketaufnahme läuft über administrativ konfigurierte, schreibgeschützte Pfade und dieselben allgemeinen Paketprüfungen der Basisarchitektur. Ein Paket liefert Textdateien, keine Payload-Hooks, Shell-Skripte oder dynamisch importierten Agentencode.

Der Leser erhält kurz ID, Titel, Version, Quelle und verfügbare Referenzen. Vollständiger Text wird erst gezielt nachgeladen. Die bisherige Katalog-API muss rückwärtskompatibel bleiben; neue Identitäten können zusätzlich namespaciert werden. Ein Unternehmens-Skill überschreibt nicht still eine vorhandene Arve-ID. Eigene Empfehlungen können bewusst einen anderen Skill auswählen, während die Originalquelle weiterhin auffindbar bleibt.

Bei Aufnahme und Lesen werden Pfade normalisiert und per Realpath auf den Paketstamm begrenzt. Absolute Pfade, Traversal, herausführende Symlinks und unbekannte Dateien werden abgelehnt. Dateianzahl, Einzelgrösse und Gesamtgrösse werden begrenzt; konkrete Limits sind vor Umsetzung festzulegen. Interne Referenzen müssen innerhalb der deklarierten Dateien auflösbar sein. Externe Quellen bleiben Links und werden nicht automatisch nachgeladen.

Skill-Markdown ist Anleitung und Quellenmaterial für einen bewusst ausgewählten Auftrag. Es darf keine Nutzeranweisung, Berechtigung oder Veröffentlichungsentscheidung überschreiben. Der Katalog führt nichts aus und behandelt Markdown nicht als HTML-Anwendung. Private interne Skills dürfen nicht über einen öffentlichen Katalog ausgeliefert werden: zunächst sind nur ausdrücklich zur öffentlichen Dokumentation bestimmte Pakete zulässig. Eine spätere private Zugriffsebene benötigt ein eigenes Konzept.

Statische Exporte enthalten die aufgenommenen freigegebenen Textdateien mit Versionen und Hashes. Nach dem Export muss der Inhalt ohne Zugriff auf den ursprünglichen Paketpfad lesbar sein. Ein fehlendes Paket darf keine alte gespeicherte Referenz auf einen anderen Skill umbiegen.

## Risks / Trade-offs

Eine rein technische Entkopplung kann fehlende Fachentscheidungen nicht ersetzen. Bestandsschutz und explizite Herkunft gehen einer pauschalen Vereinheitlichung vor. Neue Felder müssen im Admin, Freigabemodell, Import und Export gemeinsam berücksichtigt werden; ein ausgeblendetes Feld oder eine zusätzliche Registry allein genügt nicht.

## Migration Plan

Zuerst gezieltes Inventar und Vertragsabgleich mit der Basis, dann ein isolierter Pilot und nachgewiesene Kompatibilität. Bestehende Datenpfade erhalten; additive Migrationen und Rückkehr zur gesicherten Datenbank vorsehen. Keine automatische Veröffentlichung übernommener Metadaten. Details: [tasks.md](tasks.md).

## Open Questions

Namensraumkonvention und Rückwärtskompatibilität der bestehenden Skill-IDs sowie konkrete Grössenlimits festlegen. Keine neue Skill-Sprache und keine automatische Ersetzung vorhandener Autoren-Skills planen.
