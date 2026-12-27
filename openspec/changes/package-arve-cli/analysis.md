# Ausgangslage für Arve 0.9.0

Geprüfter Quellstand am 16. Dezember 2026 ist `6a2a41fc` (0.8.0). Dieser Befund beschreibt den Ausgangspunkt. Die vorgeschlagenen Befehle des [Entwurfs](design.md) sind noch nicht implementiert.

## Woran eine Installation heute hängt

| Beobachtung im Repository | Bedeutung für die Paketierung |
| --- | --- |
| [Projektstamm](../../../package.json) und [Storybook](../../../storybook/package.json) sind privat. Die Storybook-Abhängigkeiten stehen unter `devDependencies`. Erst `npm ci` im Unterordner versorgt den Quellbetrieb. | Eine Installation des bisherigen Ordners liefert keine fertige Produktschnittstelle. Werkzeuge für den Kundenbetrieb müssen im ausgelieferten Paket auflösbar sein. |
| [Inhaltsprüfung](../../../storybook/scripts/content.mjs) importiert aus `../../src/docs`. [Handbuch](../../../storybook/scripts/manual.mjs) und [Branding](../../../storybook/scripts/branding.mjs) lesen aus dem übergeordneten Repository. | Das Paket braucht die verwendeten Verträge, die Produktanleitung und die Standardmarke. Ein fremder Projektstamm darf diese Ressourcen nicht versehentlich ersetzen. |
| [Systembau](../../../storybook/scripts/system.mjs), [Portalbau](../../../storybook/scripts/portal.mjs) und [Manager-Einstieg](../../../storybook/host/.arve/entry.mjs) verwenden lokale Binärpfade oder schreiben generierte Dateien in der Installation. | Paketmanager dürfen Abhängigkeiten getrennt ablegen. Schreibgeschützte Installationen und zwei parallele Projekte benötigen eigene Arbeitsverzeichnisse. |
| [Referenzen](../../../storybook/host/references.mjs) unterscheiden lokale Ziele und erlaubte Release-URLs. [Portal](../../../storybook/scripts/portal.mjs) kennt neben dem Storybook-Index optionale eigene Suchdaten. | Lokale shadcn-Voreinstellungen gehören zur Referenzdemo. Die Produktinstallation benötigt explizite Kundenziele und getrennte Freigaben für die Auslieferung. |
| [Studio](../../../storybook/studio/README.md) hat einen lokalen Demostart und einen konfigurierten Dienst. [Betrieb](../../../storybook/studio/betrieb.md) trennt Original, privaten Arbeitsstand und geprüften Export. | Der produktbezogene Einstieg darf weder die Demo-Identität noch private Zustände in ein Kundenprojekt übernehmen. Der [Konfigurationsschutz](../../../storybook/studio/server/config.mjs) muss den tatsächlichen Kundenordner berücksichtigen. |
| [Release-Prüfung](../../../scripts/release.mjs) synchronisiert die Versionen. Der [Workflow](../../../.github/workflows/release.yml) behandelt `release/*.tgz` beim optionalen Versand als MCP-Paket. | Ein zusätzliches Archiv braucht einen eindeutigen Namen, eine eigene Zielregistry und eine eigene Veröffentlichungsentscheidung. |
| Die [Autoren-Skills](../../../.agents/skills/README.md) sind Bestandteil des Repositorys. Der [Paketvertrag für zusätzliche Skills](../../../docs/contracts/skill-packages.md) schützt Herkunft, Kennungen und Versionen. | Die Bereitstellung von Anleitungen für Agenten im Kundenprojekt muss lokale Änderungen und vorhandene Bindungen erhalten. |

## Erkenntnisse aus der getrennten Nx-Probe

Im vorausgegangenen lokalen Versuch liefen Nx 24.1.1 und Angular 22.3.3 mit Storybook 11.0.6 über die Angular-Builder für Vite und Webpack sowie mit Storybook 10.6.10 über das Nx-Plugin. Das Beispiel benötigte eine gesonderte Kopie des Arve-Quellstands, eine zweite npm-Installation und eigene Skripte mit internen Imports. Es war kein Kundenprojekt und kein Test eines veröffentlichten Arve-Pakets.

Die Probe zeigte drei Grenzen, die für die Abnahme relevant sind.

- `@nx/storybook` 24.1.1 und Storybook 11 liessen sich im selben Installationsversuch wegen des [deklarierten Versionsbereichs](https://github.com/nrwl/nx/blob/24.1.1/packages/storybook/package.json#L110-L115) nicht zusammen auflösen. Die getrennten Storybooks funktionierten. Arve braucht keine Abhängigkeit zum Nx-Plugin.
- Die gemeinsame Suche fand Story-Titel und Namen. Die Volltextsuche nach einer Regel benötigte die Markdown-Quelle. Der bibliothekseigene Theme-Schalter war nur im Original sichtbar.
- Die ausführlichen Angular-Typen erschienen nach Bereitstellung der zugehörigen `services`-Dateien beim Host. Der [Pages-Build](../../../storybook/scripts/pages.mjs) bedient diesen Fall für eine Bibliothek. Gleiche Pfade verschiedener Anbieter brauchen eine eindeutige Zuordnung. Eine Meldung aus einem ausgeblendeten Vorschau-Frame ist kein ausreichender Nachweis für Erfolg oder Ausfall der sichtbaren Story.

## Ergänzende Prüfung der Integration

Der [Kompatibilitätsbericht](compatibility.md) trennt den Ausgangsstand, die Korrekturen im bestehenden Portal und die noch offene Paketabnahme. Der lokale Packversuch mit dem privaten Storybook-Ordner bestätigt die fehlende CLI und die fehlenden Laufzeitabhängigkeiten. Die erfolgreiche Anbindung einer Bibliothek über ihre URL sagt noch nichts über die Installation im selben Workspace aus.

## Geltungsbereich älterer Entwürfe

Der [ursprüngliche Composition-Pilot](../migrate-shadcn-to-storybook/specs/storybook-composition/spec.md) begrenzte sich ausdrücklich auf die native Oberfläche. Inzwischen bietet [Arve](../../../storybook/README.md) zusätzlich das optionale Portal an. Für 0.9 gilt die Unabhängigkeit der nativen Bibliotheken weiter. Die archivierten Payload-Vorgaben aus der früheren Modulplanung beschreiben keinen Installationsschritt. Die [bestehende Release-Anleitung](../../../docs/releases.md) bleibt bis zur Umsetzung gültig.
