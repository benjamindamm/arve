# Bewegung im Handbuch

Der Entwurf der Seite 16 trennt drei wiederverwendbare Darstellungen vom konkreten shadcn-Beispiel. Er ersetzt den alten Einzelablauf mit Standbildern durch den synchronen Vergleich mit sichtbaren Start- und Zielmarken. Die Einzelstudie bleibt in der veröffentlichten Fassung. Die Redaktion entscheidet bei der Abnahme über diese Kürzung.

## Daten

Das Paket dev.arve.motion-lab in Version 1.0.0 liest die Props aus dem jeweiligen CMS-Block. Die Einträge roles, duration und curves verwenden zwei bis zehn Datensätze in der Reihenfolge item01 bis item10. Die Rollen enthalten Beschriftung, Anfang, Ergebnis, Bedeutung und reduzierte Alternative. Die zeitlichen Proben verwenden Millisekunden und zwei Kontrollpunkte einer kubischen Bézierkurve. Beim Vergleich der Dauer den Verlauf gleich halten, beim Vergleich der Kurven die Dauer. Die Zeitlupe verändert nur die Wiedergabe. Die Angaben der Beispielseite sind Studienwerte.

Das getrennte Paket dev.arve.shadcn-contact verwendet Collapsible, Button und Checkbox aus der gebundenen Registry. Die Props duration und offset stehen für Millisekunden und rem. Die Betriebssystempräferenz hat Vorrang vor der lokalen Wahl.

## Lokal prüfen

Im Arve-Arbeitsverzeichnis mit den installierten Beispielabhängigkeiten ausführen. Die Compose-Erweiterung bedient die bestehenden Vergleichsproben und beide Pakete auf Port 3022. Die Manifeste müssen der CMS-Instanz über ihr Paketverzeichnis vorliegen.

```sh
npm --prefix examples/shadcn-examples run build:comparisons
npm --prefix examples/shadcn-examples run build:motion
docker compose -f compose.examples.yaml -f compose.shadcn-registry.yaml up -d --build shadcn-examples
node examples/motion-lab/check.cjs
```

Der Test benötigt Playwright, Chromium und die lokale Portal-Origin auf Port 3010. CHROMIUM_PATH kann ein vorhandenes Chromium angeben. Ohne Argument werden abweichende Beispieldaten verwendet. Optional akzeptiert der Test den absoluten Pfad zu einer lokalen Seiten-JSON mit den vier Blöcken. Er prüft die Grössenmeldung bei 290 und 532 Pixeln, die Tastaturbedienung der Rollen, Wiedergabe, Pause, Fortsetzen, Neustart, Reduktion und die Kontaktdetails. In BrowserNeo wurden die vier Einbettungen im Entwurf und der Zeitvergleich neben der veröffentlichten Fassung geprüft. Eine redaktionelle Abnahme sowie Tests mit assistiver Technik stehen aus.
