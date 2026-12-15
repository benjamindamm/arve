# Externe Beispiele: URL-Embed und Paketblock

Für beide Wege gilt die [Regel für eingebettete Beispiele](canonical-page-structure.md#eingebettete-beispiele). Zeige Varianten ohne Ansichtsumschalter direkt im Lesefluss.

Es gibt zwei Wege:

- **URL-Embed (Default):** eine bestehende HTTPS-Seite einbetten. Die Quelle braucht keinen Adapter; der Admin pflegt die erlaubten Origins.
- **Paketblock (erweitert):** Manifest, exakte Version, begrenzte Props und Protokoll-Adapter. Für Teams, die diese tiefe Integration bewusst wollen.

## URL-Embed (Default)

Ein `externalEmbed`-Block speichert URL, Titel, Höhe und Textalternative. Die URL wird beim Speichern **und** Rendern geprüft: HTTPS, Origin in der admin-gepflegten Allowlist, nicht in der Sperrliste.

Die Allowlist liegt unter **Erweiterungen → Erlaubte Beispiel-Origins**. Erlaubt sind exakte Origins wie `https://storybook.firma.ch`, keine Wildcards, Pfade oder Zugangsdaten. `http://localhost`/`http://127.0.0.1` sind nur für lokale Entwicklung gedacht. Die bestehende Sperrliste **Gesperrte Origins** bleibt als Not-Aus.

Storybook lässt sich direkt über die vorhandene `iframe.html?id=…`-URL einbetten, sofern die Storybook-Origin Arve als Rahmen erlaubt. Es ist kein Storybook-Addon und kein Manifest nötig.

Unter **Quellen und Beispiele** zeigt der Editor die Live-Vorschauen der URL-Embeds. Dieselbe Vorschau steht beim Bearbeiten des Bausteins unter **Inhalt** zur Verfügung. Änderungen an der URL, am Titel oder an der Textalternative sind vor dem Speichern sichtbar. Der **beratende Framing-Check** prüft `X-Frame-Options` und `frame-ancestors`. Der Browser setzt die Framing-Regeln der Quelle durch. Die Textalternative und der Link zum separaten Tab bleiben sichtbar.

## Paketblock (erweitert)

Ein Paket liegt unter `<paket-id>/<version>/manifest.json`, standardmässig unter `extension-packages/`. Zusätzliche, vom Deployment kontrollierte Verzeichnisse können über `ARVE_EXTENSION_PACKAGES` (doppelpunktgetrennt) gemountet werden.

Das Manifest enthält:

- stabile Paket-ID und exakte Version,
- `arveApi.moduleApiVersion`,
- Framework und optionale Bibliothek,
- höchstens 100 Einträge mit stabiler ID, Titel, `propsSchemaVersion`, begrenztem Props-Schema und HTTPS-`renderUrl`,
- optional `static` mit genau einer Quelle: `image` (Build-Kontext mit Dockerfile) oder `directory` (fertiger Web-Root), plus `root` im Container (Standard `/usr/share/nginx/html`).

`image`/`directory` sind relative Pfade innerhalb des Repositories; `root` ist ein absoluter Container-Pfad. Der Paket-Build erhält `ARVE_EXAMPLE_BASE` (z. B. `/arve/examples/<id>/<version>/`) und muss seine Assets relativ dazu ausliefern. Das ist die einzige frameworkübergreifende Vorgabe; Arve kennt weder Vite noch Bootstrap.

Die Aufnahme ist schreibgeschützt. Es gibt keine npm-Laufzeitinstallation, keine CMS-Codeuploads und keine Ausführung von Serverbeiträgen.

## Paket im CMS auswählen

Auf einer Seite mit dem Block **Externes Beispiel** Paket/Version und Eintrag über den Picker wählen. Der Picker schreibt die technische Bindung und die Schema-Version; Render-URLs werden nicht in den Inhalt übernommen. Props werden als JSON eingegeben und serverseitig gegen das gepinnte Schema geprüft. Die Textalternative ist Pflicht.

Der Editor zeigt eine **Live-Vorschau** mit den Entwurfs-Props im selben isolierten Host wie das Portal. Die Bindung wird serverseitig gegen die registrierten Pakete aufgelöst; der Editor kann keine freie URL einschleusen. Bei gesperrter Origin, fehlendem Paket oder Ladefehler erscheint die gespeicherte Alternative. Die Vorschau ist nicht öffentlich und schreibt keine Daten.

## Host und Sandbox

Im CMS muss die Beispiel-Origin von der Arve-Origin verschieden sein; root-relative Live-Basen sind nicht zulässig. Die Browser-Hosts starten vor dieser Prüfung keinen Frame. Der Host rendert nur über die registrierte Render-URL, in einem separaten iframe mit `allow-scripts allow-same-origin`, ohne Popups, Top-Level-Navigation oder Downloads. `ready`, `init` und `height` werden mit Origin-, Source-, Instanz- und Schema-Prüfung verarbeitet. Der Frame wiederholt `ready`, bis `init` ankommt; ein schneller lokaler Ladevorgang darf den einmaligen Handshake nicht verlieren. Bei deaktiviertem Modul, gesperrter Origin, Timeout oder Fehler bleibt die gespeicherte Textalternative lesbar.

### Tastaturfokus in hohen Beispielen

Nach `init` kann ein registriertes Paket mit Protokollversion 1 bei einem Fokuswechsel und nach einer Grössenänderung die sichtbare Position des Ziels melden. Ein älterer Host ignoriert die zusätzliche Nachricht. Ein bisheriges Beispiel sendet weiterhin nur `ready` und `height`.

```js
parent.postMessage({protocol: 'arve-extension', version: 1, type: 'focus', instanceId, top, bottom}, hostOrigin)
```

`top` und `bottom` sind ganze CSS-Pixel im Sichtfenster des Frames. Runde die Oberkante nach unten und die Unterkante nach oben. Übertrage ausschliesslich diese Geometrie zusammen mit dem Protokollkopf und der zugewiesenen Instanzkennung. Sende an die bei `init` bestätigte Origin. Feldinhalt, Beschriftung und Auswahl bleiben im Frame.

Arve beachtet das Intervall nur bei passender Quelle und Origin, bestätigter Instanz und tatsächlichem Fokus im eingebetteten Beispiel. Es gilt `0 ≤ top < bottom ≤ Framehöhe`. Der Paketblock verschiebt die umgebende Ansicht gerade so weit, dass Bedienelement und Fokusring wieder sichtbar sind. Das einfache URL-Embed ignoriert Positionsmeldungen.

Bei einer Liste mit `aria-activedescendant` zählt der markierte Treffer. Ermittle seine Position bei jedem Wechsel und nach dem Einblenden nochmals. Wenn die ganze Liste oder der Dialog Platz hat, kann Arve den Zusammenhang zeigen. Dafür kann das Paket die beiden zusätzlichen Koordinaten `panelTop` und `panelBottom` mitsenden. Sie müssen das Ziel einschliessen und im Frame liegen. Reicht der Platz im umgebenden Fenster nicht, bleibt der markierte Treffer massgebend.

Für die Prüfung den noch sichtbaren Auslöser ins untere Viertel des Fensters scrollen. Mit Enter öffnen, mit Tab zu den letzten Aktionen gehen, mit Escape schliessen. Wiederhole den Weg in einem kurzen Fenster und auf schmaler Fläche. Die letzte Aktion und der zurückkehrende Fokus müssen lesbar sein. Ein zweites Beispiel im Hintergrund darf den Ausschnitt nicht verschieben.

## Referenzimplementierung

`examples/shadcn-examples` ist ein separater React-Build mit der Standard-shadcn-Bibliothek: 69 Komponenten, ein Eintrag je Handbuchseite. Er spricht das Protokoll vollständig, prüft `init` nur vom Elternfenster, adressiert `height` an die aus `init` übernommene Host-Origin, wiederholt `ready`, bis der Host antwortet, und meldet die Inhaltshöhe nach jedem `init` erneut.

```sh
docker compose -f compose.examples.yaml up --build
```

Der Container dient unter `http://127.0.0.1:3022` (nur Referenz, nicht Teil des Arve-Produktionsdeployments). Das Manifest liegt unter `extension-packages/dev.arve.shadcn-examples/1.0.0/manifest.json` (69 Einträge, maximal 100 sind erlaubt) und wird beim Start der Anwendung read-only eingelesen. Für die statische Ausgabe deklariert es `static.image`; der Build extrahiert den nginx-Webroot und liefert ihn same-origin unter `/examples/dev.arve.shadcn-examples/1.0.0/` aus.

Für das zweite Referenzsystem liefert `examples/bootstrap-examples` 30 Beispiele aus Bootstrap 5.3.9 auf `http://127.0.0.1:3023`. Das Manifest `dev.arve.bootstrap-examples@1.0.0` nutzt dasselbe Protokoll; die Assets werden offline gebündelt und nicht von einem CDN geladen. Alle Einträge teilen sich eine Render-Seite mit `?entry=<komponente>`; die exakte Version bleibt ein Pfadsegment. Auch Bootstrap deklariert `static.image` und wird ohne laufenden Container unter `/examples/dev.arve.bootstrap-examples/1.0.0/` ausgeliefert. Lokale HTTP-Origins sind ausschliesslich für Entwicklung erlaubt; im Zielumfeld gilt HTTPS, und der Betreiber ersetzt Manifest-URLs und `frame-ancestors` durch die eigene Beispiel-Origin.

## Beispiel-Origin absichern

Die Beispiel-Origin muss die Arve-Origin als Rahmen erlauben. Das geht **nur über HTTP-Header**, nicht über ein Meta-Tag. Der Generator liest die registrierten Pakete plus die angegebenen URL-Origins und gibt die Header pro Beispiel-Origin sowie die Host-`frame-src`-Direktive aus:

```sh
npm run extension:csp -- --origin https://arve.example.com \
  --allowed-origin https://storybook.firma.ch
```

Mehrere Arve-Origins sind wiederholbar oder über `ARVE_PUBLIC_ORIGINS` (Komma/Leerzeichen) möglich; URL-Origins über `--allowed-origin` oder `ARVE_ALLOWED_ORIGINS`. Die Ausgabe enthält:

- `examples[].headers['Content-Security-Policy']` mit explizitem `frame-ancestors` (kein `*`),
- `X-Content-Type-Options`, `Referrer-Policy` und eine restriktive `Permissions-Policy`,
- `host.directive`/`host.value` als `frame-src`-Direktive für die Arve-Deployment-Policy.

Die Header müssen auf der Beispiel-Origin gesetzt werden; Arve kann fremde Antwortheader nicht setzen. Die Host-`frame-src`-Direktive wird in die bestehende Arve-CSP eingefügt, nicht als vollständige Policy verwendet. Beispiel-Origins müssen HTTPS sein; `http://localhost` ist nur für lokale Entwicklung erlaubt.

## Statische Beispiel-Artefakte

Die vollständige Schritt-für-Schritt-Anleitung für neue Pakete, Dockerfile-Vorgaben, Basispfade und Fehlersuche steht in [Statische Beispiel-Container ausliefern](static-example-artifacts.md).

`npm run build:static` baut für jedes Paket mit `static` ein Artefakt:

- `image`: `docker build` mit `ARVE_EXAMPLE_BASE`, dann `docker create` + `docker cp` aus `static.root`. Der Container startet nicht.
- `directory`: der fertige Web-Root wird direkt übernommen.

Die Bytes landen unter `.runtime/examples/<id>/<version>/` und werden als `examples/<id>/<version>/…` in die statische Ausgabe kopiert. Statisch wird die `renderUrl` auf `${BASE_PATH}/examples/<id>/<version>/…` abgebildet. Im dynamischen CMS-Betrieb bleibt sie unverändert, sofern `ARVE_EXAMPLE_PUBLIC_BASE` nicht gesetzt ist; mit diesem Wert werden Pakete mit `static` auf die vorab gebauten Dateien umgeschrieben (siehe [Dynamische Arve-Installation](static-example-artifacts.md)). Damit funktionieren Docker-Compose, CMS und GitHub Pages mit demselben Paketinhalt. Voraussetzung ist Docker für `image`-Pakete; `npm run build:examples` baut die Artefakte einzeln.

`check:static` lehnt jede lokale `127.0.0.1`/`localhost`-Iframe-Quelle ab, sobald das Paket ein statisches Artefakt deklariert, und prüft, dass die Zieldatei im Export existiert. Pakete ohne `static` bleiben als bewusste externe Ausnahme zulässig.

## Statische Ausgabe

`npm run static:capture` löst beide Blocktypen beim Export auf und pinnt das Ergebnis im Snapshot (`embedState`, `exampleState`, `exampleRenderUrl`). Der statische Build liest nur den Snapshot: kein Datenbankzugriff, kein Live-Rückgriff. Eine Änderung an der Allowlist, Sperrliste oder den installierten Paketen wirkt deshalb live sofort, statisch erst nach **erneutem Capture und Build**. Der statische Build muss neu erzeugt werden, damit die Alternative erscheint.

## Versionierung und Aufbewahrung

- Ein URL-Embed pinnt die gespeicherte URL, nicht eine Paketversion. Änderungen an der Quelle ändern das Beispiel; die Textalternative bleibt.
- Eine Paketversion ist unveränderlich. Änderungen erzeugen eine **neue** Version; bestehende Seiten bleiben auf ihrer exakten Version.
- Es gibt keinen stillen Fallback auf „latest“ oder eine andere Version. Fehlt die gepinnte Version, bleibt die gespeicherte Textalternative sichtbar.
- Beispiel-Assets und Hosting liegen beim Paketbetreiber. Für veröffentlichte Seiten muss die gepinnte Version mindestens so lange verfügbar bleiben wie die Seite; die Design-Vorgabe nennt zwölf Monate als Minimum.
- `npm run check:extension-retention:db` prüft alle veröffentlichten `extensionExample`-Bindungen gegen die installierten Pakete. Fehlende oder inkompatible Bindungen werden mit Seite und Bindung gemeldet; der Befehl ist read-only.
- Der Manifest-Hash belegt die Integrität der Paketdateien, **nicht** die Integrität des gerenderten iframes. Isolation und Header (`frame-ancestors`, CSP, Sandbox) sind die massgeblichen Schutzmechanismen.

## Grenzen

- Ein Manifest-Hash ist keine iframe-Integritätsprüfung.
- Fehlende oder inkompatible Versionen führen zur Alternative, nie zu einer stillen anderen Version.
- Aufbewahrung und Hosting der Beispiel-Assets liegen beim Paketbetreiber.
- Overlays, native Plattformen und Authentifizierungsflüsse brauchen eine eigene Prüfung.

Paketbeispiele werden verzögert geladen. Die Handshake-Frist beginnt erst, wenn das Beispiel sichtbar wird; eine bereits vorher eingegangene Bereitschaftsmeldung verhindert einen späteren Fehlalarm.
