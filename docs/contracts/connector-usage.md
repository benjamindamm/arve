# UI Contracts als optionale Erweiterung verwenden

Arve funktioniert ohne UI Contracts. Ein Paketimport, die Bereitstellung einer Bibliothek für ein Design-System und die Verknüpfung einer Seite sind drei getrennte Vorgänge. Es werden keine Seiten automatisch angelegt, zugeordnet oder veröffentlicht.

## Ein Paket installieren

Im Arve-Projektordner ein vollständiges `ui-contracts-export/v1`-Verzeichnis prüfen:

```sh
npm run contracts:import -- /pfad/zum/export
```

Mit `--apply` installieren und automatisch registrieren:

```sh
npm run contracts:import -- /pfad/zum/export --apply
```

Die Vorschau schreibt nichts. Der Import erhält das Originalpaket mit Skills und Assets. Registry, Komponentenindex und Dateizugriff werden automatisch verbunden. Ein Zugriff auf das ui-contracts-Repository ist danach nicht erforderlich. Pakete bleiben versionierte Dateien ausserhalb der Datenbank; im CMS werden ihre Zuordnungen gepflegt.

Die Registrierung liegt unter `src/contracts/registry.json`, importierte Pakete unter `src/contracts/libraries/<bibliothek>/<revision>/`. Bestehende Pfade werden zur Erhaltung historischer Verknüpfungen weitergenutzt. Der Import selbst erzeugt keine Datenbankzuordnung. Pakete, Registry und zugehörige Anwendungsänderungen müssen mit dem Deployment ausgeliefert werden.

## Bibliothek für ein System bereitstellen

Im CMS unter **Erweiterungen → Contract-Bibliotheken** einen Eintrag mit Design-System, installierter Bibliothek und vorgeschlagener Revision anlegen. Dafür braucht es Herausgeberrechte im jeweiligen System oder Administratorrechte.

Der Vorschlag wird nur bei einer bewussten neuen Bibliotheksauswahl auf einer Seite übernommen. Ein späterer Standardwechsel aktualisiert keine vorhandene Seite. Beim Kopieren eines vollständigen Handbuchs werden dessen ausdrückliche Bibliotheksreferenzen als eigene Systemzuordnungen bereitgestellt.

## Eine Komponentenseite verknüpfen

Auf einer Komponentenseite unter **UI Contracts · optional** Bibliothek, Revision und Contract-Komponente auswählen und den Entwurf speichern. Das Suchfeld zeigt den Anzeigenamen der Bibliothek und die stabile Contract-Kennung. Die Veröffentlichung verwendet weiterhin Arves Prüfung und Freigabe.

Beispiel einer ausdrücklichen Zuordnung:

| Handbuch | Contract |
| --- | --- |
| Titel: Schaltfläche | Anzeigename: Primary Action |
| Handbuch-Kennung: `schaltflaeche` | Contract-Kennung: `press-action` |
| URL: `/systems/atlas/components/schaltflaeche` | Referenz: Bibliothek + Revision + `press-action` |

Weder Titel noch Kennung müssen übereinstimmen. Arve übernimmt keine Zuordnung anhand ähnlicher Namen. Mehrere Seiten dürfen denselben Contract verwenden; eine Seite hat in diesem Durchstich eine primäre Contract-Referenz. Implementierungsnachweise können separat eigene Contracts auswählen, beispielsweise für eine andere Plattformbibliothek.

**Zuordnung entfernen** löst die Verknüpfung im Entwurf. Ohne Contract kann die Seite weiter gepflegt und veröffentlicht werden. Das Entfernen einer Bibliothekszuordnung löscht weder Pakete noch vorhandene Seitenreferenzen. Bestehende Verknüpfungen bleiben lesbar; neue Verknüpfungen benötigen eine bereitgestellte Bibliothek.

## Agenten und Dateien

Portal und MCP lösen die gespeicherte Kombination aus Bibliothek, Revision und Contract-Kennung auf. Downloads verwenden die tatsächliche Contract-Kennung für die Artefakte und die Handbuch-Kennung für die Seitenadresse.

Mit `find_contract_pages` findet ein Agent die veröffentlichten Seiten zu einer Contract-Kennung. Die Antwort enthält die tatsächlichen Argumente für `get_component_page`. Aus einem Bibliotheksnamen oder einer Contract-Kennung darf keine Handbuchadresse abgeleitet werden. `list_library_skills` liefert einen entsprechenden Verweis; Skillabrufe bleiben an die explizite Exportrevision gebunden.

## Bestehende Installation aktualisieren

Vorher eine Datenbanksicherung erstellen. Die Vorschau ergänzt nichts dauerhaft:

```sh
npm run db:contract-bindings
npm run db:contract-bindings -- --apply
```

Die Migration ergänzt die Collection und übernimmt vorhandene ausdrückliche Bibliotheksverweise als Systemzuordnungen. Bei mehreren alten Revisionen wird der häufigste vorhandene Stand als Vorschlag verwendet; keine Seite wird umgestellt. Bestehende Seitenreferenzen, Veröffentlichungen und Prüfstände bleiben erhalten. Neue Datenbanken erhalten das Schema beim Erstaufbau.

Das Payload-Modul wird in `src/payload.config.ts` mit `uiContractsPlugin()` eingebunden. Sein Kernleser ist unabhängig von Payload. Ohne bereitgestellte Bibliotheken sind keine Contracts erforderlich. Für eine neue Installation ohne die Redaktionserweiterung kann die Plugin-Einbindung entfallen oder `uiContractsPlugin({enabled:false})` verwendet werden; Paket- und Seitendaten werden dadurch nicht gelöscht.

## Contract-Dateien pro Komponente in der Datenbank

Für eigene Komponenten ist kein vollständiges Exportpaket und kein Dateisystemordner nötig. Die Dateien hängen als unveränderlicher Satz an der Komponentenseite und liegen in PostgreSQL.

1. Komponentenseite im CMS speichern und unter **Quellen und Beispiele → Contract-Dateien** öffnen.
2. Die festen Felder der ui-contracts-Domänen ausfüllen: **Technisches Interface** (`interface.json`), **Visuelles Design · Tokens** (`tokens.json`), **Visuelles Design · Layout-CSS** (`layout.css`), **UX-Verhalten** (`behavior.scxml`) und **Accessibility** (`accessibility.html`, optional `accessibility.rules.json`). **Weitere Dateien** nehmen Vorschau, README, Stories und UX-Belege auf.
3. Jedes Feld akzeptiert nur die genannten Dateinamen. `component.json` wird beim Speichern aus den vorhandenen Dateien erzeugt; Status `complete`, wenn alle fünf Pflichtdateien vorhanden sind, sonst `draft`. „Mit aktuellem Stand zusammenführen“ überschreibt gleiche Pfade und behält nicht hochgeladene Dateien; „Nur diese Dateien“ ersetzt den Satz.
4. „Dateisatz anlegen“ erzeugt einen neuen, unveränderlichen Satz. Die Seite bleibt zunächst auf ihrem bisherigen Stand.
5. „Auf dieser Seite verwenden“ setzt die Verknüpfung im Formular. Erst Speichern und Veröffentlichen machen sie wirksam.

Für Bestandsfälle ohne feste Felder bleibt unter **Erweitert** der freie Ordner-Upload verfügbar; dabei wird `component.json` nicht erzeugt.

Grenzen: höchstens 100 Dateien, 8 MB pro Datei und 16 MB pro Upload. Erlaubt sind statische Contract- und Dokumentationsformate (`json`, `md`, `css`, `scxml`, `html`, `txt`, `xml`, `svg`, `png`, `jpg`, `webp`, `avif`, `gif`, `woff`, `woff2`, `ttf`, `otf`, `fig`, `source`). Pfade sind relativ und werden gegen Traversal geprüft.

Die Anzeige verwendet den bestehenden Abschnitt **Technischer Contract**. Eine vorhandene `component.json` projiziert Schnittstelle, CSS, Tokens, Verhalten, Accessibility, UX und Stories; ohne diese Struktur bleibt der Abschnitt eine Dateiliste. Eine zusätzlich verknüpfte Bibliothek wird als Hinweis genannt, ist aber nicht die Anzeigequelle.

Das Referenzsystem shadcn bleibt dateibasiert. Es gibt keinen globalen Modus: `getComponentPage` entscheidet pro Seite, `contractAssets` (DB) vor `contract` (Bibliothek). shadcn-Seiten und Firmenseiten können gleichzeitig in derselben Instanz laufen.

**Zugriff und Veröffentlichung:** Sätze sind admin-only und unveränderlich. Die Datei-Route liefert nur Dateien einer veröffentlichten Seite und prüft den gespeicherten SHA-256. Entwürfe und nicht verknüpfte Sätze bleiben privat.

**Migration:** `npm run db:contract-asset-sets` (Vorschau) und `npm run db:contract-asset-sets -- --apply` ergänzen die Tabelle und die Seitenverknüpfung. Die Migration ist additiv; bestehende Seiten, IDs und Freigaben bleiben unverändert.

**Export und MCP:** Der Systemexport v2 führt die verknüpften Sätze strukturiert mit und der Import legt sie wieder an. Für den MCP werden die Sätze als **Einzeldateien** unter `contracts/page/<revision>/<pfad>` projiziert; ein Git-Blob oder ein Archiv ist nicht lesbar. Live liest der MCP die Dateien über den DB-Loader. Der Systemexport ist auf 25 MiB JSON begrenzt; für grössere Bestände ist die Datenbanksicherung massgeblich.

### Statische Ausgabe eines Systems mit Seitensätzen

Zuerst den veröffentlichten Systemstand ohne Datenbankabhängigkeit erfassen:

```sh
npm run static:capture -- --slug <system> --out .runtime/<system>-snapshot.json
```

Dann den statischen Build mit diesem Snapshot ausführen:

```sh
ARVE_STATIC_SNAPSHOT=.runtime/<system>-snapshot.json npm run build:static
```

Der Capture-Befehl schreibt den Snapshot inklusive `contractAssets`; der anschliessende Build liest nur diese Datei. Die Seitensätze werden als `contracts/page/<revision>/…` ausgegeben. `ARVE_STATIC_SKILLS=0` überspringt den Skill-Export, wenn nur die Seiten und Contracts geprüft werden sollen. Der shadcn-Referenzbuild bleibt der Default ohne `ARVE_STATIC_SNAPSHOT`.

### Referenzdateien für eine Testseite seeden

Der erste Start seedet das shadcn-System bereits über `reference:setup`. Für eine ausdrücklich benannte Demo-/Testseite können einzelne Referenzdateien zusätzlich in einen DB-Satz übernommen werden:

```sh
ARVE_SEED_CONTRACT_ASSETS=1 npm run contracts:seed-reference-assets -- \
  --page <seiten-id> --library shadcn \
  --revision 30c4964806cddb026155c6d3126dbe8251b34c34f81640b07b0d59b916343c90 \
  --component button --link
```

Der Seed liest nur den installierten Komponentenordner. Ohne `--link` bleibt die Seite unverändert; mit `--link` wird der Entwurf verknüpft. shadcn-Seiten, Bibliotheksdateien und Registry werden nicht verändert. Nur in einer isolierten Datenbank verwenden.

**Externe Beispiele:** Paketaufnahme, Admin-Picker, Sandbox und die Header für die Beispiel-Origin (`frame-ancestors`) stehen in [external-examples.md](external-examples.md).

## Prüfungen und Umfang

- `npm run check:connector`: Import-, Registry- und MCP-Lesetests.
- `npm run check:connector:db`: zweite unabhängige Bibliothek, abweichende Namen, optionale Contracts, Systemrechte und unveränderte veröffentlichte Seiten; eigenes temporäres PostgreSQL-Schema.
- `npm run check:contract-asset-sets:db`: Upload, Merge/Replace, Admin-only, Traversal und Veröffentlichungspin in einem eigenen temporären Schema.
- `npm run check:static`: statische Ausgabe einschliesslich Contract-Dateien und interner Links nach dem Build.
- `npm run check:mcp:static`: gepacktes MCP-Paket gegen die statische Ausgabe, inklusive Einzeldateien und Snapshot-Parität.

Die Suche nach betroffenen Änderungen und die Übernahme von Updates in mehrere Entwürfe sind der nächste Schritt. Ebenso bleiben ausführbare React-, Angular- oder native Vorschauadapter eigene Integrationen. Ein importierter Contract installiert keine Komponentenbibliothek in der Anwendung.
