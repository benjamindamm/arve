## Why

Das Paketmodell verlangt Manifest und Protokoll-Adapter im Quellsystem. In Konzernen ist diese tiefe Integration oft nicht vermittelbar, auch wenn Storybook das Framing bereits erlaubt. Arve braucht deshalb einen nahtlosen Default: eine bestehende HTTPS-Seite als iframe einbetten, ohne Einbau im Quellsystem.

Die Sicherheit kommt nicht aus einem freien URL-Feld, sondern aus einer admin-gepflegten Origin-Allowlist, serverseitiger Prüfung bei Speichern und Rendern, der bestehenden Sperrliste und derselben Sandbox wie beim Paketblock.

## What Changes

- Neuer Inhaltstyp `externalEmbed`: URL, Titel, Textalternative, optionale Höhe und optionale Handbuch-Kennung.
- Neue admin-only Sammlung `extension-origins`: exakte HTTPS-Origins (localhost nur für Entwicklung), Label, aktiv/inaktiv, Notiz. Keine Wildcards, Pfade oder Zugangsdaten.
- Die bestehende Sammlung `extension-origin-blocks` bleibt als sofortiger Not-Aus. Effektiv gilt: Origin erlaubt **und** nicht gesperrt.
- Serverseitige Prüfung neuer/geänderter URL-Blöcke; der Renderer prüft erneut. Ungültige oder gesperrte Origins rendern die Textalternative; neue ungültige URLs werden abgelehnt.
- Isolierter iframe wie beim Paketblock (`allow-scripts allow-same-origin`, keine Popups, Top-Level-Navigation, Downloads oder Formulare), feste Höhe als Default, optionale Auto-Höhe über `arve-extension`.
- Admin-Vorschau mit serverseitigem Header-Check (`X-Frame-Options`, `frame-ancestors`). Der Check ist beratend; die Browser-Grenze bleibt bestehen: Eine Quelle, die Framing verbietet, kann Arve nicht einbetten.
- Der CSP-/Header-Generator `extension:csp` nimmt zusätzlich erlaubte Origins auf.
- Der bestehende Paketblock `extensionExample` bleibt als **erweiterte** Option für versionierte, props-validierte Beispiele mit Manifest/Adapter. Der URL-Block ist der Default.
- Keine Änderung an bestehenden Seiten, IDs oder veröffentlichten Inhalten. Additive Migrationen.

## Capabilities

### New Capabilities

- `external-url-embeds`: URL-basierte externe Beispiele mit admin-gepflegter Origin-Allowlist, serverseitiger Prüfung, isoliertem Host und ehrlichem Framing-Check.

### Modified Capabilities

- `extension-previews` (Basis): Der Paketblock bleibt bestehen und wird als erweiterte Option gekennzeichnet; der URL-Block ergänzt ihn, ohne die Paketregeln zu ändern.

## Impact

- Datenbank: additive Tabellen `extension_origins`, `pages_blocks_external_embed`, `_pages_v_blocks_external_embed` und die Seitenverknüpfung in `payload_locked_documents_rels`.
- Payload: neue admin-only Sammlung, neuer Inhaltstyp, Validierungs-Hook, Admin-Vorschau und zwei Endpunkte (Auflösung/Header-Check).
- Portal: iframe-Host mit fester Höhe und optionalem Protokoll; Alternative und Link-out bei Sperre/Fehler.
- Export/MCP: URL, Titel und Alternative werden als Inhalt exportiert; MCP beschreibt den Block, rendert ihn aber nicht. Render-URLs bleiben im Seiteninhalt, werden aber serverseitig gegen die Allowlist geprüft.
- Paketblock: unverändert; er bleibt die optionale tiefe Integrationsstufe.

Betroffene Entscheidungen und Prüfungen: [design.md](design.md), [tasks.md](tasks.md). Status: Dokumentationsentwurf, danach Umsetzung auf ausdrücklichen Auftrag („bau beides“).
