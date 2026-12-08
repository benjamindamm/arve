# Arve veröffentlichen

Die Arve-Version steht zentral in `package.json`. `package-lock.json`, Menü und statischer Export verwenden denselben Stand. Der Changelog beschreibt Änderungen für Anwender und Betreiber. Git-Tags und GitHub-Releases halten den zugehörigen Code fest.

GitHub Pages bleibt auf `main`: Es gibt genau eine aktive Website. Ein Release erstellt keine zweite Website und setzt die laufende Website nicht zurück.

## Was eine Version bezeichnet

| Stand | Zuständiger Ort |
| --- | --- |
| Arve-Software | `package.json`, `CHANGELOG.md`, Tags `arve-vX.Y.Z` |
| Container-Image | Dieselbe Arve-Version auf Docker Hub unter `bndamm/arve`, AMD64 und ARM64 |
| MCP-Paket | Dieselbe Arve-Version; Paket unter `packages/arve-mcp`, im gemeinsamen GitHub-Release |
| Handbuch und dokumentierte Komponentenreleases | Payload: Design-Systeme → Dokumentierter Komponentenrelease; Zielstand des aktiven Handbuchs |
| Seitenhistorie und Freigaben | Payload-Datenbank |

Die erste gemeinsame Basis ist `0.2.0`. Das historische MCP-Release `mcp-v0.1.0` bleibt erhalten; neue Releases verwenden nur noch `arve-vX.Y.Z`. Ein GitHub-Release entsteht beim Ausführen des Release-Workflows. Veröffentlichte Stände stehen in der GitHub-Release-Liste. Das Versionsfeld allein bedeutet keine Veröffentlichung oder technische Freigabe.

## Änderungen sammeln

Bei Änderungen am Produkt einen kurzen Eintrag unter **Unreleased** in `CHANGELOG.md` ergänzen. Beschreiben, was sich für Anwender oder Betreiber ändert. Geeignete Zwischenüberschriften sind **Hinzugefügt**, **Verbessert**, **Behoben**, **Entfernt**, **Sicherheit** und **Hinweise zum Betrieb**. Leere Kategorien weglassen.

Datenbankänderungen mit dem erforderlichen Upgrade-Befehl beschreiben. Bestehende Release-Einträge nicht nachträglich für neue Änderungen verwenden. Rein interne Änderungen brauchen keinen Anwendertext.

## Nächste Version vorbereiten

```sh
npm run release:prepare -- 0.2.1
npm run check:release
```

Das Skript prüft zuerst alle Eingaben. Es verschiebt die Einträge aus **Unreleased** in einen datierten Release-Abschnitt und aktualisiert Arve, Lockfile und MCP-Paket gemeinsam. Es erstellt keinen Commit oder Tag und veröffentlicht nichts. Danach die Änderungen prüfen, testen, committen und nach `main` pushen.

Wir beginnen mit stabilen Nummern im Format `X.Y.Z`:

- **Patch:** Korrekturen ohne beabsichtigte inkompatible Änderung.
- **Minor:** Neue Funktionen; vor `1.0.0` auch ausdrücklich dokumentierte inkompatible Änderungen.
- **Major:** Ab `1.0.0` für inkompatible Änderungen an unterstützten Schnittstellen oder Betriebsabläufen.

Eine höhere Nummer bestätigt keinen Prüfstand des Handbuchs oder einer Komponentenbibliothek.

## GitHub-Release erstellen

Unter **Actions → Release Arve → Run workflow** den Branch `main` wählen und die vorbereitete Version eingeben, zum Beispiel `0.2.0` für die erste Basis.

Der Workflow prüft Version, Lockfile und Changelog, führt die Datenbank- und Portalprüfungen aus und baut den statischen Export. Erst danach erstellt er den Tag `arve-vX.Y.Z` am exakt geprüften Commit und einen GitHub-Release mit dem passenden Changelog-Auszug und dem geprüften MCP-Paket samt SHA256-Prüfsumme. Optional veröffentlicht derselbe Workflow das Paket auch in GitHub Packages. Vorhandene Tags und Releases werden nicht überschrieben. Der Release veröffentlicht Arve nicht auf npmjs.com.

Ein fehlgeschlagener Prüflauf erzeugt keinen Release. Fehlschläge im separaten Pages-Workflow bleiben dort sichtbar; dessen Veröffentlichung erfolgt weiterhin bei Push auf `main`, unabhängig vom Release-Workflow.

Für eine Wiederherstellung Code aus dem gewünschten Tag bereitstellen und erforderliche Datenbank-Backups verwenden. Ein Git-Tag enthält keine Datenbankinhalte, und ein älterer Code-Stand nimmt Schemaänderungen nicht automatisch zurück.

## Docker Hub

Vor dem ersten Release das öffentliche Repository `bndamm/arve` anlegen. In den GitHub-Repository-Secrets `DOCKERHUB_TOKEN` hinterlegen: Docker-Hub-PAT für `bndamm` mit **Read & Write**, ohne Delete- oder Cloud-Sandbox-Rechte. Ein ablaufendes Token rechtzeitig erneuern; ohne gültiges Token schlägt die Veröffentlichung fehl.

Der gemeinsame Release-Workflow prüft beide Architekturen einschliesslich Schwachstellenscan vor dem Push eines Kandidaten. Nur bei Erfolg beider Läufe entsteht die gemeinsame Versionsmarke `bndamm/arve:X.Y.Z`. Die verwendeten Architektur-Digests werden unverändert zusammengeführt; es findet kein weiterer Build statt. Kandidaten tragen Commit, Laufnummer, Versuch und Architektur im Tag und sind keine fertigen Releases.

Vorhandene Versions-Tags werden nicht überschrieben. `latest` ist bewusst beweglich. Für verbindliche Installationen die konkrete Version oder den im Release dokumentierten Digest verwenden. Sollte der letzte GitHub-Release-Schritt nach erfolgreicher Container-Veröffentlichung scheitern, das vorhandene Image nicht neu bauen oder überschreiben: die geprüften Workflow-Artefakte und Digests für die Wiederaufnahme verwenden.

Mit dem Release werden auch Compose-Datei, Umgebungsbeispiel, SBOMs und Sicherheitsberichte bereitgestellt. Secrets werden nicht ins Image kopiert; gefundene Secret-Werte werden aus dem veröffentlichten Bericht entfernt.
