## Why

Arve soll mehrere unabhängig gepflegte Design-Systeme über Standard-Storybook zugänglich machen. Für shadcn soll das gesamte veröffentlichte Handbuch aus dem Repository lesbar und statisch baubar werden. Der Pilot muss früh zeigen, ob Designer die Dokumentation und die interaktiven Beispiele auch über Storybook Composition erreichen.

## What Changes

- Von Anfang an gibt es zwei eigenständig start- und baubare Storybooks. Ein zentraler Host bindet shadcn über Storybooks native `refs` ein. Schon der erste Pilot wird über den Host geprüft.
- Nur die shadcn-Referenz wird migriert. Eine synthetische Testreferenz prüft die Mehrsystemfähigkeit. Weitere Systeme kommen später durch eine eigene URL und Konfiguration hinzu.
- Die veröffentlichte Referenz wird in lesbare Markdown-Quellen, Storybook Docs und Stories überführt. Versionierte Beispiele bleiben während des Übergangs lauffähig.
- Standardmanager, Sidebar, Suche, Docs und Controls bleiben die Oberfläche. Der Pilot prüft die Grenzen dieser Funktionen und dokumentiert Lücken.
- Kein eigenes Portal, keine eigene Suche, keine Redaktion, keine Änderung der laufenden Arve-Instanz. Kein Umstellen produktiver URLs. Dieser Entwurf ersetzt für den Pilot die frühere Idee eines eigenen Suchbereichs.

## Capabilities

### New Capabilities

- `storybook-composition` – unabhängige Storybooks über konfigurierbare Referenzen gemeinsam aufrufen.
- `storybook-handbook` – veröffentlichte Dokumentation mit fachlicher Struktur, stabilen Verweisen und Markdown-Quellen übernehmen.
- `storybook-examples` – versionierte Beispiele erhalten und als native Stories weiterentwickeln.

### Modified Capabilities

Keine Änderung einer bestehenden Baseline.

## Impact

Neue, getrennte Build-Ziele im Repository. Keine neue Abhängigkeit des laufenden Arve-Portals. Keine Änderung der Datenbank, der Systemseeds oder bestehender Freigaben. Der frühere [Adapterentwurf](../storybook-example-adapter/proposal.md) behandelt die Gegenrichtung und bleibt unberührt.

[Bestand](analysis.md) · [Architektur](design.md) · [Aufgaben](tasks.md) · [Abnahme](verification.md) · [Lokal starten](../../../storybook/README.md)
