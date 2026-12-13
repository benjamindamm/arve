> Archiv der ersten Entwürfe. Die 68 aktiven Live-Proben verwenden inzwischen die [Registry-Quellen im shadcn-Beispielcontainer](../shadcn-examples/registry/README.md). Die statischen Vergleichsgruppen bleiben als Eingabe für den Build erhalten.

# shadcn-Komponenten im Redaktionsvergleich

Die 68 Entwürfe ergänzen den separat gepflegten [Accordion-Piloten](../shadcn-accordion). Die Texte, Alternativen und Paketbindungen der Entwürfe liegen im CMS. Der Build liest den veröffentlichten Snapshot für die Komponentenliste, Beispieltitel und die Contract-Revision. Er schreibt keine Seiten und verändert keinen Seed.

## Aufbau

- Die Einstiege in `forms.jsx`, `data.jsx`, `display.jsx`, `layers.jsx` und `navigation.jsx` zeigen die jeweilige Entscheidung aus dem [Inventar](../../openspec/changes/restore-handbook-presentations/examples.md). Die lokalen React-Proben kombinieren Base UI, native Elemente und eigene Darstellungen. Aktionen wie Speichern und Hochladen verändern nur den Zustand der Probe. Die Kopieraktion verwendet, falls erlaubt, die Zwischenablage.
- `build.mjs` rendert die vorhandenen Varianten und Zustände aus [ComponentComparisons](../../src/docs/component-comparisons.tsx) als aufklappbare, feste Ansichten. Diese bewahren auch Vergleiche, die eine einzelne Bedienprobe nicht zeigen kann. Der interne Sprung zu den Contract-Quellen ist im externen Beispiel ausgelassen. Die Quellen bleiben auf der Handbuchseite.
- Die HTML-Einstiege, Schriften, Styles, Skripte und Lizenzhinweise liegen in `site-1.0.0`. Das [Manifest](../../extension-packages/dev.arve.shadcn-handbook/1.0.0/manifest.json) ordnet jeder Komponente eine eigene URL zu. Das Paket verwendet das vorhandene Arve-Protokoll zur Anpassung der Rahmenhöhe.

## Reproduktion

Im Arve-Arbeitsverzeichnis mit installierten Projektabhängigkeiten ausführen. Der Browsertest braucht zusätzlich ein auflösbares Playwright-Modul und Chromium. Optional bezeichnet `CHROMIUM_PATH` die ausführbare Datei.

```sh
node examples/shadcn-handbook/build.mjs
node examples/shadcn-handbook/check.cjs
node --import tsx --test src/modules/extension-validation.test.ts src/modules/example-resolution.test.ts
```

Einzelne Proben lassen sich als Argumente angeben, etwa `node examples/shadcn-handbook/check.cjs calendar date-picker`. Der Test prüft beide Breiten 540 und 290 CSS-Pixel, die ausgeklappten Vergleiche bei 290 Pixeln und je einen inhaltlichen oder interaktiven Fall pro Seite. Der eigenständige Test ersetzt die Prüfung im eingebetteten Redaktionsvergleich und die Prüfung mit assistiver Technik nicht.

## Redaktion und Auslieferung

Die lokale Redaktion lädt die Dateien unter `/shadcn-handbook/1.0.0/` über den Beispielhost auf Port 3031. Die Manifest-URLs gelten für diese lokale Umgebung. Bei einem Umzug müssen der Beispielhost erreichbar und die Einbettungsrechte passend konfiguriert sein. Änderungen nach Abnahme unter einer neuen Paketversion und URL bereitstellen, damit die Redaktion verschiedene Fassungen vergleichen kann.

Die [gefilterte Liste](http://arve-cms:3010/redaktion/aenderungen?stand=Ge%C3%A4ndert&system=shadcn&suche=Komponenten) enthält auch Accordion. In «Nebeneinander» den Abschnitt «Beispiel» auf beiden Seiten prüfen. Die Warnung zum früheren Paket `dev.arve.shadcn-examples` betrifft die Veröffentlichung. Eine Freigabe, der Seed-Abgleich und ein Nachweis der vollständigen Contract-Konformität sind offen.

Die [Prüfliste](review.md) verlinkt jede Vergleichsansicht mit der Anzahl der zugehörigen Varianten- und Zustandsgruppen.
