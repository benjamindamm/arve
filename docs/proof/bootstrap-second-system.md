# Proof: Bootstrap als zweites Design-System

Ziel: belegen, dass Arve mehrere echte Design-Systeme führen kann — mit getrennten Inhalten, Beispielen, Löschwegen und ohne UI Contracts.

## Aufbau

| Baustein | shadcn | Bootstrap |
| --- | --- | --- |
| Systemkennung | `shadcn` | `bootstrap` |
| Seiten | 132 | 50 |
| UI Contracts | Contract-Dateien, Revision `30c496…` | **keine** |
| Implementierungen | 1 | 0 |
| Beispiele | `dev.arve.shadcn-examples@1.0.0`, 69 Einträge | `dev.arve.bootstrap-examples@1.0.0`, 30 Einträge |
| Beispielorigin | Port 3022 | Port 3023, Bootstrap 5.3.9 offline gebündelt |

Bootstrap ist keine Kopie von shadcn: eigene Seitenstruktur, eigene Texte, eigene Suchsynonyme, eigenes Beispielmarkup. Beide Systeme entstehen aus demselben Seed-Format 2.

## Nachweise

### 1. Mehrsystem-Seed

`scripts/bootstrap-handbook-export.ts` erzeugt einen Snapshot mit beiden Systemen:

```json
{"format":2,"systems":[{"slug":"shadcn","pages":132,"contractRevision":"30c496…"},{"slug":"bootstrap","pages":34,"contractRevision":null}]}
```

`scripts/setup-reference.ts` legt fehlende Systeme an und lässt vorhandene unverändert. Der Erststart gegen eine leere Datenbank ist mit Basis-Schema und Seed in **unter 30 Sekunden** abgeschlossen (`npm run check:reference:start`).

### 2. Keine UI Contracts

Bootstrap-Seiten tragen weder `contract` noch `contractAssets`; es gibt keine Contract-Bindings für das System. Trotzdem liefert `get_component_page` Inhalte, und die Beispielblöcke werden aufgelöst. Damit ist die Optionalität der Contract-Dateien belegt.

### 3. Getrennte Inhalte und Suche

`searchDocumentationDetailed('bootstrap', 'Schaltfläche', 5)` liefert als ersten Treffer `button`. Die Suche liest nur Seiten des gewählten Systems; gleiche Begriffe in shadcn bleiben getrennt.

### 4. Beispiele

`check:extension-retention:db` meldet keine fehlenden Paketbindungen. Die 30 Bootstrap-Beispiele sprechen das Protokoll (`ready`/`init`/`height`), laden ausschliesslich lokale Assets und setzen eine restriktive CSP mit `frame-ancestors`.

### 5. Löschen und Wiederherstellen

`npm run check:deletion:db` belegt in einer isolierten Datenbank:

- Bestätigung per Systemkennung ist Pflicht.
- Seiten inklusive Versionen, Implementierungen, Bindings, Modulkonfiguration, Medien und Mitgliedschaften werden in einer Transaktion entfernt.
- Eine Löschmarke verhindert das Wiederanlegen beim nächsten Seed.
- Erst das ausdrückliche Entfernen der Marke und ein erneuter Seed stellen das System wieder her.

Jedes System ist gleichberechtigt; es gibt keinen Referenzschutz und kein „letztes System“-Verbot.

### 6. Auswahl beim Erststart

`ARVE_REFERENCE_SYSTEMS` steuert, welche Referenzsysteme eine leere Datenbank erhält: `none`, `shadcn`, `bootstrap`, `both` oder eine kommagetrennte Liste. `none` legt das vollständige Schema ohne Inhalte an; der Kunde beginnt mit einem eigenen System. Die Auswahl wirkt nur beim Erststart und belebt gelöschte Systeme nicht wieder.

### 7. Statik und MCP

Der statische Export liest den Snapshot ohne Datenbank. `check:static` prüft beide Systeme, ihre Seiten, internen Links und Assets; `check:mcp:static` vergleicht die statische MCP-Ausgabe mit der veröffentlichten Auflösung.

Ausgeführte Ergebnisse:

- `check:static`: **PASS** — 333 HTML-Dateien, 182 Handbuchseiten, 99 Komponenten, 2 Systeme, 79'192 interne Links, 3'161 Assets.
- `check:mcp:static`: **PASS** — 1'236 Vergleiche, 2 Systeme, installiertes Paket `@benjamindamm/arve-mcp`, keine Datenbank zur Laufzeit.

## Grenzen

- Die Bootstrap-Texte sind eine redaktionelle Referenz, keine WCAG-Abnahme. Alle Dokumentationskomponenten von Bootstrap 5.3 sind abgedeckt; Formular-Untervarianten sind zusammengefasst, nicht jede Utility einzeln.
- Die Beispielorigin ist lokal; im Zielbetrieb braucht sie HTTPS mit passendem `frame-ancestors`.
- Suchmetadaten sind bewusst schlank (Synonyme); es gibt keine Bootstrap-spezifischen Pattern-Relationen.
- Ein Löschen ist endgültig; eigene Inhalte kommen nur über ein Backup zurück.
