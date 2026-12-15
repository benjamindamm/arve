# Arve auf GitHub Pages

Die [öffentliche Website](https://benjamindamm.github.io/arve/) öffnet die Arve-Startseite. Über **Design-Systeme öffnen** gelangst du ins Handbuch auf Basis von Storybook. **⋯ → Suchen** durchsucht alle veröffentlichten Handbücher. Du kannst die shadcn-Dokumentation und das Arve-Handbuch durchsuchen, zu einzelnen Abschnitten springen und die Beispiele in Storybook ausprobieren. **⋯ → In Storybook öffnen** zeigt die aktuelle Systemseite in der nativen Oberfläche.

GitHub Pages liefert ausschliesslich Dateien aus. Die [Studio-Anleitung](../arve-handbuch/studio.md) ist öffentlich. Zum Bearbeiten, Vergleichen und Freigeben braucht das Team eine eigene [Studio-Installation](../../storybook/studio/README.md). Der öffentliche Build enthält keinen Studio-Dienst, keine Redaktion und keinen schreibenden API-Zugang.

## Welche Quellen veröffentlicht werden

| Teil der Website | Quelle | Einstieg relativ zur Website |
| --- | --- | --- |
| Startseite, Portal und Produkthandbuch | [Startseite](../../storybook/portal/Home.jsx) und [Markdown-Anleitungen](../arve-handbuch/) | `./` und `?path=/handbuch` |
| Nativer Storybook-Host mit Composition | [Host](../../storybook/host/) | `storybook/` |
| shadcn mit 116 Docs und 144 Stories | [Markdown und YAML](../../storybook/systems/shadcn/content/) und Beispielpakete | `bibliotheken/shadcn/` |
| Bisherige HTML-Seiten, Downloads und statisches MCP | [Veröffentlichter Snapshot](../../scripts/content/handbook-snapshot.json) mit 119 shadcn-Seiten einschliesslich drei Weiterleitungen | `klassisch.html`, `systems/shadcn/` und `arve-data/current.json` |

Das Portal liest die Markdown-Dateien. Der statische [MCP-Client](../../packages/arve-mcp/README.md) verwendet weiterhin den veröffentlichten Snapshot. Eine Markdown-Änderung aktualisiert die MCP-Daten **nicht automatisch**. Wer beide Ausgaben ändern möchte, prüft auch den Snapshot und seine Ressourcen. Der Pages-Build liest keine laufende Datenbank und exportiert keine lokalen Arbeitskopien. Ein kundeneigener Export gehört ausserhalb dieses öffentlichen Repositorys.

Die öffentliche Demo verwendet das Arve-Logo und den Schriftzug Arve. Damit keine Firmenmarke in die Demo gelangt, bricht `build:pages` bei gesetztem `ARVE_BRAND_FILE` ab. Für ein eigenes Portal gibt es die [Anleitung für Firmenlogo und Schriftzug](../../storybook/README.md#firmenlogo-und-schriftzug-ersetzen).

## Portal allein bauen

Ab dem Projektstamm mit Node.js ab 22.18 und npm ausführen.

```sh
cd storybook
npm ci
npm run build:pages
npx playwright install chromium --only-shell
npm run check:pages
```

In `storybook/dist/pages/` liegen Portal, Host, Bibliothek und Direktlinks. Der Browser-Test bildet die öffentliche HTTPS-Adresse mit lokalen Dateien nach. Auf einem System mit installiertem Chromium kann `CHROMIUM_PATH` auf dessen ausführbare Datei verweisen. Für die laufende lokale Vorschau eignet sich [`npm run preview:arve`](../../storybook/README.md#arve-portal-und-eigenes-handbuch).

Standardziel ist `https://benjamindamm.github.io/arve/`. Für eine andere öffentliche Basisadresse vor Build und Prüfung `ARVE_PAGES_URL` setzen. Die absolute Adresse der Bibliothek ist Teil der Composition-Konfiguration. Bei einem Umzug neu bauen.

## Vollständige Ausgabe mit bisherigen Links und MCP

Für den vollständigen Build werden zusätzlich die Root-Abhängigkeiten und Docker für die [statischen Beispielpakete](../contracts/static-example-artifacts.md) benötigt. Im Projektstamm beginnen.

```sh
export ARVE_PUBLIC_ORIGINS=https://benjamindamm.github.io
export ARVE_BASE_PATH=/arve
export ARVE_PAGES_URL="${ARVE_PUBLIC_ORIGINS}${ARVE_BASE_PATH}/"
npm ci
npm run build:static
npm run check:static
npm run check:mcp:static
cd storybook
npm ci
npm test
npm run build:pages -- --with-legacy
npx playwright install chromium --only-shell
npm run check:pages -- --with-legacy
```

Der erste Build legt den bisherigen Export unter `.runtime/static-site/out/` ab. Der [Pages-Build](../../storybook/scripts/pages.mjs) fügt ihn der Website in `storybook/dist/pages/` hinzu. Überlappende Dateien führen zum Abbruch. Für die öffentliche Referenz sind nur shadcn und das Produkthandbuch vorgesehen. Der Build lehnt Studio-Arbeitsstände auch mit einem eingetragenen Freigabeverweis ab. Private Freigabenachweise liegen ausserhalb des öffentlichen Builds.

### Bestehende Adressen

- Ein [Direktlink zu Button](https://benjamindamm.github.io/arve/systems/shadcn/components/button/#keyboard) öffnet die passende Dokumentation und fokussiert den Abschnitt „Tastatur“. Die 136 Systempfade einschliesslich Aliasen und 33 Handbuchpfade erhalten ein Ziel im Portal.
- Bei bisherigen HTML-Seiten mit Filtern oder unbekannten Sprungzielen bleibt die vorhandene Darstellung erreichbar. Für Leser ohne JavaScript bleibt deren HTML erhalten. Die Sprungziele [Arbeitswege](https://benjamindamm.github.io/arve/#workflows), [Mit KI arbeiten](https://benjamindamm.github.io/arve/#mcp) und [Systeme](https://benjamindamm.github.io/arve/#systeme) liegen direkt auf der neuen Startseite. Die [bisherige Startseite](https://benjamindamm.github.io/arve/klassisch.html) bleibt separat erreichbar.
- Vorhandene Contract-Dateien, Medien und Fachseiten ohne Entsprechung im Portal behalten ihre Adressen. Die entfernte Bootstrap-Referenz entfällt auch im MCP-Bestand.
- Das [MCP-Manifest](https://benjamindamm.github.io/arve/arve-data/current.json) verweist auf die aktuelle Ausgabe. Nach einem Wechsel den Agenten neu verbinden, falls er noch Dateien aus einer früheren Ausgabe anfordert. Die Website stellt keinen `/mcp`-Server bereit.

## Veröffentlichen und prüfen

Unter **Settings → Pages → Source** muss **GitHub Actions** ausgewählt sein. Ein Push auf `main` startet den [Workflow](../../.github/workflows/pages.yml). Er lässt sich unter Actions auch für `main` manuell starten. Der Workflow übernimmt Origin und Basispfad aus den Pages-Einstellungen und veröffentlicht nur die geprüfte Gesamtausgabe.

`check:static` prüft Verweise und Ressourcenhashes. `check:mcp:static` vergleicht den MCP-Client mit dem veröffentlichten Bestand. [`check:pages`](../../storybook/tests/github-pages.mjs) prüft die Direktlinkziele und die unveränderte Übernahme der bisherigen Dateien. Chromium prüft unter anderem Suche, Abschnittssprung, native Oberfläche, die Aktion „PDF vorbereiten“, den Wechsel zwischen Controls und Actions und die Studio-Anleitung bei 320 Pixel Breite. Für den Online-Test nach dem Deployment im Ordner `storybook/` mit demselben Build `npm run check:pages -- --with-legacy --live` ausführen.
