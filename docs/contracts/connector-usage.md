# UI Contracts optional anbinden

Ein Handbuch kann ohne UI Contracts starten. Bei vorhandenen Contracts sind Installation, Verknüpfung und Freigabe getrennte Schritte.

## Ein Paket prüfen

Im Projektstamm die Prüfwerkzeuge installieren. Für den Import ein versioniertes Verzeichnis im Format `ui-contracts-export/v1` verwenden.

```sh
npm ci
npm run contracts:import -- /pfad/zum/export
```

Die Vorschau schreibt nichts. Kontrolliere Bibliothek, Revision, Herkunft, Skills und Rechte an den enthaltenen Dateien. Verwende für private Bibliotheken ein privates Kundenprojekt. Mit ausdrücklicher Freigabe wird dort installiert.

```sh
npm run contracts:import -- /pfad/zum/export --apply
```

Die [Registrierung](../../src/contracts/registry.json) verweist auf Pakete unter `src/contracts/libraries/<bibliothek>/<revision>/`. Eine abweichende Datei unter derselben Revision bricht den Import ab. Die optionale Auswahl für die lokale Übersicht steht in [references.json](../../src/contracts/references.json).

## Mit einer Seite verknüpfen

Eine Beispielbindung benennt die Bibliothek, die genaue Revision und die Komponente. Die IDs von Handbuchseite und Contract können voneinander abweichen. Eine neu importierte Version ändert keine bestehende Seite. Kontrolliere im [Quellvertrag](../../storybook/studio/format.md#bilder-und-beispiele) die Form der Bibliotheksbeschreibung und die darin zugelassenen Bindungen.

In `storybook/` prüft `node studio/admin.mjs validate /pfad/zur/arbeitskopie /pfad/zur/bibliothek.json` die Referenzen. Beim Build übernimmt [die Asset-Vorbereitung](../../storybook/scripts/assets.mjs) registrierte Nachweise, Schriften, Styles und Lizenzdateien. Einträge und Prüfsummen müssen zum Export passen. Gehe in der Vorschau die Beispiele und die Downloads durch und gib die geprüfte Seite in Studio frei.

`npm run check:connector` im Projektstamm prüft den Paketimport, die Registry und das Lesen von Skills. Neue Imports ändern den [statischen MCP-Datenstand](../deployment/github-pages.md) nicht. Der [frühere Connector für Payload](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/connector.md) ist archiviert.
