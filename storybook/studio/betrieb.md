# Betrieb, Übergabe und Prüfung

[Installation und Rollen](README.md) · [Inhaltsformat](format.md) · [Pilotnachweise](../../openspec/changes/add-arve-studio/verification.md)

## Zuständigkeit und Zugänge

Ein Dienst ist für die private Ablage und jedes verwaltete Dateiziel zuständig. Die Schreibsperren setzen einen gemeinsamen Rechner und PID-Raum voraus. Nur dieser Dienst darf die verwalteten Stände ändern. Der Browser fordert festgelegte Aktionen an. Er erhält keine Shell, Git-Zugangsdaten oder allgemeinen Dateizugriff. Inhalte im Arbeitsordner, hochgeladene Bilder und externe Beiträge bleiben unvertrauenswürdige Daten. Nur vom Betreiber gepflegte Bibliotheken einbetten.

- Studio liest die Kontendatei für Aktionen erneut. Änderungen an Systemrechten, Rollen oder Zugangsschlüsseln machen die Sitzung ungültig. Geänderte Dateien atomar ersetzen. Bei Entzug auch externe Ordner, Repository, Sicherungen und gegebenenfalls den Anbieter berücksichtigen.
- Die Sitzung ist ein zufälliges, auf `/api/` beschränktes HttpOnly-Cookie mit `SameSite=Strict` und bei HTTPS `Secure`. Ein Neustart beendet die Sitzungen. Der Pilot verwendet lokale Schlüssel und Sitzungen. Rollenabgleich mit einer Unternehmensanmeldung, Ablauf und Erneuerung externer Dienstzugänge bleiben Aufgaben des Betriebs.
- Browseranfragen nutzen `POST /api/<Aktion>` mit exaktem Origin, `X-Arve-Studio: 1` und `application/json`. Bildabrufe prüfen Entwurf, Fassung, Stand und zugelassenen Bildpfad. Nur die explizite Portal-Origin darf die Originalstatus über `GET /api/portal` abfragen. Die Antworten sind privat und nicht zwischenzuspeichern. Anfragegrenze 7 MiB. Keine URL-Parameter, Header, Schlüssel oder Inhalte in Proxy-Protokolle übernehmen.
- Für einen Supportfall Zeitpunkt, Vorgangsart und die angezeigte Anfragekennung notieren. Unbekannte Fehler protokolliert der Dienst mit Kennung und Fehlerklasse. Ein kopierter Hinweis mit geschütztem Link gehört ausschliesslich an Personen mit Zugang zum Entwurf.
- Im aktiven Fenster vergleicht Studio die Quellstände beim Öffnen, bei Fokus, über **Aktualisieren** und regelmässig nach 10 Sekunden bei Dateien beziehungsweise 30 Sekunden bei Git. Ein Hinweis schützt noch nicht gespeicherte Eingaben. Bei unvollständigen Daten bleibt die letzte vollständige Ansicht erhalten. Die Vorlage extern vervollständigen und erneut aktualisieren.
- Persönliche Notizen, Markierungen und die private Textzwischensicherung sind benutzerbezogen. Sie laufen nach `retention` Tagen ab, standardmässig nach 30. Die Vorschau, persönliche Ablage und gemeinsame Ausarbeitung sind verschiedene Stände. Die Zwischensicherung umfasst keine ungespeicherten Uploads.

## Freigegebene Ausgabe und private Kopie

Die folgenden Verwaltungsbefehle aus `storybook/` unter dem Dienstkonto ausführen. Für Befehle, die das Projekt öffnen, zuerst Studio beenden. Eine bereits laufende Instanz hält die Schreibsperre. Vor Sicherung und Übergabe auch externe Schreibvorgänge abschliessen. Zuerst die zum konfigurierten Editor passende Oberfläche bauen.

```sh
node studio/admin.mjs check /srv/arve/studio.json pilot
node studio/admin.mjs export /srv/arve/studio.json pilot /srv/arve/ausgabe/stand-1
npm run build:system -- /srv/arve/ausgabe/stand-1 /srv/arve/bibliothek/pilot.json
```

`check` prüft das aktuelle Original und alle vorhandenen Freigabeverweise gegen die private Ablage. Seiten ohne Redaktionskopf sind als bestehender Ausgangsbestand zugelassen. `export` kopiert nur die Projektquellen in einen neuen Ordner. Diesen Quellordner als Build-Eingabe behandeln. Für Leser ausschliesslich die erzeugte Storybook-Ausgabe bereitstellen. Bei Projekten mit Anforderung einer Erstprüfung vor dem Start auch bisher nicht eingeordnete Seiten redaktionell einplanen.

`build:system` erzeugt ein eigenständiges Docs-Storybook unter `dist/systems/<id>`. Bei Systemen ohne Story-Verweise das zweite Argument weglassen. Für das mitgelieferte shadcn-Storybook mit nativen CSF-Stories stattdessen `ARVE_CONTENT=/pfad/zum/export ARVE_LIBRARY=/pfad/zur/bibliothek.json npm run build:shadcn` verwenden. Im Portal `ARVE_PORTAL_CONTENT` als JSON-Objekt aus Referenz-ID und exportiertem Quellordner setzen. Die [Composition-Konfiguration](../host/references.mjs) trennt Vorschau und freigegebene Referenzen. In der Auslieferung veränderliche Arbeitsordner ausschliessen.

Zur manuellen Prüfung erzeugt `node studio/admin.mjs working /srv/arve/studio.json ENTWURFS_ID /srv/arve/privat/exports/probe-1` eine neue **private** Kopie des ausgewählten Ergebnisses. Diese kann offene Entscheidungen und nicht freigegebene Inhalte enthalten. Nach Gebrauch gemäss Aufbewahrungsplan entfernen. Für externe Werkzeuge mit regulärem Schreibzugriff die Arbeitskopie des Entwurfs verwenden.

## Störung und Wiederaufnahme

Der Schreiber prüft Basis, Vorschlag, Ziel und Berechtigungen. Für Dateien entsteht ein vollständiger neuer Stand in `releases/<Prüfsumme>`. Nach der Prüfung wechselt `current` atomar. Leser lösen den Zeiger einmal für ihren gesamten Lesevorgang auf. Ist der Dienst vor oder nach diesem Wechsel unterbrochen worden, öffnet die Redaktion den Entwurf erneut. Der Dienst vergleicht das Ziel mit dem gesicherten Vorgang und meldet einen unklaren Zustand, falls keine Zuordnung möglich ist. Niemals von Hand Teile zweier Verzeichnisse mischen.

Git-Vorgänge sichern eine Kennung und den erwarteten Commit. Nach einer verlorenen Antwort zuerst den aktuellen Stand prüfen. Ein bereits angenommener Vorschlag wird wiedererkannt. Fehlt die Bestätigung des Anbieters, kann eine berechtigte Person **Antrag erneut bestätigen** wählen. Wenn sich die Quelle oder das Ziel geändert hat, eine neue Prüfung beginnen. Ein entfernter Branch wird beim Lesen nicht neu angelegt.

## Sicherung und Bereinigung

```sh
node studio/admin.mjs backup /srv/arve/studio.json /srv/sicherungen/probe-1
node studio/admin.mjs restore /srv/sicherungen/probe-1 /srv/arve/wiederanlauf.json PRUEFSUMME
node studio/admin.mjs cleanup /srv/arve/studio.json
```

- Die zurückgegebene Prüfsumme separat vertrauenswürdig aufbewahren. Die Sicherung enthält private Stände, geschützte Nachweise und Arbeitskopien. Speicher verschlüsseln und Zugriff beschränken. Zugangsschlüssel, Sitzungen, Git-Verlauf, externe Anbieter und Bibliotheksartefakte separat absichern.
- Bei `restore` eine neue private Ablage und neue verwaltete Zielordner derselben Projektkennung angeben. Die aktuelle Kontendatei bleibt massgeblich. Vorhandene fremde Ordner müssen zum gesicherten Stand passen. Git-Ziel, Pfad und Integrationsmodus bleiben gebunden. Keine Schreibvorgänge ins externe Repository während der Wiederherstellung. Vor dem produktiven Wechsel Anmeldungen, Nachweise, offene Fragen, Zuordnungen, Bilddateien, Git-Erreichbarkeit und einen Export prüfen.
- `cleanup` zeigt den Plan. Erst mit zusätzlichem `--apply` werden abgelaufene geschlossene und veröffentlichte Vorgänge, verwaiste Snapshots und inaktive verwaltete Stände bereinigt. Private Einträge können bereits beim Dienststart ablaufen. Veränderte Arbeitskopien werden geschützt. Aktive und noch nicht ausgelieferte übernommene Stände, Sicherungen, Exporte, Berechtigungsnachweise und externe Git-Daten haben eigene Aufbewahrungsanforderungen. Dafür vor produktiver Nutzung Fristen und Verantwortliche festlegen.
- Rückkehr nach einer fehlgeschlagenen Probe erfolgt durch Start mit der weiterhin unveränderten alten Ablage. Frühere Veröffentlichungen werden über den kundenseitigen Auslieferungsdienst zurückgenommen. Ein Wechsel von `current` ersetzt kein Deployment.

## Den Speicher wechseln

Das alte und neue Ziel müssen inhaltlich übereinstimmen. Bestehende Entwürfe zuerst aktualisieren, externe Anträge klären, eine Sicherung erstellen und die Zugänge beibehalten. Die neue Konfiguration verwendet dasselbe Projekt und dieselbe private Ablage. Nur die eine gewünschte Systemzuordnung ändern.

```sh
node studio/admin.mjs transfer /srv/arve/studio.json /srv/arve/neu.json pilot ADMIN_ID
```

Der erste Durchlauf prüft die Zuordnung. Mit zusätzlichem `--apply` werden Arbeitskopien oder getrennte Git-Entwurfsbranches vorbereitet. Die Umstellung erfolgt erst nach erneutem Abgleich. Bei Fehlern bleibt die alte Zuordnung gültig. Bereits vorbereitete Kopien oder Branches können erhalten bleiben und müssen vor einer Entfernung einzeln geprüft werden. Bei Erfolg nur die neue Konfiguration starten und die Ergebnisse erneut bestätigen. Für den Rückweg den gleichen Ablauf in Gegenrichtung verwenden. Die Dateiablage hat keinen garantierten Verlauf. Bestehende Git-Historie bleibt im Repository.

## Externe Prüfung und Auslieferung

Die beiden optionalen Adapter sind getrennte Schnittstellen für kundenseitige Dienste. Sie benötigen je einen Eintrag `{"url":"https://dienst.example.org/auftrag","tokenFile":"/srv/arve/zugang/dienst"}`. `provider` gehört zum Git-System im Modus `proposal`. `deployment` kann auch am verwalteten Dateisystem stehen. Tokens aus getrennten Dateien bei jeder Anfrage neu lesen und ausserhalb von Studio kurzlebig bereitstellen. Der HTTP-Testbetrieb ist auf `127.0.0.1` begrenzt.

Studio sendet einen JSON-POST mit `project`, `system`, `action` und den folgenden Daten. Der Dienst antwortet mit derselben Projekt- und Systemkennung. Schreibaufrufe führen einen `Idempotency-Key`. Das Gegenstück muss diesen persistent und zusammen mit Projekt, System, Aktion und Inhalt prüfen. Weiterleitungen werden verweigert. Die Antwort muss unter 64 KiB bleiben. Zeitlimit zehn Sekunden.

| Aktion | Gesendeter Stand | Erforderliche Rückmeldung |
| --- | --- | --- |
| `submit` | `draft`, `actor`, `reviewers`, `approvals`, `scope`, `head`, `base`, `expected`, `commit` | Eindeutige `id` sowie bestätigte `expected` und `commit`. Der Anbieter prüft die Personenzuordnung. |
| `status` | `id`, `draft`, `commit`, `expected` | Dieselbe ID, dieselben Commits und `scope`. Nur `state: merged` mit `checksPassed`, `permissionsVerified` und `humanApproval` jeweils `true` kann die Integration bestätigen. |
| `deploy` | `draft`, `revision`, optional `commit` und `operation` | `accepted: true` und dieselbe `revision` belegen die Annahme. |
| `active` | Derselbe Auslieferungsauftrag | `active` enthält die tatsächlich aktive Prüfsumme und bei Git den passenden `commit`. `state: pending` kennzeichnet den laufenden Wechsel. |

Vor einem Git-Schreibvorgang prüft Studio, ob die Zielrevision der erwarteten Fassung entspricht. Eine explizite Git-Lease sichert diese Bedingung auch beim Push ab. Bestehende Referenzen dürfen nur vorwärts fortgeschrieben werden. Verschwindet ein bereits bekannter Branch, legt Studio ihn beim Speichern nicht wieder an.

Bei direkter Übernahme können Entwurfsbranch und Ziel unabhängig voneinander fortschreiten. Studio kontrolliert beide nochmals nach dem Push. Lässt sich der Stand dann nicht bestätigen, bleibt die bereits angenommene Übernahme sichtbar. Die automatische Auslieferung wird ausgesetzt. Prüfe den aktuellen Stand in einem neuen Entwurf und gib ihn vor der Auslieferung erneut frei.

Der Anbieter verarbeitet eigene Ereignisse und liefert den aktuellen Zustand beim wiederholten Statusabgleich. Studio benötigt keinen eingehenden Webhook. Das Ziel muss dem geprüften Commit oder einem Merge mit exakt den erwarteten Eltern und demselben vollständigen Dateibaum entsprechen. Weitere Änderungen im Monorepo, eine neue Basis und nicht belegte Squash- oder Rebase-Ergebnisse verlangen eine neue Prüfung. Die sichtbare Erfolgsmeldung einer Teilauswahl gilt nie für den gesamten externen Beitrag.

Der Auslieferungsdienst muss atomar aktivieren und bei Fehlern die funktionierende Ausgabe erhalten. Studio prüft die aktive Revision separat, auch nach einer verlorenen Antwort. Ein erneuter Versuch verwendet denselben Auftrag und löst keine zweite Integration aus. Ohne Auslieferungsdienst endet die Arbeit bei **Übernommen**. Die lokalen Prüfungen verwenden kontrollierte Testdienste. Ein echter Anbieter und eine produktive Auslieferung sind noch nicht abgenommen.
