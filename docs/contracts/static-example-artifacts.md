# Statische Beispiele ausliefern

Für neue Komponenten eignen sich die Stories der jeweiligen Bibliothek. Das [Handbuchformat](../../storybook/studio/format.md#bilder-und-beispiele) beschreibt, wie eine Seite eine Story unter einer festen ID und Version einbindet.

## Versionierte Beispielpakete der Referenz

Die mitgelieferten statischen Beispiele bleiben als Dateien verfügbar. Ein YAML-Block vom Typ `extensionExample` verweist auf Paket, Version, Eintrag und Schema. Das [Manifest](../../extension-packages/dev.arve.shadcn-examples/3.0.14/manifest.json) enthält die Einträge und den lokalen Quellordner unter `static.directory`. Historische URLs und Image-Angaben bleiben Teil der ursprünglichen Paketmetadaten.

Beim Build liest [copyExamples](../../storybook/scripts/assets.mjs) den freigegebenen Ordner unter `examples/`. Es prüft die Zuordnung, kopiert die Dateien in den öffentlichen Bereich der Bibliothek und erhält die Parameter des Beispiels. Für einige ältere Pakete korrigiert es relative Schriftpfade in der Ausgabekopie.

## Änderungen prüfen

1. Erzeuge unter einer neuen, eindeutigen Version einen vollständigen statischen Ordner einschliesslich der nötigen Schriften und Lizenztexte. Prüfe alle Dateien im Ordner vor der Aufnahme.
2. Aktualisiere Manifest und deklarative Zuordnung. Vorhandene Versionen bleiben für bestehende Bindungen erhalten.
3. Baue und prüfe die [Referenz](../../storybook/README.md#tests). Teste Einbettung, Rahmenhöhe, Tastatur, Fokus, schmale Ansicht und Touch-Bedienung. Stelle eine lesbare Alternative direkt auf der Handbuchseite bereit.

Die [frühere Container-Anleitung](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/static-example-artifacts.md) gehört zum [Archiv](../payload-einstieg.md).
