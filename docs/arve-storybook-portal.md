# Arve-Portal und Produkthandbuch

Stand 15. Dezember 2026 · [Start und Befehle](../storybook/README.md) · [Produktanleitung](arve-handbuch/index.md)

## Ziel und Stand

Arve ergänzt den Storybook-Host um die Handbuchnavigation, eine gemeinsame Suche und Anleitungen zum Produkt. Der reguläre Storybook-Host und die Systembibliotheken funktionieren weiterhin ohne Portal. Das Portal liest Inhalte. Die Redaktion arbeitet in [Arve Studio](../storybook/studio/README.md) mit einer Dateiablage oder einem Git-Repository. Das [Studio-Konzept](arve-studio-anforderungen.md) beschreibt das Zielbild.

## Wo Inhalte liegen

| Inhalt | Quelle | Darstellung |
|---|---|---|
| Produktanleitungen | Markdown unter `docs/arve-handbuch/` mit `pageScope: global` | Arve rendert den Text selbst. Die Suche kennt Titel, Beschreibungen, Stichwörter und Text. |
| Regeln eines Design-Systems | Das Handbuch im jeweiligen Projekt | Docs im zugehörigen Storybook |
| Interaktive Komponenten | Stories im jeweiligen Projekt | Native Storybook-Ansicht mit den verfügbaren Werkzeugen |

Die Produktanleitungen sind weder eine Composition-Referenz noch ein Eintrag im Storybook-Index. Ihr Pfad beginnt mit `/handbuch` im Parameter `path`. Das Portal kann diese Seiten direkt anzeigen, während es die Bibliotheken lädt. Bei einem Ausfall bleiben Kapitel und Suche im Produkthandbuch verfügbar.

Die optionale [Studio-Anbindung](../storybook/studio/README.md) übergibt System, Seite und vorhandenen Abschnitt. Das Portal zeigt auf Wunsch berechtigter Personen den Status des Originals. Ein Entwurf bleibt in Studio. Die öffentliche Suche verwendet nur die beim Build angegebenen Systemordner und das Arve-Handbuch.

Der [Portal-Build](../storybook/scripts/portal.mjs) prüft die Markdown-Dateien, bevor er sie einbettet. Nur öffentliche Texte gehören in diesen Ordner. Das Handbuch umfasst 32 Markdown-Seiten. Die [Migrationsübersicht](arve-handbuch-migration.md) ordnet die bisherigen 30 Seiten ihrem neuen Ziel zu und beschreibt die ausgelassenen Funktionen.

## Integration und Rückweg

Für die Navigation verwendet das Portal die freigegebenen Referenzen der jeweiligen Umgebung und deren Indizes. Die Kombination aus Referenz, Ansicht und lokaler ID identifiziert die Seite. Die [Erweiterung](../storybook/host/.arve/manager.js) kommuniziert nur mit dem einbettenden Fenster derselben Herkunft. Sie nutzt die Manager-API für die Story-Auswahl. Der öffentliche Host benötigt Lesezugriff auf die Bibliotheksindizes. Die Bibliotheken müssen das Einbetten ihrer Vorschau erlauben.

Der Schalter „Storybook“ öffnet die aktuelle Seite nativ. Wer das Portal ganz weglässt, baut mit der normalen Storybook-Konfiguration. Das Produkthandbuch bleibt als Markdown im Repository. Temporäre Controls, Scrollpositionen und Theme-Einstellungen gehören nicht zum Direktlink. Der Rückweg aus dem Produkthandbuch verwendet die zuletzt geöffnete Systemseite des Tabs, sofern der Browser Sitzungsspeicher erlaubt.

## Prüfungen

- Neun Tests mit `npm test` bestanden, darunter ungültige Markdown-Metadaten, fehlende Links und getrennte Umgebungen.
- Portal und Test-Host statisch gebaut. Chromium prüfte die Navigation, interne Links, Suche, Browser-Verlauf, Wechsel zum nativen Manager, Controls-Panel, Actions und dieselbe Story-ID in zwei Referenzen. Der Test öffnete das Produkthandbuch auch mit beiden Bibliotheken offline und kehrte von einer Anleitung zur vorherigen Story zurück.
- Chromium öffnete einschliesslich der [Studio-Anleitung](arve-handbuch/studio.md) alle 33 Markdown-Seiten bei 320 Pixel Breite ohne horizontalen Überlauf des Artikels und prüfte die Bedienung der sieben eingebetteten Übungen. Die schmale Ansicht ist eine Browsersimulation.
- Der Release-Befehl brach bei leerer Freigabeliste wie vorgesehen ab. Es wurde nichts veröffentlicht.

## Offene Punkte

Die zweite Bibliothek ist ein isolierter Testfall. Vor dem Einsatz bei einem Kunden sind dessen Referenzen, Add-ons, Einbettungsrechte und Suchbegriffe zu prüfen. Die statische lokale Ausgabe enthält lokale Adressen. Ein Produktionsziel ist noch nicht freigegeben. Prüfungen auf echten Touch-Geräten, mit Screenreader und nach Storybook-Updates stehen aus.

Beim direkten Einstieg in eine komponierte Seite protokollierte auch der native Host Anfragen für nicht vorhandene optionale Indexdateien und einen Fehler für die lokale Vorschau. Die sichtbare Referenz zeigte die erwartete Seite.
