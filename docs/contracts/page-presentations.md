# Seitendarstellungen

Seiten haben einen fachlichen **Seitentyp** (`overview`, `foundation`, `layout`, `pattern`, `component`, `guide`) und optional eine **versionierte Darstellung**. Die Darstellung ist ein Beitrag der Modulregistry (`presentations`), kein Code aus der Datenbank.

## Bindung

- Feld `presentation { key, version }` an der Seite. Beide Werte zusammen oder keiner.
- `key` ist eine stabile Darstellungs-ID (z. B. `arve.foundations-overview`), `version` exakt (`1.0.0`). Es gibt keinen Latest-Fallback.
- Serverseitig geprüft: Darstellung existiert, Version exakt, Seitentyp wird unterstützt. Die Bindung ist im Freigabehash und im Systemexport enthalten.
- Ohne Bindung bleibt die bisherige Auswahl (System/Slug/Blockname) erhalten; fehlende oder deaktivierte Darstellungen fallen auf den generischen Inhaltsrenderer zurück. Inhalte werden nie verworfen.

## Darstellungskarten

Die Grundlagenübersicht (`arve.foundations-overview@1.0.0`) liest **explizite Karten** statt Nachbarblöcke:

- Block `presentationCard` mit Titel, Kurzbeschreibung, begrenzter Vorschau (`palette`, `typography`, `spacing`, `shape`, `icons`, `motion`, `interaction`, `layout`, `themes`) und stabiler Zielseiten-Kennung (`pageSlug`).
- Karten werden in Blockreihenfolge gerendert; die Zielseite wird gegen die veröffentlichten Seiten **desselben Systems** aufgelöst. Fehlt das Ziel, entfällt die Karte.
- Bei authentifizierten Speicherungen prüft der Server, dass jede Kartenkennung im selben System existiert. Der Erstimport prüft die Kennungen gegen den Snapshot.
- Die Karten sind unveränderlich versioniert wie andere Inhalte; Änderungen erzeugen neue Seitenversionen.

## Betrieb und Migration

- Additive Migration `npm run db:presentation-pilot` (Vorschau) und `npm run db:presentation-pilot -- --apply`: Bindungsspalten, Block- und Versionstabelle, Vorschau-Enum. Bestehende Seiten und Versionen bleiben unverändert.
- Der Referenz-Snapshot enthält die Bindung und acht Karten der Grundlagenübersicht. Neue Installationen seeden sie; bestehende Seiten ohne Bindung bleiben unverändert.
- Live, statische Ausgabe und MCP lesen dieselben veröffentlichten Inhalte. Die statische Ausgabe übernimmt die Bindung beim Capture; MCP liefert die Karten als Seiteninhalt.

## Grenzen

- Weitere Renderer (Farbkapitel, Katalog, Layout) sind als Deskriptoren registriert, aber noch nicht auf die Bindung umgestellt; sie bleiben bis zur Migration Legacy.
- Eine reine technische Bindung ersetzt keine Fachentscheidung: Darstellung, Inhalt und Freigabe bleiben getrennt.
- Native Apps und nicht im System vorhandene Zielseiten werden nicht abgedeckt.
