# Statische Beispiel-Container ausliefern

Diese Anleitung beschreibt, wie ein Beispiel-Paket seinen Container-Inhalt als statisches Artefakt bereitstellt. Damit erscheinen bedienbare Beispiele im statischen Handbuch (z. B. GitHub Pages), ohne dass Arve ein laufendes Backend, einen Container oder Framework-Wissen im Portal benötigt.

Der Weg ist für jedes Paket gleich. Das Paket besitzt die Build-Wahrheit in seinem Dockerfile; Arve baut das Image, extrahiert den Web-Root und liefert dieselben Bytes live und statisch aus.

## Warum so gebaut

- **Das Dockerfile ist die einzige Build-Wahrheit.** Arve kennt weder Vite noch Bootstrap noch ein künftiges Framework. Das Paket baut seinen Web-Root; Arve extrahiert ihn nur.
- **Build once, serve everywhere.** Dieselben Bytes bedienen den CMS-Container, GitHub Pages und einen späteren CDN-Host. Es gibt keinen zweiten, host-spezifischen Build.
- **Statisch ist der Default für reine Client-Beispiele.** shadcn und Bootstrap brauchen im Betrieb keinen Server. Ein laufender Container wäre nur eine zweite Zustellungsart für dieselben Dateien.
- **Der Container ist Build-Umgebung und Origin, kein Renderer.** Er startet nicht, wenn Arve das Artefakt extrahiert. Im Betrieb kann er durch einen Static-Host ersetzt werden.
- **CMS und Beispiele trennen.** Im datenbankgestützten Betrieb laufen Beispiele auf einer anderen Origin als Arve. Nur die rein statische, öffentliche Veröffentlichung ohne CMS darf Beispiele unter `/examples/…` auf derselben Origin ausliefern.
- **Versionen sind unveränderlich.** Jede Paketversion hat ihr eigenes Verzeichnis; ein Update erzeugt eine neue Version, keinen stillen „latest“-Wechsel.
- **Die Ausnahme ist explizit.** Ein Paket ohne `static` bleibt extern. Das ist für echte Serverbeispiele (SSR, API, Auth, DB) richtig und kein Sonderweg pro Framework.

### Wann welcher Weg

| Fall | Weg |
| --- | --- |
| Nur das veröffentlichte Handbuch lesen | Statische Dateien, kein Node/Payload |
| CMS + DB, Beispiele sollen sichtbar sein | Vorab gebaute Artefakte + `ARVE_EXAMPLE_PUBLIC_BASE` |
| Beispiele auf eigener Origin/CDN | Static-Host + `frame-ancestors` |
| Beispiel braucht echten Server | Kein `static`, externer Dienst/Container |
| Redaktion/Referenz lokal | `compose.reference.yaml` mit Beispiel-Containern |

## 1. Vertrag im Manifest

Jedes Paket liegt unter `extension-packages/<paket-id>/<version>/manifest.json`. Optional ergänzt es:

```json
"static": {
  "image": "examples/shadcn-examples",
  "root": "/usr/share/nginx/html"
}
```

Genau eine Quelle ist erlaubt:

| Feld | Bedeutung |
| --- | --- |
| `static.image` | Relativer Pfad zu einem Verzeichnis mit `Dockerfile`. Arve baut das Image und extrahiert den Web-Root. |
| `static.directory` | Relativer Pfad zu einem bereits fertigen Web-Root. Kein Build, kein Docker. |
| `static.root` | Absoluter Pfad des Web-Roots im Image. Standard: `/usr/share/nginx/html`. Nur bei `image` relevant. |

Regeln:

- `image` und `directory` sind relativ, ohne `..`, ohne Backslashes und ohne führenden `/`.
- `root` ist absolut und ohne `..`.
- Genau eines von `image` oder `directory` muss gesetzt sein.
- Die `renderUrl` der Einträge bleibt für den Live-Betrieb bestehen und enthält die exakte Version als Pfadsegment, z. B. `http://127.0.0.1:3022/1.0.0/index.html?entry=button`.
- Ein Paket ohne `static` bleibt bewusst extern. Der statische Export zeigt dann weiterhin die registrierte Live-URL; `check:static` meldet das als Hinweis, nicht als Fehler.

## 2. Was das Paket liefern muss

### Dockerfile

Das Dockerfile ist die einzige Build-Wahrheit. Es muss am Ende einen vollständigen Web-Root enthalten, üblicherweise unter `/usr/share/nginx/html`.

Für Basis-pfadbewusste Frameworks (Vite, Next Export, Astro usw.):

```dockerfile
FROM node:22-alpine AS build
ARG ARVE_EXAMPLE_BASE=
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN ARVE_EXAMPLE_BASE="$ARVE_EXAMPLE_BASE" npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

`ARVE_EXAMPLE_BASE` wird von Arve als `${BASE_PATH}/examples/<paket-id>/<version>/` übergeben. Das Paket muss seine Assets so bauen, dass sie unter diesem Präfix funktionieren:

- Vite: `base: process.env.ARVE_EXAMPLE_BASE ?? '/1.0.0/'`
- Reines HTML: relative Pfade wie `vendor/bootstrap.min.css`, `theme.css`, `app.js`
- Next Export/Astro: relative Asset-URLs oder denselben Umgebungswert verwenden

Pakete mit ausschliesslich relativen URLs (z. B. Bootstrap) können den Wert ignorieren. Das `ARG` bleibt trotzdem deklariert, damit der gemeinsame Build keine Warnung erzeugt.

### `.dockerignore`

Im Build-Kontext mindestens ausschliessen:

```text
node_modules
dist
.git
.DS_Store
```

Sonst wandern grosse, bereits gebaute oder lokale Dateien in den Docker-Kontext.

### Relative Assets

Der Web-Root muss unter einem beliebigen Präfix funktionieren. Absolute Pfade wie `/assets/app.js` brechen unter `/arve/examples/...`. Prüfen:

```sh
grep -R 'src="/\|href="/' dist
```

Erlaubt sind absolute Pfade nur, wenn sie den vollständigen Präfix enthalten. Besser sind relative Pfade.

## 3. Bauen und ausliefern

### Nur die Artefakte bauen

```sh
ARVE_BASE_PATH=/arve npm run build:examples
```

Der Schritt liest alle Manifeste mit `static`:

1. `docker build` mit `ARVE_EXAMPLE_BASE`.
2. `docker create` – der Container startet **nicht**.
3. `docker cp <container>:<root>/. .runtime/examples/<paket-id>/<version>/`
4. `docker rm -f <container>`
5. Prüfung, dass `index.html` vorhanden ist.

Bei `static.directory` entfällt Docker; das Verzeichnis wird direkt kopiert.

Ergebnis:

```text
.runtime/examples/
  dev.arve.shadcn-examples/1.0.0/
  dev.arve.bootstrap-examples/1.0.0/
```

### Statischen Export bauen

```sh
ARVE_BASE_PATH=/arve npm run build:static
```

`build:static` ruft `build:examples` automatisch auf, kopiert die Artefakte nach `out/examples/<paket-id>/<version>/` und schreibt sie in die Assetliste von `publication.json`.

### Vorschau

```sh
ARVE_PREVIEW_PORT=3020 ARVE_BASE_PATH=/arve node scripts/serve-static-site.mjs
```

Beispiel:

```text
http://127.0.0.1:3020/arve/systems/shadcn/components/button/
http://127.0.0.1:3020/arve/systems/bootstrap/components/button/
```

### Prüfen

```sh
ARVE_BASE_PATH=/arve npm run check:static
ARVE_BASE_PATH=/arve npm run check:mcp:static
```

`check:static` prüft unter anderem:

- jede Iframe-Quelle ist im Export vorhanden,
- kein Paket mit `static` zeigt noch auf `127.0.0.1`/`localhost`,
- alle Artefaktdateien haben einen Hash in `publication.json`,
- Beispiel-HTML und seine Assets sind erreichbar.

`nonStaticLocalFrames` in der Ausgabe zählt bewusst externe Pakete ohne `static`. Für eine vollständig statische Ausgabe sollte der Wert `0` sein.

## 4. URL-Auflösung

Live bleibt die Manifest-URL unverändert:

```text
http://127.0.0.1:3022/1.0.0/index.html?entry=button
```

Statisch wird sie auf den Export abgebildet:

```text
${BASE_PATH}/examples/dev.arve.shadcn-examples/1.0.0/index.html?entry=button
```

Die Abbildung entfernt das Versionssegment aus dem Pfad und setzt es im Artefaktpfad wieder ein. Deshalb muss die `renderUrl` die exakte Version als eigenes Segment enthalten. Der Iframe-Host löst relative URLs gegen die aktuelle Seite auf; `exampleRenderUrl` darf also relativ sein.

Nur Pakete mit `static` werden umgeschrieben. Pakete ohne `static` behalten ihre registrierte URL und bleiben externe Iframes.

## 5. Ein neues Beispiel-Paket hinzufügen

1. **Quelle anlegen:** `examples/<name>/` mit App, `package.json`, `package-lock.json` und `Dockerfile`.
2. **Web-Root bauen:** Dockerfile kopiert das Ergebnis nach `/usr/share/nginx/html`; `ARG ARVE_EXAMPLE_BASE` deklarieren und im Build verwenden, falls das Framework einen Basispfad braucht.
3. **`.dockerignore` anlegen:** `node_modules`, `dist`, `.git`.
4. **Manifest ergänzen:** `static.image` (oder `static.directory`) und `static.root` eintragen. Die Einträge mit `renderUrl` bleiben unverändert.
5. **Artefakt bauen:** `ARVE_BASE_PATH=<präfix> npm run build:examples`.
6. **Export prüfen:** `npm run build:static`, `npm run check:static`, Vorschau im Browser.
7. **Browser-Abnahme:** Iframe lädt, `ready`-Handshake erfolgt, Höhe wird übernommen, keine Textalternative.
8. **Committen:** Manifest, Dockerfile, `.dockerignore` und ggf. die Basis-Pfad-Anpassung. Der CI baut das Image; es werden keine Build-Artefakte eingecheckt.

Für ein reines HTML-Paket ohne Build genügt:

```json
"static": {
  "directory": "examples/pure-html/dist"
}
```

## 6. GitHub Pages und CI

`ubuntu-latest` bringt Docker mit. Der Pages-Workflow ruft `npm run build:static` auf; darin läuft `build:examples`. Es ist kein lokaler Dienst und kein separater Deploy-Schritt nötig.

- Der Basispfad kommt aus `ARVE_BASE_PATH` (Pages: `/arve`).
- Der erste Lauf baut das Image vollständig; danach greifen Docker-Layer-Caches.
- Die extrahierten Dateien landen im Pages-Artefakt und werden same-origin ausgeliefert.
- `frame-ancestors`/CSP-Header aus dem nginx-Template gehen beim reinen Datei-Export verloren. GitHub Pages kann keine eigenen Header setzen. Same-origin funktioniert ohne diese Header; für eine externe Beispiel-Origin braucht es einen Host mit Headern.

## 7. Dynamische Arve-Installation (CMS + DB)

Auch der laufende CMS-Container kann dieselben vorab gebauten Artefakte nutzen. Dann braucht die Installation **keine separaten Beispiel-Container**.

### 7.1 Artefakte für den öffentlichen Basispfad bauen

Der Basispfad muss zur späteren URL passen:

```sh
# Arve läuft an der Wurzel: Beispiele unter /examples/...
ARVE_BASE_PATH='' npm run build:examples

# Arve läuft unter /arve: Beispiele unter /arve/examples/...
ARVE_BASE_PATH=/arve npm run build:examples
```

Ergebnis: `.runtime/examples/<paket-id>/<version>/`.

Ein normaler Arve-`docker build` kann diese Artefakte **nicht** selbst erzeugen: `build:examples` ruft `docker build` auf, und im Docker-Build steht kein Docker-Daemon zur Verfügung. Die Artefakte entstehen deshalb in CI oder einem separaten Build-Schritt und werden danach in den Container gemountet oder kopiert.

### 7.2 Manifeste registrieren und Artefakte separat ausliefern

Die Produktions-Compose-Datei startet keine Beispiel-Container. Mit dem Override
werden die Manifeste in Arve und die fertigen Dateien in einen getrennten nginx-Static-Host read-only gemountet:

```sh
docker compose --env-file .env.docker \
  -f compose.production.yaml \
  -f compose.static-examples.yaml \
  up -d --build --wait
```

Der Override setzt:

```yaml
ARVE_EXTENSION_PACKAGES: /extension-packages
ARVE_EXAMPLE_PUBLIC_BASE: http://127.0.0.1:3024/examples
# Host-Mounts:
# ./extension-packages      → /extension-packages
# ./.runtime/examples       → Static-Host: /usr/share/nginx/html/examples
```

`ARVE_EXAMPLE_PUBLIC_BASE` ist der öffentliche Basispfad **ohne** Paket-ID. Arve
schreibt für jedes Paket mit `static` die Render-URL um:

```text
Manifest:  http://127.0.0.1:3022/1.0.0/index.html?entry=button
Live:      http://127.0.0.1:3024/examples/dev.arve.shadcn-examples/1.0.0/index.html?entry=button
```

Die Beispiele liegen auf einer getrennten Origin. Lokal trennt Port 3024 sie vom CMS auf Port 3010. In Produktion braucht der Static-Host eine eigene HTTPS-Origin; sein `frame-ancestors` erlaubt die Arve-Origin. Kein Beispielcode wird in die öffentliche Ablage des CMS gemountet. Die Browser-Hosts erzeugen erst nach der Origin-Prüfung ein iframe.

### 7.3 Bestehende Container-Installation umstellen

1. `ARVE_BASE_PATH='' npm run build:examples` ausführen (bzw. `/arve`, wenn Arve unter einem Unterpfad läuft).
2. `compose.static-examples.yaml` zusätzlich zur Produktions-Compose verwenden.
3. Die bisherigen Beispiel-Container aus dem Produktions-Stack entfernen oder stoppen.
4. Prüfen:
   ```sh
   curl -I https://examples.firma.example/examples/dev.arve.shadcn-examples/1.0.0/index.html?entry=button
   curl -I https://examples.firma.example/examples/dev.arve.bootstrap-examples/1.0.0/index.html?entry=button
   ```
5. Im Browser eine Komponentenseite öffnen und prüfen, ob das iframe lädt und die Höhe übernimmt.

### 7.4 Separater Static-Host statt Mount

Ein vorhandener Static-Host oder CDN kann den zusätzlichen nginx-Service ersetzen. Die Artefakte bleiben dort von der CMS-Origin getrennt:

```sh
ARVE_EXAMPLE_PUBLIC_BASE=https://examples.firma.example
```

Dann muss der Static-Host die Artefakte unter
`https://examples.firma.example/<paket-id>/<version>/...` ausliefern und die
Arve-Origin als Rahmen erlauben (`frame-ancestors`). Beispiel für nginx:

```nginx
server {
  server_name examples.firma.example;
  root /srv/arve-static;
  add_header Content-Security-Policy "frame-ancestors https://arve.firma.example" always;
  add_header X-Content-Type-Options "nosniff" always;
  location / { try_files $uri $uri/ =404; }
}
```

### 7.5 Grenzen

- Nur Pakete mit `static` werden umgeschrieben. Pakete ohne `static` bleiben
  externe Iframes und brauchen weiterhin einen erreichbaren Dienst.
- `ARVE_EXAMPLE_PUBLIC_BASE` verlangt eine absolute HTTPS-Basis. HTTP ist nur für localhost erlaubt. Root-relative Basen sind im CMS nicht zulässig. Auch absolute URLs auf der CMS-Origin werden vom Browser-Host gesperrt.
- Der Basispfad beim Bauen (`ARVE_BASE_PATH`) und der öffentliche Basispfad
  (`ARVE_EXAMPLE_PUBLIC_BASE`) müssen zusammenpassen. Sonst zeigen die
  Asset-URLs im Artefakt auf den falschen Pfad.
- Die Artefakte sind unveränderlich pro Paketversion. Eine neue Version braucht
  einen neuen Build und einen neuen Mount.

## 8. Fehlersuche

| Symptom | Ursache | Lösung |
| --- | --- | --- |
| Iframe bleibt leer, aber Datei ist 200 | `loading="lazy"` und Bereich noch nicht im Viewport | Zur Beispielsektion scrollen; im Browser prüfen |
| 404 für JS/CSS | Asset-Pfad ist absolut und ignoriert den Basispfad | Vite `base`/`ARVE_EXAMPLE_BASE` oder relative Pfade verwenden |
| Version doppelt im Pfad | `renderUrl` enthält die Version nicht als eigenes Segment | `.../<version>/index.html` sicherstellen |
| `docker cp` findet den Root nicht | Falscher `static.root` | Pfad im Image prüfen (`docker create` + `docker cp`) |
| Alter Stand erscheint | Docker-Layer-Cache oder Browser-Cache | `docker build --no-cache`, Preview neu starten |
| `check:static` meldet lokale Iframe-Origin | Paket hat `static`, wird aber nicht umgeschrieben | Manifest/`renderUrl` und `snapshot-data` prüfen |
| `nonStaticLocalFrames > 0` | Paket ohne `static` | Bewusst extern lassen oder `static` ergänzen |

## 9. Referenzen

- [Externe Beispiele: URL-Embed und Paketblock](external-examples.md)
- [`scripts/build-example-artifacts.mjs`](../../scripts/build-example-artifacts.mjs)
- [`scripts/export-static-assets.ts`](../../scripts/export-static-assets.ts)
- [`scripts/check-static-site.ts`](../../scripts/check-static-site.ts)
- [`compose.static-examples.yaml`](../../compose.static-examples.yaml)
- [`src/modules/static-example-url.ts`](../../src/modules/static-example-url.ts)
- [`examples/shadcn-examples`](../../examples/shadcn-examples)
- [`examples/bootstrap-examples`](../../examples/bootstrap-examples)

Die Same-Origin-Ausnahme gilt ausschliesslich für den mit `NEXT_PUBLIC_ARVE_STATIC=1` gebauten, öffentlichen Export ohne Admin, Datenbank und Sitzung. Solche Artefakte dürfen später nicht unter einer CMS-Origin bereitgestellt werden.
