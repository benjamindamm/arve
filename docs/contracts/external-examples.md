# Beispiele einbetten

Arve kann native Stories zeigen, eine zugelassene Story aus einer weiteren Bibliothek einbetten und versionierte [statische Beispiele](static-example-artifacts.md) ausliefern. Der Inhalt einer Seite verweist im [Quellformat](../../storybook/studio/format.md#bilder-und-beispiele) auf die freigegebene Zuordnung.

## Eingebettete Beispiele prüfen

Der [Renderer](../../storybook/view/Example.jsx) und der [Nachrichtenvertrag](../../src/modules/extension-protocol.ts) koordinieren das Laden, die Rahmenhöhe und den sichtbaren Fokus. Nutze für die Prüfung den tatsächlichen Storybook-Host und die verwendeten Pfade.

- Vergleiche die breite Ansicht mit 320 Pixeln Breite und einer niedrigen Fensterhöhe. Alle Eingaben, Menüs, Meldungen und Aktionen müssen erreichbar bleiben.
- Gehe mit Tab und Umschalt+Tab durch das Beispiel. Der Fokus bleibt auch nach dem Öffnen eines Popovers, einem Fehler oder einer Höhenänderung sichtbar. Nach der letzten Aktion kommst du aus dem Rahmen heraus.
- Prüfe die Hauptaufgabe auch ohne Hover. Ein simulierter Touch-Test ist getrennt von einem Test auf einem echten Gerät zu dokumentieren.
- Bei einer fehlenden oder nicht erlaubten Quelle muss die Aufgabe im Handbuch verständlich bleiben. Zugangsdaten, unveröffentlichte Inhalte und private URLs gehören nie in eine öffentliche Bindung.

Die [frühere Paketverwaltung und Origin-Konfiguration](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/external-examples.md) sind im Archiv dokumentiert.
