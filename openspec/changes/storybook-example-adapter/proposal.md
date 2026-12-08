> **Nicht erforderlich (8. Dezember 2026):** URL-Embeds decken das Einbetten bestehender Beispiele ab; ein Storybook-Addon wird nicht umgesetzt. Die Referenz nutzt die Standard-shadcn-Bibliothek. Keine Aufgaben abgehakt.

## Why



Unternehmen führen selten auf grüner Wiese neue Design-Systeme ein: Viele pflegen Angular-Komponentenbibliotheken als npm-Pakete und betreiben bereits ein Storybook als Showcase. Der Basisentwurf verlangt für externe Beispiele ein separat gebautes, protokollfähiges Browser-Paket. Ein Storybook-Addon, das kuratierte Stories als konformes Beispielpaket ausgibt (Manifest plus Protokoll-Adapter-Seite im statischen Build), senkt diesen Aufwand erheblich und macht Arve für bestehende Enterprise-Setups anschlussfähig.

## What Changes

- Ein Storybook-Addon (npm-Paket) kuratiert Stories als Manifest-Einträge: begrenzte Props-Schemata aus ausgewählten Args, stabile Eintrags-IDs, Bibliotheks- und Framework-Angaben.
- Das Addon ergänzt den statischen Storybook-Build um eine Protokoll-Adapter-Seite, die `arve-extension` spricht, die Story als verschachtelten iframe derselben Origin einbettet und die Höhe misst; die Storybook-Origin wird damit zur Beispiel-Origin.
- Manifest-Generierung als CI-fähiger Befehl im Format der Basis (Formatversion 1, optionales `library`-Feld); die Storybook-Hauptversionsabhängigkeit wird explizit versioniert.
- Keine Servercode-Beiträge, keine CMS-Schreibzugriffe, kein automatischer Upload; Hosting-, Origin-, Sandbox- und Aufbewahrungsregeln der Basis gelten unverändert.
- Fehlende oder inkompatible Adapterversionen führen zur gespeicherten Alternative, nie zu stiller Fremd-Ausführung.

## Capabilities

### New Capabilities

- `storybook-example-adapter`: Kuratierte Storybook-Stories als konforme, versionierte Beispielpakete.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Das ist ein abgegrenzter Folgeentwurf zur noch nicht implementierten Basis-OpenSpec.

## Impact

Die Basis liefert Beispielpaket-Format, Intake, Browser-Host und Nachrichtenprotokoll. Dieses Vorhaben liefert ausschliesslich Werkzeuging auf der Paketseite (Storybook-Addon) und erzeugt damit konforme Pakete; Arve selbst benötigt keine Änderung. Voraussetzung: Die Basis-Paket- und Protokollverträge (Aufgabe 3.1) sind stabil.

Betroffene Quellen, Entscheidungen und Prüfungen: [design.md](design.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe. Werkzeuging; die Basisarchitektur bleibt unverändert. Kein eigenständiges Plugin-System neben der [Basis](../add-design-system-modules/START-HERE.md).