# Bewegung im Handbuch

Der Entwurf der Seite 16 trennt drei wiederverwendbare Darstellungen vom konkreten shadcn-Beispiel. Er ersetzt den alten Einzelablauf mit Standbildern durch den synchronen Vergleich mit sichtbaren Start- und Zielmarken. Die Einzelstudie bleibt in der veröffentlichten Fassung. Die Redaktion entscheidet bei der Abnahme über diese Kürzung.

## Daten

Das Paket dev.arve.motion-lab in Version 1.0.0 liest die Props aus dem jeweiligen CMS-Block. Die Einträge roles, duration und curves verwenden zwei bis zehn Datensätze in der Reihenfolge item01 bis item10. Die Rollen enthalten Beschriftung, Anfang, Ergebnis, Bedeutung und reduzierte Alternative. Die zeitlichen Proben verwenden Millisekunden und zwei Kontrollpunkte einer kubischen Bézierkurve. Beim Vergleich der Dauer den Verlauf gleich halten, beim Vergleich der Kurven die Dauer. Die Zeitlupe verändert nur die Wiedergabe. Die Angaben der Beispielseite sind Studienwerte.

Das getrennte Paket dev.arve.shadcn-contact verwendet Collapsible, Button und Checkbox aus der gebundenen Registry. Die Props duration und offset stehen für Millisekunden und rem. Die Betriebssystempräferenz hat Vorrang vor der lokalen Wahl.

## Lokal prüfen

Die versionierte Ausgabe liegt unter `site-1.0.0`. Der aktuelle [Storybook-Build](../../storybook/README.md#tests) prüft die Zuordnungen und Beispiele. Der frühere isolierte Test gegen den damaligen CMS-Host ist im [Archiv](../../docs/payload-einstieg.md) dokumentiert.
