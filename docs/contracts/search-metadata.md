# Suchmetadaten

Suchbegriffe und Quellenbeziehungen sind **veröffentlichter Seiteninhalt**, nicht fest im Suchcode. Sie sind pro Design-System skopiert und werden mit der Seite freigegeben.

## Feld

`searchMetadata` ist ein begrenztes JSON-Feld am Seitenobjekt:

```json
{
  "synonyms": ["Kosten", "Folgen"],
  "guidance": [{"section": "ms-rules", "synonyms": ["Kosten"], "why": "…", "scope": "rule"}],
  "patterns": [{"patternId": "UX-021", "synonyms": ["Summe"], "relations": [{"target": "main-sidebar", "section": "ms-rules", "why": "…", "scope": "rule"}]}],
  "relations": [{"target": "content-design", "section": "writing-rules", "why": "…", "scope": "example"}]
}
```

Grenzen: 20 Synonyme (je 80 Zeichen), 20 Guidance-Einträge, 40 Patterns, 20 Relationen, Begründungen bis 500 Zeichen. Keine Prompts, Codefelder oder frei erfundenen Regeln; `scope` ist `task`, `example` oder `rule`.

## Prüfung und Veröffentlichung

- Der Server normalisiert die Struktur bei jedem Speichern und lehnt unbekannte Felder, ungültige Kennungen und Überschreitungen ab.
- Bei authentifizierten Speicherungen müssen Zielseiten im **selben System veröffentlicht** sein, Abschnitte als Blocknamen existieren und Guidance-Abschnitte auf der eigenen Seite liegen. Vertrauensvolle Seeds prüfen nur die Form.
- Als Ziel gilt der gespeicherte Slug oder die Abschnittskennung ohne Systempräfix. Zu `demo-layout` im System `demo` passt auch `layout`. Bei Namensgleichheit hat der vollständige gespeicherte Slug Vorrang. Speichern und Lesen verwenden dieselbe Zuordnung.
- Metadaten sind Teil des Freigabehashes und des Systemexports. Entwürfe werden nicht indiziert; die Suche liest nur veröffentlichte Seiten.
- Umbenannte oder entfernte Ziele werden nicht stillschweigend umgebogen: die Speicherung schlägt fehl, bis die Referenz korrigiert ist.

## Suche, MCP und statische Ausgabe

- Synonyme ergänzen die Treffer der jeweiligen Seite; Guidance-Einträge erzeugen abschnittsbezogene Quellen mit Begründung und Geltungsbereich; Pattern-Synonyme und -Relationen liefern die bisherigen Kandidatenhinweise.
- Live-Suche, statischer Export und MCP nutzen dieselbe Projektion (`documentationTree`). Der Snapshot trägt `searchMetadata`; die statische Suche ist ohne CMS identisch.
- Die historischen Referenzzuordnungen (UX-021/UX-024, fünf Guidance-Abschnitte) wurden als Seed in die shadcn-Seiten übernommen. Der generische Suchcode enthält keine festen Slugs oder Pattern-IDs mehr; der Seed liegt in `scripts/content/legacy-discovery.ts`.

## Grenzen

- Suchmetadaten erzeugen keine fachliche Freigabe; die Einstufung als Regel bleibt Sache der Inhaltsprüfung.
- Systemübergreifende Verweise sind nicht vorgesehen; gleiche Kurz-IDs in zwei Systemen bleiben getrennt, weil jede Suche nur die Seiten ihres Systems liest.
- Ein umfangreicher Volltextindex oder eine neue Suchmaschine ist nicht Teil des Modells.
