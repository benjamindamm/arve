## Kontext

Der bestehende UI-Contracts-Pfad ist bibliotheksorientiert: Ein vollständiges Exportpaket wird per CLI importiert, als unveränderliche Revision unter `src/contracts/libraries/<bibliothek>/<revision>/` abgelegt und in `src/contracts/registry.json` registriert. Eine Komponentenseite pinnt anschliessend `library`, `revision` und `component`.

Dieser Weg ist für den Referenzbestand geeignet, aber nicht für Unternehmen, die den Container starten und eine einzelne Komponente pflegen wollen. Sie müssten Dateien im Container oder in einem Deployment vorhalten, den Import ausführen und die Registry mit ausliefern.

## Entscheidungen

### 1. Contract-Dateien sind Seitendaten in der Datenbank

Ein Upload erzeugt einen **unveränderlichen Dateisatz** in der neuen Sammlung `contract-asset-sets`. Die Komponentenseite verweist über das versteckte Beziehungsfeld `contractAssets` auf genau einen Satz.

Damit gilt:

- Keine Bibliotheksrevision, kein Registry-Eintrag und kein Dateisystempfad für diese Seiten.
- Die Dateien sind Teil der normalen Datenbank und ihrer Sicherung.
- Bestehende Bibliotheksseiten bleiben unverändert und können weiterhin `contract` verwenden.

**Verworfen:** ein direktes JSON-Feld auf der Seite. Es wäre im Datenmodell einfacher, aber jede Seitenversion würde die vollständigen Dateien kopieren. Bei `versions.maxPerDoc: 0` wächst die Versionshistorie unbegrenzt. Die separate Sammlung hält Seitenversionen klein und trennt Dateizugriff, Historie und Rechte.

**Verworfen:** Payloads `media`-Sammlung. Sie schreibt Dateien standardmässig ins Dateisystem und ist für Bilder gedacht; die Anforderung lautet ausdrücklich Datenbank.

### 2. Ein Satz ist unveränderlich; die Seite pinnt ihn

Ein Dateisatz wird nach dem Anlegen nicht mehr geändert. Ein neuer Upload erzeugt einen neuen Satz. Die Seite verweist auf einen Satz; die veröffentlichte Seitenfassung pinnt diesen Verweis. Ein späterer Upload ändert die veröffentlichte Fassung nicht.

- Standardmässig wird mit dem aktuell verknüpften Satz **zusammengeführt**: gleiche Pfade werden überschrieben, nicht hochgeladene Dateien bleiben erhalten.
- „Nur diese Dateien“ ersetzt den Satz vollständig; nicht enthaltene Dateien fehlen anschliessend.
- Der Upload stellt die Seite **nicht** automatisch um. Die Oberfläche bietet „Auf dieser Seite verwenden“; erst Speichern und Veröffentlichen machen den neuen Satz für die Seite wirksam.
- Alte Sätze bleiben als Historie erhalten. Löschen ist über die API nicht vorgesehen.

Die Revision eines Satzes ist ein SHA-256 über die sortierte Liste aus Pfad, Datei-Hash und Grösse. Sie identifiziert den Dateistand und wird im Contract-Abschnitt angezeigt. Sie ist **keine** Bibliotheksrevision und wird nicht gegen `registry.json` aufgelöst.

### 3. Bestehender Contract-Abschnitt, Seitendateien haben Vorrang

`getComponentPage` wählt die Contract-Projektion:

1. Ist `contractAssets` gesetzt, wird der Satz als Contract projiziert.
2. Sonst wird wie bisher `getContract(page.contract)` verwendet.
3. Ist zusätzlich eine Bibliothek verknüpft, bleibt sie als technische Referenz sichtbar; die Anzeige und die Datei-Route verwenden jedoch die Seitendateien. Ein Hinweis erklärt den Vorrang.

Die Admin-Auswahl für Bibliotheks-Contracts bleibt verfügbar. Sie wird nicht zerstörerisch ausgeblendet, damit bestehende Zuordnungen geprüft oder entfernt werden können.

### 4. Struktur ist optional, aber hilfreich

Enthält der Satz eine gültige `component.json` im Wurzelverzeichnis, werden die Domänen wie im Bibliothekspfad projiziert:

- `interface` → `interface.json`
- `visual.css` → CSS
- `visual.tokens` → Tokens, sofern im Satz vorhanden
- `behavior` → SCXML
- `accessibility` → HTML und Regeln
- `ux`, `stories`

Relative Verweise werden gegen die Dateien des Satzes aufgelöst. Verweise, die aus dem Komponentenordner herauszeigen (typisch `../../tokens.json`), werden nur aufgelöst, wenn die Zieldatei im Satz über einen passenden Pfad vorhanden ist; andernfalls bleibt die Domäne sichtbar ungebunden. Der Upload schlägt deshalb nicht fehl, nur weil eine geteilte Datei fehlt.

Ohne `component.json` oder bei ungültiger Struktur bleibt der Satz nutzbar: Der Abschnitt zeigt eine Dateiliste mit Pfad, Grösse und Download. Es werden keine Domänen erfunden.

### 5. Dateien, Grenzen und Prüfungen

Erlaubte Dateitypen sind statische Contract- und Dokumentationsformate: `json`, `md`, `css`, `scxml`, `html`, `txt`, `xml`, `svg`, `png`, `jpg`, `jpeg`, `webp`, `avif`, `gif`, `woff`, `woff2`, `ttf`, `otf`, `fig`, `source`. Ausführbare Skript- und Serverformate (u. a. `js`, `mjs`, `cjs`, `php`, `sh`, `exe`) werden abgelehnt.

- Höchstens 100 Dateien, 8 MB pro Datei und 16 MB pro Upload.
- Pfade sind relativ, POSIX-normalisiert, ohne Laufwerksbuchstaben, Backslash, Nullbyte, leere Segmente, `.` oder `..`.
- Doppelte Pfade im selben Upload werden abgelehnt.
- Jede Datei erhält einen SHA-256. Gültiges UTF-8 ohne Nullbyte wird als `utf8` gespeichert, sonst als `base64`.
- Die Grenzen werden im Browser und serverseitig geprüft; der Server ist massgeblich.

### 6. Zugriff und Veröffentlichung

- Die Sammlung ist **admin-only**. Öffentliche Leseendpunkte gibt es nicht.
- Der Upload-Endpunkt prüft `isAdministrator(req.user)` serverseitig; die Admin-Oberfläche blendet den Upload für andere Rollen aus.
- Die Datei-Route liest den Satz nur, nachdem `getComponentPage` eine **veröffentlichte** Seite geladen hat. Entwürfe, unveröffentlichte Sätze und nicht verknüpfte Sätze sind nicht öffentlich.
- Der Seiten-Hook prüft beim Speichern, dass ein gesetzter Satz existiert und nicht leer ist. Beim Veröffentlichen muss der Satz vorhanden sein.
- Ein Satz darf von mehreren Seiten referenziert werden (z. B. nach dem Duplizieren einer Seite); die Beziehung `page` im Satz ist der Ursprung und dient der Historie, nicht als harte Eigentumsprüfung.

### 7. Anzeige und Datei-Route

Der Satz wird als Contract-Objekt projiziert:

- `origin: 'page-assets'`, `library: 'page'`
- `revision`: Satzrevision
- `component`: Handbuch-Kennung der Seite
- `status`: `complete`, `draft` oder `unstructured`
- `sources`: aus `component.json`, soweit auflösbar
- `files`: UTF-8-Dateien mit Inhalt
- `artifacts`: alle Dateien mit Pfad und SHA-256
- `styleAssets`: CSS-, Schrift- und Bilddateien

Die Datei-Route (`/systems/<system>/components/<component>/files?path=…`) prüft den Pfad gegen die Artefaktliste, dekodiert den gespeicherten Inhalt, verifiziert den SHA-256 und liefert die Datei. PNG-Vorschauen dürfen wie bisher inline ausgeliefert werden; alles andere bleibt Download.

### 8. MCP- und Exportprojektion

Die Datenbank ist die Quelle. Der MCP liest **nicht** Git und **nicht** die JSONB-Zelle direkt, sondern ein strukturiertes Release aus Contract-Modell und Einzeldateien.

- **Live-MCP im Container:** Der Live-Provider lädt den veröffentlichten Satz über den Datenadapter. Textdateien kommen aus der Contract-Projektion, Binärdateien über denselben DB-Loader wie die Datei-Route. Kein separater Export nötig.
- **Separates/statisches MCP:** Ein Export- oder Publish-Schritt liest die veröffentlichten Sätze und schreibt jede Datei als Einzeldatei, z. B. `contracts/page/<revision>/<pfad>` bzw. `blobs/<sha>`, zusammen mit einem Contract-Modell (`library: 'page'`, `revision`, `sources`, `artifacts`). Der MCP liest diese Dateien wie Bibliotheksartefakte.
- **Systemexport v2:** Die verknüpften Sätze werden strukturiert mitgeführt, entweder als eingebettete Dateien mit `path`, `sha256`, `encoding` und Inhalt oder als separater, klar adressierter Paketbestand. Der Import legt daraus neue DB-Sätze an und verknüpft sie.
- **Keine Blob-only-Ablage:** Referenz- und Exportdaten müssen als Einzeldateien lesbar bleiben. Ein Archiv ist nur zulässig, wenn der Build es vor der MCP-Ausgabe entpackt.
- **Fehlerfall:** Fehlt eine im Contract-Modell gelistete Datei im Export, bricht der Export mit Pfad und Seite ab. Er erzeugt kein unvollständiges MCP-Release.

Die statische Referenzausgabe hat heute keinen Datenbankzugriff. Deshalb liefert der Capture-/Export-Schritt mit DB-Zugriff die Sätze in den Snapshot bzw. in das Exportpaket; der anschliessende Build ohne DB konsumiert nur diese strukturierten Daten.

## Referenzsystem shadcn und Seed

Das Referenzsystem shadcn bleibt **dateibasiert**. Seine Komponentenseiten pinnen weiterhin `library`, `revision` und `component`; `getContract` liest die installierte Bibliothek wie bisher. Die DB-Sätze sind ein zusätzlicher, seitenbezogener Pfad für eigene Komponenten.

- Es gibt **keine globale Umschaltung** und keinen Modus „Dateisystem oder DB“. `getComponentPage` entscheidet pro Seite: `contractAssets` (DB) vor `contract` (Bibliothek).
- Dadurch können shadcn und Firmenseiten gleichzeitig in derselben Instanz laufen. Ein Wechsel der Umgebung, ein Neustart oder ein separater Referenzmodus ist nicht nötig.
- Für Tests und Demonstrationen gibt es einen Seed: Er liest ausgewählte Dateien aus einem installierten shadcn-Komponentenordner und legt daraus einen DB-Satz für eine **ausdrücklich benannte Testseite** in der isolierten Datenbank an. Der Seed verändert keine shadcn-Seite, keine Bibliotheksdatei und keinen Registry-Eintrag.
- Der Seed ist kein Produktionsimport und keine Migration des Referenzsystems. Er beweist den DB-Pfad mit realen Dateien, ohne shadcn umzustellen.

## Datenmodell

### `contract-asset-sets`

| Feld | Typ | Zweck |
| --- | --- | --- |
| `page` | relationship → `pages` | Ursprungsseite, Historie und Admin-Abfrage |
| `component` | text | Handbuch-Kennung zum Upload-Zeitpunkt |
| `label` | text | optionale Bezeichnung, Standard aus Seitentitel |
| `revision` | text | SHA-256 des Dateistands |
| `files` | json (hidden) | `{path, sha256, size, encoding, content, mime}` |
| `sources` | json (hidden) | Domäne → Pfad, soweit auflösbar |
| `status` | select | `complete`, `draft`, `unstructured` |
| `fileCount` | number | Anzahl Dateien |
| `totalBytes` | number | Gesamtgrösse |
| `note` | textarea | optionale Upload-Notiz |
| `basedOn` | relationship → selbst | vorheriger Satz bei Zusammenführung |
| `uploadedBy` | relationship → `users` | Administrator |
| `createdAt` / `updatedAt` | automatisch | Zeitstempel |

Zugriff: `read` nur Administrator; `create`, `update`, `delete` über die API nicht öffentlich. Der Upload-Endpunkt schreibt mit erhöhten Rechten, nachdem er die Administratorrolle geprüft hat. `files` und `sources` sind im Admin ausgeblendet.

### `pages.contractAssets`

Verstecktes Beziehungsfeld auf `contract-asset-sets`. Es wird über die Admin-Oberfläche gesetzt und in der Seitenversion mitgeführt. Die Versionsspalte `_pages_v.contract_assets_id` pinnt den Satz in der veröffentlichten Fassung.

## Ablauf eines Uploads

1. Administrator öffnet eine gespeicherte Komponentenseite.
2. Oberfläche liest den aktuell verknüpften Satz und die Historie der Seite.
3. Administrator wählt Dateien oder einen Ordner, optional „zusammenführen“ und eine Notiz.
4. Browser prüft Anzahl, Grösse, Typen und Pfade vor.
5. Server prüft erneut, lädt bei „zusammenführen“ den aktuellen Satz, mischt die Uploads darüber und bildet die neue Revision.
6. Server legt den unveränderlichen Satz an und gibt ID, Revision und Warnungen zurück.
7. Oberfläche zeigt den neuen Satz und „Auf dieser Seite verwenden“.
8. Erst dieser Knopf setzt `contractAssets`; Speichern und Veröffentlichen folgen über die normalen Seitenaktionen.

Fehlerfälle: ungültiger Pfad, doppelter Pfad, zu gross, zu viele Dateien, verbotener Typ, fehlende Seite, keine Komponentenseite, fehlende Berechtigung, unbekannter Basissatz. Meldungen nennen den betroffenen Pfad.

## Alternativen

- **Dateisystem-Revision wie beim Paketimport:** erfüllt die Anforderung nicht; Unternehmen müssten weiterhin Dateien und Registry ausliefern.
- **Direktes Seitenfeld:** einfacher, aber versionsbedingte Vervielfachung der Dateien.
- **`media`-Sammlung:** Dateisystem und Bildfokus; nicht datenbankgestützt.
- **Vollständiger Ersatz des Bibliothekspfads:** zu gross und würde den Referenzbestand sowie bestehende Pins gefährden. Der neue Pfad ergänzt ihn.

## Offene Punkte

- Die genaue Exportform (eingebettete Dateien im Systemexport oder separater Paketbestand) wird bei der Umsetzung festgelegt; massgeblich ist die Einzeldatei-Projektion für MCP.
- Ob hochgeladene Sätze später auch bibliotheksweit geteilt werden sollen, ist nicht Teil dieses Vorhabens.
- Eine Lösch- oder Aufbewahrungsrichtlinie für alte Sätze ist bewusst offen; Unveränderlichkeit und Historie haben Vorrang.
