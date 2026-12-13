# Accordion · Fragen vor dem Kursbesuch

Mit `node examples/shadcn-accordion/build.mjs` aus dem Arve-Arbeitsbaum erzeugen. Das Paket verwendet den gebundenen shadcn-Registry-Quellstand aus dem versionierten UI-Contracts-Export, Base UI 1.9.0, das zugehörige Layout und Inter. Der Build setzt die beiden Symbolplatzhalter und die CSS-Klassen zusammen. Die Kursinhalte und das Umschalten der Varianten liegen in der Probe.

Das [Manifest](../../extension-packages/dev.arve.shadcn-accordion/1.0.0/manifest.json) bindet den Eintrag `accordion`. Den Inhalt von `site-1.0.0` am Beispielhost unter `/shadcn-accordion/1.0.0/` bereitstellen. Das lokale CMS lädt das Manifest aus seinem gemounteten Paketverzeichnis. Neue Fassungen erhalten eine neue Version.

## Redaktionelle Abnahme

- Beim Start ist die Materialliste offen. Mit Tab zur Anreise und Enter öffnet beide Antworten. Mit Tab und Leertaste öffnet auch die Abmeldung.
- «Abmeldung deaktivieren» schliesst und sperrt die dritte Antwort. Nach dem Entsperren ist sie wieder erreichbar.
- Bei «Einzeln» bleibt die zuletzt geöffnete Antwort sichtbar. Eine andere Frage ersetzt sie. Dieselbe Frage schliesst die letzte Antwort.
- Bei 320 und 640 Pixeln die längsten Texte prüfen. In der Arve-Einbettung muss die Höhe allen drei Antworten folgen.
