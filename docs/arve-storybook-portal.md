# Arve-Portal und Produkthandbuch

[Start und Befehle](../storybook/README.md) · [Produktanleitung](arve-handbuch/index.md) · [Wege durch Arve](handbook/wege-durch-arve.md)

## Ziel und Stand

Arve ergänzt den Storybook-Host um die Handbuchnavigation, eine gemeinsame Suche und Anleitungen zum Produkt. Der reguläre Storybook-Host und die Systembibliotheken funktionieren weiterhin ohne Portal. Das Portal liest Inhalte. Die Redaktion arbeitet in [Arve Studio](../storybook/studio/README.md) mit einer Dateiablage oder einem Git-Repository. Das [Studio-Konzept](arve-studio-anforderungen.md) beschreibt das Zielbild.

Bei einem verfügbaren System führt die erste Aktion direkt ins Handbuch. Bei mehreren Systemen führt sie zum Verzeichnis. Die Suche ist bereits auf der Startseite verfügbar. Die Kapitelwahl zeigt die tatsächlichen Seitentitel. Auf kleinen Bildschirmen öffnet **Filter** die Auswahl für System, Kapitel und Seitentyp. Die [festen Übersichtsvorlagen](contracts/overview-templates.md) liegen in den Systemhandbüchern. Die Produktanleitungen verwenden eigene Verzeichnisse aus Markdown-Links.

## Wo Inhalte liegen

| Inhalt | Quelle | Darstellung |
|---|---|---|
| Arve-Startseite | [Portal](../storybook/portal/Home.jsx) und [ursprüngliches Stylesheet](../storybook/portal/platform.css) | Arbeitswege und Systemverzeichnis ohne eingebetteten Manager |
| Produktanleitungen | Markdown unter `docs/arve-handbuch/` mit `pageScope: global` | Arve rendert den Text selbst. Die Suche kennt Titel, Beschreibungen, Stichwörter und Text. |
| Regeln eines Design-Systems | Das Handbuch im jeweiligen Projekt | Docs im zugehörigen Storybook |
| Interaktive Komponenten | Stories im jeweiligen Projekt | Native Storybook-Ansicht mit den verfügbaren Werkzeugen |

Die Produktanleitungen sind weder eine Composition-Referenz noch ein Eintrag im Storybook-Index. Ihr Pfad beginnt mit `/handbuch` im Parameter `path`. Das Portal kann diese Seiten direkt anzeigen, während es die Bibliotheken lädt. Bei einem Ausfall bleiben Kapitel und Suche im Produkthandbuch verfügbar.

Die optionale [Studio-Anbindung](../storybook/studio/README.md) übergibt System, Seite und vorhandenen Abschnitt. Das Portal zeigt auf Wunsch berechtigter Personen den Status des Originals. Ein Entwurf bleibt in Studio. Die öffentliche Suche verwendet nur die beim Build angegebenen Systemordner und das Arve-Handbuch.

Der [Portal-Build](../storybook/scripts/portal.mjs) prüft die Markdown-Dateien, bevor er sie einbettet. Nur öffentliche Texte gehören in diesen Ordner. Das Handbuch umfasst 33 Markdown-Seiten. Die [Migrationsübersicht](arve-handbuch-migration.md) ordnet die bisherigen 30 Seiten ihrem neuen Ziel zu und beschreibt die ausgelassenen Funktionen.

## Öffentliche Demo

Der [GitHub-Pages-Build](deployment/github-pages.md) setzt das Portal direkt unter [`/arve/`](https://benjamindamm.github.io/arve/) ein. Der Host und die shadcn-Bibliothek haben eigene Unterverzeichnisse. Studio bleibt separat. Der Build lehnt private Konfigurationen und redaktionelle Seitenköpfe ab. Bestehende Adressen führen nach Möglichkeit zur entsprechenden Docs-Seite oder Anleitung. Der bisherige HTML-Export deckt weitere Adressen, Filter, Downloads und Daten für den statischen MCP-Client ab. Eine Änderung im Markdown aktualisiert diesen Snapshot nicht automatisch.

## Integration und Rückweg

Für die Navigation verwendet das Portal die freigegebenen Referenzen der jeweiligen Umgebung und deren Indizes. Die Kombination aus Referenz, Ansicht und lokaler ID identifiziert die Seite. Die [Erweiterung](../storybook/host/.arve/navigation.js) kommuniziert nur mit dem einbettenden Fenster derselben Herkunft. Sie nutzt die Manager-API für die Story-Auswahl. Der öffentliche Host benötigt Lesezugriff auf die Bibliotheksindizes. Die Bibliotheken müssen das Einbetten ihrer Vorschau erlauben.

Die Startseite übernimmt das bisherige Layout, die drei Arbeitswege und die Sprungziele `#workflows`, `#mcp` und `#systeme`. Das Verzeichnis öffnet die bei `start` hinterlegte Docs-Seite oder den ersten Eintrag des jeweiligen Storybook-Index. Das Portal lädt jeden Index unabhängig und meldet Probleme beim betroffenen System. Die Startseite und die Anleitungen bleiben erreichbar. Nur die vollständige öffentliche Ausgabe verlinkt das statische MCP-Paket und die bisherige Sitemap. Das Logo führt zurück zur Startseite.

Der Name des aktiven Systems steht über der Kapitelnavigation. Bei mehreren Systemen zeigt das Drei-Punkte-Menü den Wechsel mit einem Häkchen am aktiven Eintrag. Dort liegen auch das Produkthandbuch, **In Storybook öffnen** und bei verbundenem Studio **Änderungen prüfen**. Im Redaktionsmodus zeigt es auch den Status des Originals. Die [Markenkonfiguration](../storybook/README.md#firmenlogo-und-schriftzug-ersetzen) gilt für Portal und Studio gemeinsam.

Der eingebettete Manager blendet die eigene Navigation aus. Auf Docs-Seiten schaltet das Drei-Punkte-Menü die Werkzeugleiste direkt über dem Inhalt ein und aus. Die Wahl gilt für den jeweiligen Tab. Bei Stories bleiben die nativen Werkzeuge sichtbar.

**In Storybook öffnen** führt zum gemeinsamen Manager. **Original öffnen** zeigt dieselbe Seite mit der lokalen Kennung der Bibliothek. Das ist der richtige Zugang für bibliothekseigene Werkzeuge und Typangaben. Temporäre Controls, Scrollpositionen und Theme-Einstellungen gehören nicht zum Direktlink. Der Rückweg aus dem Produkthandbuch verwendet die zuletzt geöffnete Systemseite des Tabs, sofern der Browser Sitzungsspeicher erlaubt.

Bei Composition behält Storybook bereits geladene Vorschauen. Beim Systemwechsel entfernt die Erweiterung die Story-Argumente der bisherigen Bibliothek aus den Parametern für die nächste Vorschau. Zeigt eine bereits geladene Vorschau noch eine andere Seite, obwohl die lokale ID beim Wechsel gleich bleibt, fordert die Erweiterung die passende Seite gezielt an.

Für Abschnittssprünge merkt sich das Portal das letzte Dokument je Referenz und prüft Absenderfenster, Herkunft, Referenz und Seitenkennung. Zwei Handbücher auf derselben Domain können daher dieselben lokalen Kennungen verwenden. Die [Integrationsprüfung](../openspec/changes/package-arve-cli/compatibility.md) beschreibt die getesteten Fälle und Grenzen.

### Werkzeugleiste nach einem Update

Eine ältere Erweiterung im Browser-Cache konnte sich als bereit melden und den Befehl zum Umschalten ignorieren. Der [Build](../storybook/host/.arve/entry.mjs) bildet deshalb aus dem Quelltext der Erweiterung eine Versionskennung. Sie steht in der Adresse des eingebetteten Managers und im Dateinamen der Erweiterung. Öffentliche Direktlinks bleiben gleich.

Storybook meldet die Sichtbarkeit der Werkzeugleiste über seine Manager-API an Arve zurück. Erst dann zeigt Arve die passende Aktion im Menü und speichert die Wahl im Tab. Fehlt die Rückmeldung einer älteren Erweiterung, bleibt **In Storybook öffnen** verfügbar.

## Prüfungen

- Die [Portalprüfung](../storybook/tests/portal.mjs) prüft auch eine alte Erweiterung ohne Rückmeldung und schaltet die Leiste bei 320 Pixel Breite per simulierter Berührung um. Der [Pages-Test](../storybook/tests/github-pages.mjs) misst, ob sich die Vorschau beim Einblenden um die Höhe der Leiste verschiebt und beim Ausblenden an ihre vorige Position zurückkehrt.
- Die [Startseite](../storybook/portal/Home.jsx) wurde bei zehn Breiten zwischen 320 und 1440 Pixeln mit der früheren Seite verglichen. Einstieg und Schaubild verwenden das ursprüngliche Layout. Bis 380 Pixel haben die drei Reiter kurze Titel. Die ausführlichen Titel bleiben über dem jeweiligen Text stehen.
- Die [Portalprüfung](../storybook/tests/portal.mjs) wechselt das System am Desktop und bei 320 Pixel Breite über das Menü. Sie prüft die Startseite bei ausgefallenen Bibliotheken und die Werkzeugleiste bei Neuladen und Zurückblättern. Der [Studio-Test](../storybook/studio/tests/systems.mjs) legt über das Menü zwei Systeme an, öffnet beide separat in Storybook und wechselt zum Ausgangssystem zurück.
- Chromium prüfte das Drei-Punkte-Menü mit Pfeiltasten, Esc, der Suche per Tastenkürzel und simulierten Berührungen bei 320 Pixel Breite. Der [Wechsel zu Studio und zurück](../storybook/studio/tests/portal.mjs) wurde mit eigenem PNG-Logo, einem anderen Namen und einer mobilen Kurzform geprüft. Der öffentliche Demo-Build brach mit einer gesetzten Markendatei wie vorgesehen ab.
- Die Tests unter `npm test` prüfen unter anderem ungültige Markdown-Metadaten, fehlende Links, getrennte Umgebungen, private Arbeitsstände und die bisherigen Direktlinks.
- Portal und Test-Host statisch gebaut. Chromium prüfte die Navigation, interne Links, Suche, Browser-Verlauf, Wechsel zum nativen Manager, Controls-Panel, Actions und dieselbe Story-ID in zwei Referenzen. Der Test öffnete das Produkthandbuch auch mit beiden Bibliotheken offline und kehrte von einer Anleitung zur vorherigen Story zurück.
- Chromium öffnete einschliesslich der [Studio-Anleitung](arve-handbuch/studio.md) alle 33 Markdown-Seiten bei 320 Pixel Breite ohne horizontalen Überlauf des Artikels und prüfte die Bedienung der sieben eingebetteten Übungen. Die schmale Ansicht ist eine Browsersimulation.
- Der allgemeine Release-Befehl bricht bei leerer Freigabeliste ab. Für die öffentliche Demo prüft `npm run check:pages -- --with-legacy` die gemeinsame Ausgabe mit 169 Direktlinks, die Erhaltung der statischen Daten und das Verhalten im Browser.

### Abgleich nach der Umstellung auf GitHub Pages

Für die [Ausgabe vom 15. Dezember 2026](https://github.com/benjamindamm/arve/actions/runs/49634822137) blieben alle 447 bisherigen HTML-Pfade ausserhalb der entfernten Referenz erhalten. Beim Online-Abruf von 228 Handbuchadressen führten 169 ins Portal, neun über bisherige Weiterleitungen zu den Grundlagen und 50 zur bisherigen HTML-Ansicht. Die Beispielaktion „PDF vorbereiten“ zeigte im Browser den laufenden Vorgang und anschliessend die Bestätigung.

Der Abgleich der MCP-Manifeste ergab 2.713 unveränderte Ressourcen und eine aktualisierte Systemliste. Der lokale MCP-Client lieferte vor und nach der Umstellung dieselben Antworten für den shadcn-Seitenbaum, Button, Farbe, die Suche nach „Formular Fehler“ und die beiden Skill-Verzeichnisse.

Beim Verkleinern des Fensters erhalten Diagramme ihre neue Breite über einen `ResizeObserver`. Der [Seitentest](../storybook/tests/pages.mjs) wartet auf die neue SVG-Breite, bevor er die Dokumente und ihre eingebetteten Beispiele auf horizontalen Überlauf prüft.

## Offene Punkte

Die zweite Bibliothek ist ein isolierter Testfall. Vor dem Einsatz bei einem Kunden sind dessen Referenzen, Add-ons, Einbettungsrechte und Suchbegriffe zu prüfen. Die lokale Vorschau enthält Entwicklungsadressen. Prüfungen auf echten Touch-Geräten, mit Screenreader und nach Storybook-Updates stehen aus.

Die Pages-Ausgabe liefert auch die optionalen Indexdateien für Composition. Bei einem Direktlink in eine Referenz kann Storybook 11 für die unsichtbare lokale Vorschau einen fehlenden Eintrag melden. Der Browsertest prüft die sichtbare Vorschau der Referenz und den Wechsel zwischen den Panels Controls und Actions. Die shadcn-Szenarien lassen sich direkt im Beispiel bedienen.
