# Redaktion bei einem Payload-Wechsel absichern

Die Referenz für diese Anleitung ist Payload 3.93.0 mit PostgreSQL 16. Jeder neue Versionssatz braucht einen eigenen [Abnahmenachweis](../../openspec/changes/harden-editorial-upgrades/acceptance.md). Ein erfolgreicher Lauf aktualisiert keine Installation.

## Konten und Verantwortung

1. Für jeden Redaktionsagenten ein identifizierbares Benutzerkonto anlegen. Den Kontotyp `agent` setzen und in der Mitgliedschaft des beauftragten Systems den Redaktionsauftrag und die Rolle **Autor** hinterlegen. Weitere Systeme einzeln begründen. Keine Administratorrechte vergeben. Den verantwortlichen Menschen und den Zweck der Kennung intern dokumentieren.
2. Über die angemeldete API den Entwurf mit `draft=true`, `_status=draft` und für die Übergabe `editorialStatus=review` speichern. System, Seiten-ID und Auftrag an die zuständige Person übergeben. Lokale Importskripte ohne Benutzer umgehen redaktionelle Regeln und eignen sich dafür nicht.
3. Der Mensch meldet sich mit dem eigenen Konto an. **Herausgeber** prüfen und veröffentlichen für ihre Systeme. **Administratoren** haben systemübergreifenden Zugriff. Autoren nutzen Vorschau und Vergleich für eigene und zugewiesene Entwürfe. **Leser** können keine Entwürfe bearbeiten. Modulkonfigurationen erfordern bereits beim Bearbeiten Herausgeberrechte.
4. Im Veröffentlichungsverlauf Akteur, Dokument, Versions-ID, Aktion und Inhalts-Hash abgleichen. Neue Inhalte erfordern eine neue Freigabe. Ein persönlicher Vermerk ist ausschliesslich für das zugehörige Konto sichtbar. Er verändert weder Freigabe noch Verlauf.

## Bestehende Installationen

Vor dem Wechsel eine Sicherung anlegen und auf einer Kopie prüfen. Die Datenbankverbindung über `DATABASE_URI` bereitstellen. `npm run db:editorial-evidence` führt die additive Migration mit Rollback aus und zählt ungeklärte Konten. Nach Prüfung und Schreibpause mit `npm run db:editorial-evidence -- --apply` anwenden. Die Migration lässt bisherige Zuordnungen offen. Bei einem einzigen bisherigen Administrator zuerst ein zweites Administratorkonto für eine andere bestätigte Person einrichten. Eigene Kontotypen können nicht geändert werden.

Die Administration setzt nach Prüfung `human` oder `agent`. Ungeklärte Konten können keine verbindliche Freigabe erteilen. Auch bei einer versehentlichen Herausgeberrolle kann ein Agent weder freigeben noch veröffentlichen. Unter **Design-Systeme → Freigabe durch eine zweite Person** lässt sich die Selbstprüfung sperren. Eine menschliche Administration kann über den HTTP-Header `X-Arve-Exception` eine begründete Ausnahme beantragen. Der Grund steht beim Ereignis. Alte Freigaben ohne vollständigen Nachweis vor einer erneuten Veröffentlichung ausdrücklich neu prüfen. Im Vergleich dazu **Nur freigeben** wählen. Im CMS zunächst den Status auf Entwurf setzen und danach erneut freigeben.

## Externe Beispiele

Die Administration bestätigt die unveränderlich ausgelieferte Revision eines Beispielpakets. Der Artefaktbau in `scripts/build-example-artifacts.mjs` gibt je Paket `manifestHash` und `sha256` aus. Erst nach Abgleich mit den tatsächlich bereitgestellten Dateien in `ARVE_EXAMPLE_REVISIONS` eine JSON-Zuordnung wie `{"<manifestHash>":{"origin":"https://examples.example","sha256":"<sha256>"}}` hinterlegen und den Dienst neu starten. Ein bereits bestätigtes Artefakt nie unter derselben Version austauschen. Arve prüft im Schreibvorgang die Zuordnung ohne Live-Abruf. Die Übereinstimmung mit dem entfernten Server muss der Betreiber gewährleisten.

Für direkt eingebettete Beispiele dient die vollständige URL einschliesslich Pfad und Query als Schlüssel im selben JSON-Objekt, etwa `{"https://examples.example/v1/?example=a":{"origin":"https://examples.example","sha256":"<sha256>"}}`. Den Hash wie beim Paketbau über alle Dateien des versionierten Verzeichnisses bilden, einschliesslich Skripten und Stylesheets. Jede verwendete URL einzeln gegen die ausgelieferten Dateien prüfen. Die Freigabe der Origin in Arve bleibt erforderlich. Eine Bestätigung gilt nur für die angegebene URL. Bei Änderungen neue Versionen unter neuen URLs bereitstellen und die Zuordnung beim nächsten Deployment erneut abgleichen.

Aktive URL-Einbettungen ohne Revisionsnachweis sowie unverifizierte Pakete blockieren die Freigabe. In diesem Fall eine dauerhafte Alternative hinterlegen und die externe Darstellung deaktivieren oder ersetzen. Bisherige Veröffentlichungen bleiben lesbar. Bei einem neuen Build oder einer geänderten Revision prüft der [Ausgabevergleich](editorial-continuity.md), ob die Freigabe fortgelten kann. Für tatsächlich geänderte Ausgaben ist eine neue Entscheidung erforderlich.

## Bestehende Clients

Vor dem Serverwechsel alle schreibenden Clients auf `GET /api/pages/<id>?draft=true&depth=0` und `PATCH /api/pages/<id>?draft=true` mit `expectedRevision` gleich dem gelesenen `updatedAt` umstellen. Alternativ den Zeitstempel als `If-Match` übergeben. Das gilt ebenso für Implementierungen und Modulkonfigurationen. Fehlende oder abweichende Ausgangsfassungen führen bei externen Änderungen zu HTTP 409. Bei Konflikten lokale Eingaben behalten, aktuellen Stand laden und nur die bewusst zusammengeführte Fassung als ungeprüften Entwurf speichern. Im CMS unter **Ausgangsfassung vergleichen** prüfen. Der Seitenbaum nutzt `expectedUpdatedAt`, die Entscheidung den vollständigen Prüfstand. Vertrauenswürdige lokale Wartungsabläufe und die eigene Versionswiederherstellung haben separate Schreibwege.

Die Übersicht liest Berechtigungen und Änderungen bei jedem Abruf neu. Für eine Diagnose mit `ARVE_REVIEW_FULL=1` den Zwischenspeicher umgehen. Ein Neustart baut ihn ebenfalls neu auf. Nur direkte Abfragen innerhalb der Schreibtransaktion entscheiden über die Freigabe.

## Wo eine Anpassung hingehört

| Vertrag | Zuständig | Prüfpunkt bei Änderungen |
| --- | --- | --- |
| Rollen, Inhalt und Übergänge | [Fachkern](../../src/editorial/), [Vergleich](../../src/docs/review/model.ts) | Einfache Daten, keine CMS-Importe. Bestehende Feldpfade, Status und Hash-Reihenfolge erhalten. |
| Sitzung und Absicht | [Sitzung](../../src/access/editorial-session.ts), [Hooks](../../src/access/publication.ts) | `auth`, `users`, `beforeOperation` vor `beforeChange`, gemeinsame `req.context`, `id`, `draft`, `operation`, `isRestoringVersion`. Fehlende Schreibabsicht bricht ab. |
| Transaktion | [Sperren](../../src/access/transaction-lock.ts), [Entscheidung](../../src/docs/review/decide.ts), [Seitenbaum](../../src/admin/page-tree-api.ts) | PostgreSQL-Adapter muss unter `db.sessions[transactionID].db` dieselbe Verbindung mit `execute` liefern. Erst Baumsperre, dann Seiten nach ID. Bei geändertem Zugriff nur die Auflösung im Adapter ersetzen. Kein Ausweichen auf den Pool. |
| Version und Wiederherstellung | [Versionsnachweis](../../src/access/publication-version.ts), [Wiederherstellung](../../src/access/restore-draft.ts) | In `afterChange` muss für das Dokument eine eindeutige aktuelle Version mit passendem Status und Zeitstempel lesbar sein. `POST /api/<collection>/versions/<id>` nutzt `restoreVersionOperation` mit Entwurfsabsicht. Ereignis und Version müssen zusammen festgeschrieben werden. |
| Prüfung und Notizen | [Datenzugriff](../../src/docs/review/data.ts), [Präferenzen](../../src/docs/review/preferences.ts) | `/redaktion/aenderungen/<id>`, `/stand` und `/entscheidung` verwenden denselben Prüfstand. Bei 409 neu vergleichen. Persönliche Einträge unter `arve-review-<id>` behalten. Nur eine Entscheidung benötigt die Schreibtransaktion. |
| CMS und Portal | [Seitenaktionen](../../src/admin/page-tree-links.tsx), [Blockkennung](../../src/admin/editor-row-label.tsx), [Skill-Auswahl](../../src/admin/authoring-skill-select.tsx), [CMS-Stile](../../src/admin/payload-page-controls.css), [Sprungziele](../../src/docs/review/frame.ts) | Komponentenplätze, `useRowLabel`, `useField`, Formularpfade und Import Map prüfen. Payload-Klassen und Klickflächen auf den Seiteneditor begrenzen. Im Vergleich `data-review-field`, `data-review-block` und Abschnitts-IDs erhalten. |

## Vor einem Update

- Referenz und Kandidat getrennt mit Node 24 und `npm ci` installieren. Alle direkt verwendeten Payload-Pakete gemeinsam exakt festschreiben. Lockdatei, generierte Typen und Import Map gemeinsam prüfen. Die bisherigen Tests zuerst reparieren, wenn schon die Referenz fehlschlägt.
- In beiden Arbeitsständen mit ausschliesslich isolierter Konfiguration `npm run generate:types`, `npm run generate:importmap`, `npm run typecheck`, `npm run check:editorial` und `npm run build` ausführen. Ungeklärte generierte Abweichungen sperren die Freigabe.
- Die [CI-Prüfungen](../../.github/workflows/publishing.yml) für Seitenbaum, Publikation, Migration, Modulkonfiguration und frühere Fehler auf einer eigenen Testdatenbank ausführen. Die Vergleichsprüfung benötigt Docker und Chromium. Nach `npx --no-install playwright install chromium` im Kandidaten starten.

```sh
ARVE_REFERENCE_DIR=/absoluter/pfad/zur/gebauten/referenz \
ARVE_REFERENCE_COMMIT="$(git -C /absoluter/pfad/zur/gebauten/referenz rev-parse HEAD)" \
ARVE_TEST_COMMIT="$(git rev-parse HEAD)" npm run check:editorial:compat
```

Der Test startet einen kurzlebigen lokalen PostgreSQL-Container. Zwei synthetische Systeme durchlaufen jeweils eine Neuinstallation und eine aus derselben Sicherung hergestellte Kopie. Auf Kopien läuft die Freigabemigration. Falls ein Update weitere [Migrationen](database-upgrades.md) erfordert, vor dem Lauf den Testpfad in `scripts/editorial/fixture.ts` ergänzen. Schema-Push ist ausschliesslich bei leerem Ziel erlaubt. Die HTTP-Schreibtests erhalten eine eigene Kopie vor den Browseraktionen.

Unter `.runtime/editorial-report` die Paket- und Build-Nachweise, Datenfingerabdrücke, Screenshots und Logs des CI-Laufs gemeinsam beurteilen. Ohne Referenzpfad prüft der lokale Lauf nur den aktuellen Stand. Für einen Versionswechsel müssen `reference_new`, `reference_migrated`, `candidate_new`, `candidate_migrated` und `recovery` vorliegen. Jeder fehlende, übersprungene oder fehlgeschlagene Pflichtfall, jedes ungeklärte Ergebnis und jeder sichtbare Bedienfehler blockiert das Update. Beide Jobs als erforderliche Prüfungen für den geschützten Branch konfigurieren.

## Verbindliche CI-Prüfung

Der [wiederverwendbare Workflow](../../.github/workflows/editorial-upgrade.yml) läuft für jeden Pull Request, für main, Releases, Container und montags um 04.17 UTC. Damit durchlaufen auch transitive Änderungen, neue Runtimes und Treiber die vier Kombinationen. Das Repository braucht in `ARVE_EDITORIAL_REFERENCE` die vollständige SHA eines geprüften, älteren Vorfahren mit kompatibler Prüfsammlung. Für die erstmalige Einführung den stabilisierten Ausgangsstand mit unveränderter Payload-Version separat abnehmen. Ein fehlender oder identischer Stand blockiert die Auslieferung. Den Vergleichsstand erst nach Prüfung der neuen Referenz wechseln.

Der Bericht enthält pro Ansicht die Abweichung vom Bild desselben Browsers auf dem freigegebenen Stand. Ab 0,5 Prozent veränderten Pixeln mit mehr als 24 Helligkeitsstufen Unterschied in einem Kanal stoppt der Vergleich. Diff-Bilder und Bedienwege prüfen, Änderungen bewusst abnehmen und erst danach eine Referenz anpassen. Der Container übernimmt die geprüften Next-Dateien und öffentlichen Assets per SHA256-geprüftem Archiv. Der normale lokale Docker-Build bleibt möglich.

In GitHub für `main` die Statusprüfungen `publishing` und `editorial-browser / matrix` als erforderlich setzen und Fehlerbenachrichtigungen für Actions einschalten. Beim Prüfen am 13. Dezember 2026 war kein wirksamer Branch-Schutz erkennbar. Auch die Variable `ARVE_EDITORIAL_REFERENCE` war über die Repository-API nicht abrufbar. Die Workflow-Dateien allein verhindern direkte Pushes nicht. Fehlgeschlagene Läufe erscheinen als Fehler und in der Workflow-Zusammenfassung.

## Rückweg vorab proben

1. Schreibpause für Redaktion, Agenten, Importe und Hintergrundjobs vereinbaren. Aktuelles App-Image mit Digest, Paketstand, Konfiguration, Datenbank und zugehörige Medien zum selben Zeitpunkt sichern. `pg_dump -Fc` erzeugt die Datenbanksicherung. Dateispeicher separat sichern.
2. In einer isolierten Umgebung mit leerem Ziel über `pg_restore --exit-on-error` einspielen, Medienkopie zuordnen und die bisherige App mit der dazugehörigen Konfiguration starten. IDs, Inhalte, Medienbezüge und Dateien, Entwürfe, Versionen, geprüfte Hashes und Ereignisse vergleichen. Anmeldung, öffentliche Ausgabe und Vergleich stichprobenartig prüfen. Der automatisierte Test prüft synthetische Daten und Medienbezüge. Die Rücksicherung des betrieblichen Dateispeichers bleibt installationsabhängig.
3. Kandidaten nur auf einer weiteren Kopie migrieren. Bei Fehlern den Wechsel anhalten. Vorheriges Image auf dem passenden wiederhergestellten Bestand starten, Zugriffe umstellen und den Stand nochmals prüfen. Nie die alte App auf dem migrierten Bestand starten.
4. Erst nach menschlicher Abnahme Schreibzugriffe wieder zulassen. Gab es zwischenzeitliche Änderungen, beide Stände sichern und die Differenzen vor der Wiederaufnahme einzeln abgleichen. Keine neueren redaktionellen Entscheidungen überschreiben.
