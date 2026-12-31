# Arve CLI

Binde ein vorhandenes Storybook über seine Adresse oder seinen fertigen Ausgabeordner ein. Arve kann auch allein mit Markdown beginnen. Das Paket liefert die Leseansicht, die Suche, den Storybook-Manager und das optionale Studio. Du brauchst Node.js ab 22.18.0 und ein Projekt mit `package.json`.

## Einrichten

Starte im Projektordner. In einem leeren Verzeichnis legst du zuerst mit `npm init -y` eine `package.json` an. Der Assistent aus `arve-cli` zeigt dir den Plan. Bestätige die lokale Installation und starte danach die Vorschau mit `arve`.

```sh
npx arve-cli init
npx arve dev
```

Mit `npx arve-cli@0.10.0 init` wählst du die Version gezielt aus. Für eine lokale Archivprobe installierst du zuerst `npm install -D ./arve-cli-0.10.0.tgz` und verwendest `npx arve init --no-install`.

Heisst dein Projekt in der `package.json` selbst `arve-cli`, verwende beim ersten Start `npx arve-cli@latest init`. So lädt npm den Assistenten aus der Registry.

### Ohne Dialog

Wenn du die CLI bereits installiert hast, kannst du ein Handbuch zunächst zur Probe planen und dann anlegen.

```sh
npx arve --help
npx arve init --system atelier --title Atelier --content docs/atelier --no-install --dry-run
npx arve init --system atelier --title Atelier --content docs/atelier --no-install --yes
npx arve dev
```

`--profile starter` ergänzt das neue Handbuch um neutrale Beispielseiten. Mit `--storybook-dir dist/storybook/ui --ref ui` bindest du beim Einrichten zusätzlich die gebaute Bibliothek ein. Du kannst auch `--storybook-url http://127.0.0.1:6006` für einen laufenden Server wählen. Der eigene Storybook-Befehl bleibt erhalten. Ergänze weitere Systeme mit einer eigenen Kennung.

In pnpm und Yarn das Paket direkt mit dem Paketmanager des Projekts installieren. Danach `pnpm exec arve init --no-install` oder `yarn arve init --no-install` ausführen. Alterssperren, Plug’n’Play und Skriptfreigaben gelten weiterhin.

`arve dev` nennt die Adresse der Vorschau. `arve studio --help` führt zur privaten Redaktion, `arve build --help` zum geprüften statischen Stand. Die [Anleitung für Teams](https://github.com/benjamindamm/arve/blob/main/docs/cli.md) erklärt Konfiguration, Freigaben und Updates. Das Paket enthält sie auch zum Offline-Lesen unter `dist/cli.md`.

## Bestehendes npm-Projekt aktualisieren

Beende die laufenden Dienste und teste den Wechsel in einer Projektkopie. Im Ordner mit der bisherigen `arve-cli`-Abhängigkeit genügt ein Paketupdate. Deine `arve.config.ts` und deine Quellen bleiben erhalten. Du brauchst kein zweites `init`.

```sh
npm install --save-dev --save-exact arve-cli@0.10.0
npx arve --version
npx arve dev
```

Prüfe die Vorschau und übernimm die Änderungen an `package.json` und Lockfile gemeinsam. Für Studio und frühere Testarchive beachte die [Hinweise zum Versionswechsel](https://github.com/benjamindamm/arve/blob/main/docs/cli.md#version-wechseln-und-arve-entfernen).

## Nach einem Abbruch

Bei einem Fehler nimmt Arve die eigenen, seitdem unveränderten Schreibschritte zurück. Geänderte Dateien bleiben erhalten. Liegt `.arve-init` an der Projekt- oder Workspace-Wurzel, prüfe zuerst, ob noch ein Lauf aktiv ist. Nach einem harten Abbruch geht es so weiter.

1. Sichere den Ordner und den aktuellen Projektstand privat. Lade keine Sicherung in Git oder die Website.
2. Vergleiche die Ziele aus `plan.json` mit den vorhandenen Dateien, den angegebenen Originalen und den Prüfsummen. Behalte zwischenzeitliche Änderungen. Prüfe bei einer Paketinstallation auch Manifest und Lockfile. Stelle bei Bedarf die Installation aus dem abgestimmten Stand mit `npm install` wieder her.
3. Verschiebe `.arve-init` nach dem Abgleich an einen privaten Ort. Prüfe den Plan nochmals mit `--dry-run`, bevor du die Einrichtung bestätigst.

## Lieferumfang

Das Archiv enthält das Manifest, diese Anleitung, die MIT-Lizenz und `dist/`. Dort stehen der ausführbare Einstieg, das Projektschema, der Storybook-Manager, die Handbuchvorlage, Portal und Studio in jeweils zwei Varianten, Standardmarke, Icons und die geprüften Markdown-Anleitungen. Die Anleitungen gelangen nur mit `--skills yes` ins Projekt.

`dist/resources.json` führt Paketversion, Darstellungsstand und die SHA-256-Prüfsummen der einzelnen Ressourcen auf. Die freigegebene Auswahl der Anleitungen ist im Quellrepository als `packages/arve-cli/skills.json` versioniert. Verweise auf den Strukturvertrag zeigen im Paket auf den zugehörigen Versionsstand.

Eigener Code, Handbuch und Anleitungen stehen unter MIT. Für eingebundene Ressourcen gelten die Rechtehinweise in `dist/THIRD_PARTY_NOTICES.txt` und `dist/public/handbook/icons/lucide/LICENSE.txt`.
