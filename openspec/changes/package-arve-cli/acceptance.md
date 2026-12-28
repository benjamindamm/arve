# Abnahmeplan für 0.9.0

**Abnahmekriterien.** Die [Integrationsproben](compatibility.md) betreffen den Quellbetrieb. Für die Abnahme von 0.9.0 muss sich jeder Fall mit dem gepackten Archiv und ohne Arve-Checkout wiederholen lassen. Der [Abnahmebericht](implementation.md) führt die tatsächlichen Prüfungen getrennt auf.

## Prüfaufbau

- Einmal aus einem sauberen Stand packen. Commit, Version, Archivname, Dateiliste, Prüfsumme, Node- und Paketmanager-Version aufzeichnen. Exakt dieses Archiv für jede Variante verwenden.
- In getrennten temporären Projekten ausserhalb des Arve-Quellbaums testen. Keine globale CLI, keine verlinkten Entwicklungsabhängigkeiten und kein nachträglicher Checkout. Für den ersten Aufruf per `npx` eine isolierte Testregistry mit dem geprüften Archiv verwenden. Keine Veröffentlichung auf npm oder GitHub.
- Vorher und nachher Dateien, relevante Lockfile-Auflösung, vorhandene Skripte, Storybook-Indizes und Git-Status vergleichen. Für Abbruch und Konflikte zusätzlich absichtlich ungesicherte Änderungen vorhalten. Ausschliesslich synthetische Quellen und Zugänge verwenden.
- Der erste Referenzlauf gilt Linux und Node 24. Die in der Paketbeschreibung zugesagte Mindestversion separat gegen die tatsächlichen Abhängigkeiten testen. Unterstützte Betriebssysteme und Paketmanager erst anhand der Protokolle ausweisen.
- Den Wechsel zwischen Bibliotheken mit identischen lokalen Kennungen, einen verzögerten Index und den Verlauf mit Chromium, Firefox und WebKit wiederholen. Die tatsächlich verwendeten Browser und Plattformen angeben. Geräteaussagen erfordern eigene Tests auf den jeweiligen Geräten.

## Projekte

| Fall | Aufbau | Erfolgskriterium |
| --- | --- | --- |
| A | Frisches npm-Projekt ohne Storybook, Git, Docker oder Studio | Einrichtungsassistent erzeugt ein neutrales Handbuch. Die lokale Vorschau und der Build mit ausdrücklich zugelassenem Stand funktionieren. |
| B | Vorhandenes React-Storybook mit eigener Marke, Stories und lokal verändertem Skill | Nur die bestätigten Dateien ändern sich. Die eigenständige Bibliothek bleibt nutzbar. Der Skill bleibt bytegenau erhalten. |
| C | Nx 24.1.1 und Angular 22.3.3 mit Storybook 11.0.6, einmal mit Vite und einmal mit Webpack | Die vorhandenen Angular-Builder bleiben zuständig. Je einen laufenden Server und ein gebautes Verzeichnis prüfen. Kein zusätzliches Nx-Plugin und keine erzwungene Installation. |
| D | Nx 24.1.1 mit Angular und Storybook 10.6.10 über das bestehende Nx-Plugin | Gleiches Arve-Paket wie in C, keine Änderung der Bibliotheksversion oder Targets. Beide nativen Builds bleiben eigenständig. |
| E | Zwei Bibliotheken aus C und D mit derselben lokalen Story-ID sowie ein eigenständiges drittes Handbuch | Eindeutige Treffer und Direktlinks. Kein fremder Typ und kein Stil des Nachbarsystems. Bei Ausfall eines Ziels bleiben die anderen benutzbar. |
| F | Privates Studio mit vorhandenen Testkonten und getrennten Ordnern für Quelle, Entwurf und Nachweise | Vergleich ohne Editor, genehmigte Dateiübernahme, optionaler Editor und separater Vorschlagsweg in einem lokalen Git-Testrepository funktionieren. |
| G | Vue mit pnpm-Workspace und Web Components mit Yarn Plug’n’Play | Bibliotheken mit ihren eigenen Werkzeugen bauen. Erkennung, manuelle Installation und `--no-install` ohne fremdes Lockfile, Ausnahmen beim Paketalter, geänderte Skriptfreigaben oder Wechsel des Linkers prüfen. |
| H | React 18 mit Webpack und React 19 mit Vite, Next.js mit Vite, Svelte 5 und reines HTML | Verschiedene Renderer gemeinsam öffnen. Auf eine auswählbare Eigenschaft, eine sichtbare Zustandsänderung und den richtigen Originalzugang prüfen. Bei fehlenden nativen Controls das tatsächlich angebotene Verhalten protokollieren. |
| I | Storybook 8 ohne Docs, 9 und 10 mit Autodocs und benannter MDX-Seite, 11 mit eigenem Theme | Einstieg, Suchbegriffe, Verweise und Zusatzwerkzeuge einzeln prüfen. Bei Svelte 5 mit Storybook 10 zuerst den untypisierten und dann den explizit typisierten Text im eingebetteten Beispiel vergleichen. |
| J | Zwei Handbücher unter verschiedenen Pfaden derselben Domain und ein Host mit weiteren Composition-Referenzen | Identische Docs-IDs, Abschnittstreffer, Wiederaufruf, Verlauf und Fokus bleiben eindeutig. Nur ausdrücklich ausgewählte Quellen werden durchsucht. |
| K | Gemischter Betrieb mit Entwicklungsservern und statischen Unterpfaden | Fremde Server auf den üblichen Demo-Ports bleiben aktiv. Nach Abbruch während des Portalbaus startet kein weiterer Server. Eigene Referenzen übernehmen auch bei gleicher Kennung keine Demo-Inhalte. Eine Quelländerung an einer Vite-Komponente kommt im geöffneten Beispiel an. |

Die Versionskombinationen C und D reproduzieren den ersten Versuch. Sie sind keine Festlegung auf bestimmte Kundenversionen. Für die spätere Freigabe die dann unterstützten Versionen zusätzlich protokollieren.

## Durchläufe

### Einrichtung und Wiederanlauf

1. Die erste Einrichtung einmal mit Tastatur und einmal mit denselben Eingaben im nicht interaktiven Modus durchführen. Bei schmalem Terminal und ohne Farben bleiben Auswahl, Fehler, Plan und Abbruch unterscheidbar.
2. Vor der Anwendung abbrechen, danach `--dry-run` ausführen. Der Projektvergleich muss leer bleiben. Ausserhalb des Projekts angelegte Paketmanager-Caches gesondert betrachten.
3. Einrichtung bestätigen und aus dem installierten lokalen Paket wiederholen. Keine zweite Installation und kein neuer Diff. Bei einem fremden Lockfile kontrolliert auf den manuellen Installationsweg verweisen.
4. Unbekannte Option, fehlende Pflichtangabe, nicht auflösbare Quelle, dynamischen Konfigurationsausdruck, Dateikollision und ausbrechenden Pfad provozieren. Keine Ausführung oder fremde Dateiveränderung. Exitcodes gemäss [CLI-Vertrag](specs/arve-cli/spec.md) erfassen.
5. Installation scheitern lassen, Prozess zwischen zwei Schreibvorgängen beenden und gleichzeitig eine Datei extern verändern. Die CLI schützt die externe Fassung, erklärt verbleibende Schritte und erkennt den unvollständigen Lauf.

### Vom Storybook zur Handbuchseite

1. Im Portal nach einer Angular-Story suchen, die Beschriftung ändern, die Komponente sperren, entsperren und auslösen. Sichtbaren Zustand und Action prüfen. Dass ein Frame geladen ist, reicht als Nachweis nicht aus.
2. Direktlink neu laden, per Verlauf wechseln und die Story im nativen Storybook öffnen. Den nur dort konfigurierten Theme-Schalter bedienen. Eine mögliche Konsolenmeldung des ausgeblendeten Host-Frames separat erfassen und sichtbare Fehler ausschliessen.
3. Für eine Vite-Bibliothek eine automatisch erkannte Eigenschaft prüfen. Eine gleichnamige, abweichende Metadatendatei in der zweiten Bibliothek anbieten. Eindeutige Darstellung oder verständlicher Hinweis mit Originalzugang erforderlich.
4. Mit dem Dateiadapter eine externe Markdown-Änderung und eine Story-Auswahl als Entwurf prüfen. Unzulässige Parameter, Version und Story-ID ablehnen. Nach Neustart als zweite Person freigeben und in ein verwaltetes Testziel übernehmen. Die fachliche Freigabe allein veröffentlicht nichts.
5. Auf der freigegebenen Seite das Beispiel bedienen und eine nur im Absatz enthaltene Formulierung über die Suche erreichen. Dieselbe Formulierung darf vor Freigabe in keiner öffentlichen Datei vorkommen.
6. Eine Beschriftung im Control ändern und stehen lassen. Dieselbe lokale Story-ID einer zweiten Referenz öffnen. Die Vorschauanfrage und den sichtbaren Text auf übernommene Werte prüfen. In der zweiten Referenz zu Docs wechseln, danach die erste und die zweite Story erneut öffnen. Vor- und zurückblättern und jeweils die sichtbare Seite mit der Adresse abgleichen.

### Teilweise erreichbare Storybooks

1. Einen ersten Index offenhalten. Vor Ende der Anfrage einen Direktlink in der zweiten Bibliothek öffnen und deren Control ändern. Eine weitere Auswahl verzögern, erneut wechseln und die frühere Anfrage abschliessen. Die letzte Auswahl bleibt aktiv.
2. Jeweils 401, 403, 404, 503, HTML mit Status 200, fehlende CORS-Freigabe, ungültige Daten und einen leeren Index prüfen. Die Anzeige nennt die betroffene Quelle, zeigt keine fremden Antworttexte und erzeugt keine Links ohne gültige Kennung.
3. Bei lesbarem Index die Einbettung über `frame-ancestors 'self'` sperren. Den Originalzugang benutzen und nachweisen, dass Arve die Einschränkung beibehält. Bei erreichbarer Vorschau die ursprüngliche Bibliothek und den gemeinsamen Manager jeweils direkt öffnen.
4. Eine konfigurierte Docs-Seite im Index nach dem Start entfernen. Eine verständliche Meldung und einen funktionierenden Einstieg prüfen. Ohne konfigurierte Startseite bleibt auch ein reiner Story-Katalog nutzbar.

### Statische Ausgabe, Update und Rückkehr

1. Getrennte Ausgabe unter einem Unterpfad erzeugen. Mit gestopptem Studio Direktaufruf, Suchtreffer, Markenbilder, Originalzugang und die Angular-Komponente auf zwei Origins prüfen. Telemetrie oder private Herkunftsdaten dürfen dabei nicht erforderlich sein.
2. Eindeutige Testmarker in Entwurf, Notiz, Zugang und privatem Bild hinterlegen. Alle ausgegebenen Dateien einschliesslich Indizes, Medien, Karten und etwaiger Source Maps prüfen. Bei ungültigen Freigaben, geänderten Ständen oder blockierten URLs muss die Prüfsumme der letzten funktionierenden Ausgabe unverändert bleiben.
3. Installation mit einer zweiten lokalen Testversion, Rückkehr und Entfernung erproben. Eigene Inhalte und geänderte Skills vergleichen. Native Anwendung und Storybook erneut bauen. Eine veraltete Darstellungsfreigabe darf nicht still übernommen werden.
4. Release-Probe mit CLI- und MCP-Archiv ohne öffentliche Schreibrechte ausführen. Vertauschte Archive, abweichende Prüfsumme und fehlende Freigabe müssen den jeweiligen Versand verhindern. Die bestehende Pages-Ausgabe darf keinen CLI-Installationsschritt für Leser erfordern.

Für jeden Fall im späteren Prüfbericht die genaue Version, Eingabe, erwartete und beobachtete Wirkung, Prüfmethode und verbleibende Grenze festhalten. Lokale Dienste, Browserautomatisierung und echte Nutzertests getrennt ausweisen.
