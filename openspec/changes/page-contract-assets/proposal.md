## Why

Unternehmen starten den Arve-Container und arbeiten im CMS. Der heutige UI-Contracts-Weg verlangt jedoch ein vollständiges Exportpaket, einen Dateisystemordner, einen CLI-Import und einen Registry-Eintrag. Für eine einzelne Komponente ist das zu viel Betriebsaufwand und passt nicht zum Anspruch, Arve ohne Dateisystemarbeit zu betreiben.

Contract-Dateien sollen deshalb pro Komponente an der Komponentenseite hochgeladen, in der Datenbank gespeichert und im bestehenden Contract-Abschnitt angezeigt werden. Die Bibliotheksrevision bleibt als bestehender Referenzpfad erhalten, ist für eigene Komponenten aber nicht mehr Voraussetzung.

## What Changes

- Neue unveränderliche Sammlung `contract-asset-sets`: ein Dateisatz pro Upload mit Pfad, SHA-256, Inhalt (UTF-8 oder Base64), Grösse, Quellenabbildung und Revision. Die Dateien liegen in der Datenbank, nicht im Dateisystem.
- Komponentenseiten erhalten ein verstecktes Beziehungsfeld `contractAssets`, das auf einen Dateisatz zeigt. Die veröffentlichte Seitenfassung pinnt damit genau diesen Satz.
- Admin-Upload auf der Komponentenseite: mehrere Einzeldateien oder ein Ordner, standardmässig zusammengeführt mit dem aktuell verknüpften Satz, nur für Administratoren. Der Upload erzeugt einen neuen Satz und stellt die Seite nicht automatisch um; „Auf dieser Seite verwenden“ setzt die Verknüpfung, Speichern und Veröffentlichen bleiben der bewusste Redaktionsschritt.
- Der bestehende Abschnitt „Technischer Contract“ verwendet die Seiten-Dateien. Enthält der Satz eine `component.json`, werden Schnittstelle, CSS, Verhalten, Accessibility, UX und Stories wie bisher projiziert; ohne diese Struktur erscheint eine Dateiliste mit Downloads.
- Die Datei-Route liefert die Bytes aus der Datenbank und prüft dabei den gespeicherten SHA-256. Entwürfe und nicht verknüpfte Sätze bleiben admin-only.
- Das Referenzsystem shadcn bleibt dateibasiert. Es gibt keine globale Umschaltung und keinen Umgebungsmodus: Die Auflösung erfolgt pro Seite, `contractAssets` (DB) vor `contract` (Bibliothek). Beide Pfade können gleichzeitig in derselben Instanz betrieben werden.
- Ein Seed kann ausgewählte Dateien des installierten shadcn-Pakets in einen DB-Satz für eine Testseite übernehmen. Der Seed dient Tests und Demonstrationen und verändert weder shadcn-Seiten noch die Registry.
- Systemexport, statischer Export und MCP erhalten eine **Einzeldatei-Projektion** der DB-Sätze. Ein Git-Blob oder ein einzelnes Archiv ist für MCP nicht lesbar; Referenz- und Exportdaten bleiben daher als strukturierte Einzeldateien bzw. als daraus entpackte Dateien verfügbar.

## Capabilities

### New Capabilities

- `page-contract-assets`: Datenbankgestützte, seitenbezogene Contract-Dateisätze mit Admin-Upload, Veröffentlichungspin und Anzeige im bestehenden Contract-Abschnitt.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Der bestehende Bibliotheks- und Registry-Pfad bleibt unverändert; er wird für Seiten mit eigenen Dateien nur nicht mehr vorausgesetzt.

## Impact

- Datenbank: additive Migration für `contract-asset-sets`, die Seitenbeziehung `pages.contract_assets_id` und die Versionsspalte `_pages_v.contract_assets_id`.
- Payload: neue admin-only Sammlung, Seitenfeld, Validierungs-Hook, zwei Endpunkte (Optionen und Upload) und ein Admin-Feld auf Komponentenseiten.
- Portal: Live-Datenadapter lädt den gepinnten Satz für veröffentlichte Seiten; `getComponentPage` projiziert ihn als Contract; die Datei-Route liest aus der DB.
- MCP: live liest Text- und Binärdateien über den DB-Loader; der statische MCP-Export schreibt die Sätze als Einzeldateien unter einem stabilen Pfad und nimmt ein Contract-Modell mit `library: 'page'` auf. Der MCP liest diese Dateien wie Bibliotheksartefakte.
- Systemexport v2 nimmt die verknüpften Sätze strukturiert auf; der Import legt daraus neue DB-Sätze an und verknüpft sie. Die Dateien bleiben als Einzeldateien bzw. als eingebettete, klar strukturierte Inhalte portabel.
- Keine Änderung an `src/contracts/libraries`, `src/contracts/registry.json`, am Paketimport oder an bestehenden Seiten-, Feld- und URL-Identitäten.
- Keine Blob-only-Ablage: Referenz- und Exportdaten müssen für MCP als Einzeldateien lesbar bleiben. Ein Archiv ist nur zulässig, wenn der Build es vor der MCP-Ausgabe entpackt.

Betroffene Entscheidungen und Prüfungen: [design.md](design.md), [tasks.md](tasks.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe.
