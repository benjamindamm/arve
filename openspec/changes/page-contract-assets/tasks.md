# Umsetzung: offener Plan

Dieses Vorhaben ergänzt den bestehenden Bibliothekspfad um datenbankgestützte Contract-Dateien pro Komponentenseite. Der Bibliothekspfad, seine Registry und der Paketimport bleiben unverändert. Systemexport v2 und die MCP-Einzeldatei-Projektion sind enthalten; die statische Referenzausgabe bleibt unverändert.

## 1. Entwurf und Abgrenzung

- [x] 1.1 Problem, Datenmodell, Upload-/Veröffentlichungsablauf, Anzeige-Vorrang und Export-Grenze als OpenSpec-Entwurf festhalten; bestehende Contract- und Seitenpfade lesen, ohne sie zu verändern.
- [x] 1.2 Entwurf mit den betroffenen Szenarien prüfen: Merge und Replace, unveränderliche Sätze, Seiten-Pin, Entwurfsisolation, Datei-Route, Pfad-/Grössen-/Typgrenzen, Systemexport und MCP-Projektion. Offene Punkte offen benennen.

## 2. Datenmodell und Migration

- [x] 2.1 Sammlung `contract-asset-sets` mit `page`, `component`, `label`, `revision`, `files` (json, hidden), `sources` (json, hidden), `status`, `fileCount`, `totalBytes`, `note`, `basedOn`, `uploadedBy` implementieren. `read` admin-only; `create`, `update`, `delete` nicht öffentlich. `files`/`sources` im Admin ausblenden.
- [x] 2.2 Verstecktes Seitenfeld `contractAssets` (relationship → `contract-asset-sets`) ergänzen; Feldpfade und bestehende Seitenfelder unverändert lassen.
- [x] 2.3 Additive Migration für `contract_asset_sets`, `pages.contract_assets_id`, `_pages_v.contract_assets_id`, Indizes und Fremdschlüssel erstellen; Preview und Apply nur auf der isolierten DB. Bestehende Seiten, IDs, URLs und Freigaben müssen unverändert bleiben.
- [x] 2.4 `npm run generate:types` und `npm run generate:importmap` nach Schema-/Admin-Änderungen ausführen; Typen und Importmap prüfen.
- [x] 2.5 Seed für ausgewählte Referenzdateien: ausdrücklich benannte Testseite und isolierte DB verlangen, Dateien aus einem installierten shadcn-Komponentenordner in einen DB-Satz übernehmen. Keine Änderung an shadcn-Seiten, Bibliotheksdateien oder Registry. Umgesetzt als `contracts:seed-reference-assets`; getestet mit shadcn Button (62 Dateien, 431 KB, `--link`).

## 3. Prüf- und Projektionskern

- [x] 3.1 Reine Funktionen für Pfadnormalisierung, Dateigrenzen, Typ-Allowlist, UTF-8-/Base64-Erkennung, SHA-256 und Revisionsbildung implementieren; keine Payload- oder Dateisystemabhängigkeit.
- [x] 3.2 Merge und Replace über einen bestehenden Satz implementieren; doppelte Pfade, fehlende Basissätze und unveränderte Sätze deterministisch behandeln.
- [x] 3.3 `component.json` optional auswerten: Domänen auflösen, relative Verweise gegen den Satz prüfen, `sources` und `status` ableiten. Fehlende geteilte Dateien dürfen den Upload nicht blockieren, sondern bleiben ungebunden.
- [x] 3.4 Contract-Projektion für den bestehenden Abschnitt bauen: `origin: 'page-assets'`, `library: 'page'`, Revision, Komponente, Status, Quellen, UTF-8-Dateien, Artefakte und Stil-/Bilddateien.
- [x] 3.5 Unit-Tests für Grenzen, Traversal, doppelte Pfade, Merge/Replace, Revisionsstabilität, strukturierte und unstrukturierte Sätze sowie die Projektion.

## 4. Endpunkte, Rechte und Seiten-Hook

- [x] 4.1 `GET /api/contract-assets/options?page=<id>`: admin-only; Seitendaten, aktuell verknüpfter Satz und Historie der Seite (Metadaten, keine Dateiinhalte) liefern.
- [x] 4.2 `POST /api/contract-assets/upload?page=<id>`: admin-only; Mehrfachdateien/Ordner, `mode=merge|replace`, Notiz und optionale Bezeichnung verarbeiten; Grenzen serverseitig durchsetzen; Satz anlegen und ID/Revision/Warnungen zurückgeben. Die Seite darf nicht automatisch geändert werden.
- [x] 4.3 Seiten-Hook: gesetzten Satz auf Existenz und nichtleeren Inhalt prüfen; beim Veröffentlichen muss der Satz vorhanden sein. Bestehende Contract-Validierung bei gesetzten Seitendateien nicht blockieren.
- [x] 4.4 Integrationstests auf isoliertem Postgres-Schema: Administrator darf hochladen, Autor/Herausgeber nicht; Merge/Replace; Satz unveränderlich; Seite bleibt ohne „Übernehmen“ unverändert; gesetzter Satz wird gespeichert und veröffentlicht.
- [x] 4.5 Sicherheitsfälle prüfen: Traversal, absoluter Pfad, Backslash, Nullbyte, doppelter Pfad, zu gross, zu viele Dateien, verbotener Typ, unbekannte Seite, keine Komponentenseite.

## 5. Admin-Oberfläche

- [x] 5.1 Client-Feld auf Komponentenseiten: aktueller Satz, Revision, Dateizahl/Grösse, Datum und Historie; für Nicht-Administratoren nur ein Hinweis, kein Upload.
- [x] 5.2 Upload mit Mehrfachdatei- und Ordnerauswahl inklusive Pfaderhalt; Dateiliste vor dem Senden; Zusammenführen standardmässig aktiv, „Nur diese Dateien“ als bewusste Alternative; Notizfeld.
- [x] 5.3 Ergebnisanzeige mit Revision und Warnungen; „Auf dieser Seite verwenden“ setzt `contractAssets` über das Formularfeld, speichert aber nicht automatisch. Ohne gespeicherte Seite klare Aufforderung zum Speichern.
- [x] 5.4 Styling und Bedienbarkeit an die bestehenden Admin-Felder anpassen; Lade-, Fehler- und Leerzustände; keine automatische Veröffentlichung.

## 6. Portal, Datei-Route und MCP live

- [x] 6.1 Live-Datenadapter: veröffentlichte Seiten mit `contractAssets` laden ihren Satz; Listenabfragen laden nur Metadaten, die Komponentenseite die vollständigen Dateien.
- [x] 6.2 `getComponentPage`: Seitensatz hat Vorrang vor `page.contract`; bestehende Contract-Projektion und URLs unverändert weiterverwenden; Hinweis bei zusätzlicher Bibliothekszuordnung.
- [x] 6.3 Komponentenseite: bestehenden „Technischer Contract“-Abschnitt für Seitendateien anpassen (Bezeichnung, Status, Domänen, Dateiliste, CSS/Schriften, Vorschau). Unstrukturierte Sätze als Dateiliste darstellen.
- [x] 6.4 Datei-Route: bei gesetztem Satz aus der DB lesen, Pfad gegen Artefakte prüfen, SHA-256 verifizieren, Content-Type/Disposition wie bisher; Entwürfe und nicht verknüpfte Sätze nicht ausliefern.
- [x] 6.5 MCP live: Textdateien aus der Contract-Projektion, Binärdateien über denselben DB-Loader; keine Dateisystempfade für Seitensätze.
- [x] 6.6 Browser-Abnahme: Upload auf einer Test-Komponentenseite, „Übernehmen“, Speichern, Veröffentlichen, Portalansicht, Download und Hashprüfung. Entwurfsisolation und Nicht-Administrator-Zugriff wurden im isolierten Integrationstest geprüft (nicht im Browser).
- [x] 6.7 Gleichzeitigkeit nachweisen: shadcn-Seiten bleiben dateibasiert, eine Firmenseite nutzt den DB-Satz; kein globaler Modus, kein Neustart und keine Registry-Änderung.

## 7. Export, Statik und MCP

- [x] 7.1 Systemexport v2: verknüpfte `contractAssets` strukturiert mitführen; Import legt die Sätze an und verknüpft sie. Roundtrip in eine leere DB geprüft; keine stille Auslassung.
- [x] 7.2 `exportMcpData`: `library: 'page'` unterstützen; jede Datei als Einzeldatei/Blob schreiben, Contract-Modell mit Revision, Quellen und Artefakten aufnehmen; für Seitensätze nicht `contractArtifactPath` verwenden. Fehlende Datei bricht den Export mit Seite und Pfad ab.
- [x] 7.3 Statischer Capture-/Export-Schritt mit DB-Zugriff: Seitensätze in den Snapshot bzw. das Exportpaket aufnehmen; der anschliessende Build ohne DB konsumiert nur diese strukturierten Daten. Umgesetzt als `static:capture` plus `ARVE_STATIC_SNAPSHOT`; mit `profil-pilot` geprüft: HTML-Seite, `contracts/page/<revision>/…` und MCP-Release.
- [x] 7.4 Live-MCP: veröffentlichte Sätze über den Datenadapter laden; Text aus der Projektion, Binär über den DB-Loader. Kein Git- oder JSONB-Direktzugriff.
- [x] 7.5 Keine Blob-only-Ablage: Referenz- und Exportdaten als Einzeldateien lesbar halten; ein Archiv nur zulassen, wenn der Build es vor der MCP-Ausgabe entpackt.
- [x] 7.6 Betriebs- und Contract-Dokumentation ergänzen: DB-Ablage, Upload/Merge, Veröffentlichungspin, Dateigrenzen, Admin-only, Datenbanksicherung, Live- vs. statisches MCP und die Einzeldatei-Projektion.
- [x] 7.7 Phase abschliessen: tatsächliche Prüfungen, Bestandserhalt, offene Folgeaufgaben (Aufbewahrung, Referenz-Seed-Komfort) und Grenzen berichten. Kein Commit ohne Auftrag.

## Umsetzungsstand (8. Dezember 2026)

**Umgesetzt:** DB-Sammlung `contract-asset-sets`, Seiten-Pin `contractAssets`, additive Migration, admin-only Upload mit Merge/Replace und Pfaderhalt, Seiten-Hook, Live-Anzeige im bestehenden Contract-Abschnitt, Datei-Route aus der DB, MCP-Live-Loader, Systemexport/-import v2, MCP-Einzeldatei-Projektion (`contracts/page/<revision>/...`), statischer Capture-Befehl `static:capture` mit `ARVE_STATIC_SNAPSHOT` und optionaler Referenz-Seed `contracts:seed-reference-assets`.

**Tatsächliche Prüfungen:** 91 Unit-Tests; Integration `contract-asset-sets` (Anlegen, Wiederverwenden, Merge, Replace, Seite nicht automatisch geändert, Admin-only, Traversal, Veröffentlichungspin); bestehende Connector-Integration; Systemexport/-import-Roundtrip mit 10 Dateien/970 B in ein leeres Schema; gezielter MCP-Export für `profil-pilot` mit 10 Einzelartefakten, `origin: page-assets` und ohne `contractAssetSet` im Modell; statischer Build aus `profil-pilot` mit HTML-Seite, `contracts/page/<revision>/...` und MCP-Release; Seed mit shadcn Button (62 Dateien/431 KB, `--link`); `npm run build`; `build:static` + `check:static` + `check:mcp:static`; Typecheck; Browser-Abnahme mit Upload, Merge, Übernehmen, Speichern, Veröffentlichen, Portalansicht, Text-/PNG-Download und 404 für unbekannten Pfad.

**Bestandserhalt:** shadcn bleibt dateibasiert; keine Änderung an `src/contracts/libraries`, `registry.json` oder bestehenden shadcn-Pins. Bestehende Seiten, IDs und URLs unverändert; 146 Seiten und 761 Versionen bei der Migration erhalten.

**Offen:** Aufbewahrungsrichtlinie für alte Sätze. Der Systemexport ist auf 25 MiB JSON begrenzt; für grössere Bestände bleibt die Datenbanksicherung massgeblich.
