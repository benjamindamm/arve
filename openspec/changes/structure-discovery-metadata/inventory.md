# Inventar: feste Suchzuordnungen

Stand: 8. Dezember 2026. Aufgabe 1.1. Quellbefund, kein Laufzeitnachweis.

## Feste Zuordnungen im gemeinsamen Suchzugang

`src/docs/published-documentation.ts`:

- `patternDiscoveryAliases`: `UX-021` → Gesamtbetrag, Gesamtsumme, Betrag, Zusammenfassung, Summen prüfen, Folgen, Konsequenzen; `UX-024` → Kostenvergleich, Preisvergleich. Die IDs sind globale Pattern-Kurznummern, keine systembezogenen Identitäten.
- `guidanceDiscovery`: fünf feste Einträge mit `slug` + `blockName` (`main-sidebar/ms-rules`, `formulare-validierung/goals`, `content-design/writing-rules`, `content-design/writing-messages`, `laden-leer-fehler/states-rules`), Synonymen und englischem `why`. Sie erzeugen zusätzliche Suchdokumente mit `guidance.sourceBlock`, Scope und `matchedSection`.
- Sonderfall `UX-021`: verknüpft hart mit `ms-rules`, `goals`, `writing-rules` (`relatedGuidance`).
- `legacyLayoutSections` (aus `handbook-paths.ts`) erzeugt Alias-Texte für alte Layout-Slugs.
- Suchtext: Katalogtext/Keywords, Design-Ressourcen, Seiteninhalt, Templatefelder, Blockabschnitte; Abschnitts-IDs sind `blockName` (redaktionell veränderbar).
- Pattern-Suche: Pattern-ID, Titel, Aufgabe, Schritte, Beobachtungen; Pattern-Status ist `candidate`.

`src/docs/system-home-template.ts`:

- `homeTargetPaths` und `fallbackLinks`: feste Aufgabenfamilien und Fallback-Ziele für die Startseite; Überschreibungen kommen aus dem CMS, die Familienstruktur aus dem Code.

## Fehlende redaktionelle Metadata

- Keine Felder für Synonyme, Nutzeraufgaben, Geltungsbereich oder explizite Quellenbeziehungen am Inhalt.
- Beziehungen hängen an Slugs und `blockName`; Umbenennungen brechen sie still.
- Kein Systembezug: gleiche Pattern-IDs lösen in jedem System dieselben Vorschläge aus.
- Keine Prüfung auf veröffentlichte/entfernte Ziele, keine Warnung bei verwaisten Beziehungen.
- Metadaten sind nicht Teil des Freigabehashes, des Exports oder der MCP-Projektion.
- Entwürfe und Entwurfsziele werden nicht gesondert ausgeschlossen (die Suche liest nur veröffentlichte Seiten, aber Beziehungen selbst sind nicht modelliert).

## Vorschlag für das Metadatenschema (Aufgabe 1.2)

Am Seitenobjekt, begrenzt und systembezogen:

- `searchMetadata.synonyms`: 0–20 kurze Strings (max. 80 Zeichen).
- `searchMetadata.tasks`: 0–10 Einträge `{title, scope: 'task'|'example'|'rule', why?}`; keine freien Prompts oder Codefelder.
- `searchMetadata.relations`: 0–20 Einträge `{target: pageSlug, section?: blockName, why, scope}`; Ziel muss im selben System veröffentlicht sein; `blockName`/portable `blockId` als stabile Abschnittskennung, kein neues ID-Schema.
- Aufnahme in den Freigabehash, Export v2 und die MCP-Projektion; Entwürfe/Entwurfsziele werden nicht indexiert; verwaiste Ziele werden Autoren gemeldet.
- Bestehende feste Zuordnungen werden als **Legacy-Datensatz** für die shadcn-Referenz übernommen, nicht global ausgerollt.

## Folgerungen

- Die generische Suche bleibt ohne Metadaten funktionsfähig (Textsuche).
- Die Sonderfälle `UX-021`, `patternDiscoveryAliases` und `guidanceDiscovery` können erst nach bestätigter Übernahme und Bestandsvergleich aus dem Suchcode entfernt werden.
- Zwei Systeme mit gleichen Slugs/Kurz-IDs dürfen keine Beziehungen vermischen; die Auflösung erfolgt ausschliesslich über die Seiten des jeweiligen Systems.
