# Freigaben über Updates hinweg erhalten

## Was sich ändert

Eine menschliche Entscheidung gilt für den geprüften Inhalt und seine Ausgabe. Ein Update darf eine unveränderte Fassung weiterverwenden, wenn der alte und neue Renderer nachweislich das Gleiche ausgeben. Arve speichert bei der Entscheidung den technischen Stand im Versionsnachweis. Die Browserprüfung findet ausserhalb der Schreibtransaktion statt. Bilder entstehen beim Vergleichslauf. Die alte Anwendung und ihre Abhängigkeiten bis zum Abschluss des Vergleichs aufbewahren.

| Ansicht | Zuständigkeit |
| --- | --- |
| Offen | Redaktion prüft Entwürfe, Änderungen und Rückfragen. |
| Änderung | Die freigegebene Fassung oder ihre Ausgabe weicht ab. Im Vergleich unter **Beispiele** stehen die Befunde und verfügbare Bilder. |
| Technik | Betrieb klärt fehlende oder instabile Referenzen und wiederholt den Lauf. |
| Bestand | Verantwortliche klären die frühere Entscheidung und die damalige Ausgabe. |

Bestehende Veröffentlichungen bleiben erhalten. Eine ungeklärte Ausgabe kann keine neue Veröffentlichung autorisieren. Wer eine Fassung erneut beurteilt, öffnet einen Entwurf und prüft dessen Inhalt, Beispiele und Bedienung. Eine frühere Freigabe darf nur eine dazu berechtigte Person ersetzen.

## Privates Verzeichnis und Sicherung

Der aktive Index ist eine additive Datei im Format 1. Kein Datenbankschema wird geändert. Betrieb und Anwendung teilen ein privates Verzeichnis. Nur der vertrauenswürdige Betriebsprozess darf schreiben. Der Dienst erhält ausschliesslich Leserechte, auch für alle Unterverzeichnisse. Die Prüfsumme erkennt beschädigte Daten. Sie ist keine Signatur gegen einen Angreifer mit Schreibrechten.

- Auf dem Prüfrechner `ARVE_CONTINUITY_DIR` als absoluten Pfad setzen. Verzeichnis ausserhalb von Webroot, Systemexport und Repository anlegen. Sensible Dateien mit restriktiver umask erzeugen. Dem Anwendungsbenutzer bei der Bereitstellung Leserechte gewähren.
- Für Compose denselben Pfad auf dem Docker-Host als `ARVE_CONTINUITY_DIRECTORY` setzen und [compose.continuity.yaml](../../compose.continuity.yaml) zusätzlich zur Produktionskonfiguration laden. Den Ordner als Ganzes einhängen, damit ein atomarer Dateiaustausch sichtbar wird.
- `active.json`, Bilder, Laufberichte, Inventare, zugrunde liegende Artefakte, Freigabeereignisse, Datenbank und Medien gemeinsam sichern. Die Bilder können Entwürfe enthalten. Arve gibt sie nur nach Prüfung des konkreten Seitenzugriffs aus. Browser-Sitzungen getrennt verwahren und nach dem Lauf entfernen.
- Ohne verfügbaren gültigen Index verwendet Arve ausschliesslich die direkt nachweisbare Freigabe des aktuellen Standes. Ein fehlender Nachweis erzeugt Klärungsbedarf.

## Vergleich vorbereiten

1. Einen konsistenten Stand sichern und zweimal isoliert wiederherstellen. Beide Prozesse müssen auf die identischen fachlichen Daten, Medien und versionierten Beispielartefakte zugreifen. Den SHA-256 des gemeinsamen Sicherungsmanifests als `ARVE_SNAPSHOT_ID` setzen. Darin die Datenbank, Medien und Beispielrevisionen erfassen. Aktuelle Uhrzeit oder Build-ID genügen nicht.
2. Den originalen Renderer und den Kandidaten aus ihren geprüften Builds auf verschiedenen lokalen Ports starten. Verbindungen auf isolierte Datenbanken begrenzen. Die alte Instanz muss die ursprünglich freigegebene Darstellung reproduzieren. Bei mehreren historischen Ständen pro Originalstand einen eigenen Lauf ausführen. Aus der heutigen Darstellung lässt sich keine fehlende historische Referenz ableiten.
3. Das Inventar je Arbeitsverzeichnis mit konsistenter Datenbank, Paketen, Medien, Payload-Konfiguration und vorhandenem Produktionsbuild erstellen. Den Inventarprozess mit lesender Datenbankrolle ausführen. `npm run editorial:inventory -- /privat/alt.json` und entsprechend `/privat/neu.json` verwenden. Jeder Lauf erwartet eine neue Zieldatei. Bei älteren Versionen den aktuellen Inventaradapter gegen die passende Kopie prüfen.
4. Chromium und die Projektabhängigkeiten einschliesslich Playwright bereitstellen. Für Entwürfe eine autorisierte, isolierte Browser-Sitzung als Playwright-Storage-State in `ARVE_BROWSER_STATE` angeben. Fehlt der Zugriff auf eine Variante, bleibt sie ungeklärt. Die Instanzen müssen für diese Sitzung zugänglich sein. Für öffentliche Fassungen ist keine Anmeldung erforderlich.
5. Im aktuellen Checkout den Vergleich aufrufen. Das Zielverzeichnis darf noch nicht existieren.

```sh
npm run editorial:compare -- /privat/lauf-01 \
  /privat/alt.json http://127.0.0.1:39001 \
  /privat/neu.json http://127.0.0.1:39002
```

Der Lauf erfasst je geprüfter Fassung die Breiten 320, 390, 768, 1024 und 1440 px bei gleicher Umgebung. Er vergleicht Vollseitenbilder ohne Pixeltoleranz, sichtbaren Text, Zugänglichkeitsbaum, ausgewählte Geometrien und die ersten zwölf Tab-Schritte. Ein anderer Ziel-Link kann bei völlig gleichem Bild auffallen. Die Prüfung erfasst den geladenen Zustand. Weitere Dialoge, Interaktionsfolgen, eingeloggte Varianten oder andere Sprachen bei Bedarf separat untersuchen. Ohne gesicherte Abdeckung keine Gleichheit bestätigen. Instabile Bilder, fehlende Ressourcen und unbekannte Abhängigkeiten klären.

## Vorschau und Altbestand

Der Vergleich erzeugt `report.json`, Lauf-ID und Bestätigungshash. Die Vorschau verändert weder die Entscheidung noch den aktiven Index. Für eine Bestandsaufnahme ohne frühere Ausgabe ein JSON-Objekt mit dem Inventar unter `inventory` und einem leeren Objekt `captures` anlegen. Anschliessend `npm run editorial:continuity -- plan /privat/bestand.json - /privat/vorschau.json` ausführen.

Bei Altfällen im Originalarchiv Identität, damalige Befugnis, Zeitpunkt, Versionsinhalt, Widerrufe und Vier-Augen-Regel prüfen. Ein heutiges Administratorkonto beweist keine frühere Handlung. Nur bei eindeutiger Zuordnung eine private Bestätigungsdatei mit dem Fall-Schlüssel als JSON-Schlüssel erstellen. Pro Fall die Werte `actor`, `version`, `event` und `time` mit dem historischen Beleg abgleichen, den verifizierten Referenzhash `reference` eintragen und die Archivfundstelle unter `archive` angeben. Die einzeln geprüften Aussagen `human`, `authorized`, `notRevoked` und `fourEyesVerified` müssen wahr sein. Diese Datei ist eine Betreiberbestätigung. Sie ersetzt kein fehlendes Ereignis. Die Vorschau mit dieser Datei als letztem Argument wiederholen.

```sh
npm run editorial:continuity -- plan /privat/lauf-01/candidate.json \
  /privat/lauf-01/reference.json /privat/geprueft.json /privat/archivbelege.json
```

## Übernehmen, wiederholen und zurücknehmen

Erst nach Freigabe des konkreten Berichts einen frischen Kandidatenbestand unter Schreibpause inventarisieren und die Prüfsumme des bestätigten Berichts übergeben. Während der Aktivierung Entscheidungen pausieren. Die Aktualisierung gilt für genau die im Bericht belegten Fassungen und den geprüften Build.

```sh
npm run editorial:continuity -- apply /privat/geprueft.json /privat/frisch.json "$BERICHT_HASH" "$BETREIBER"
npm run editorial:continuity -- revoke "$LAUF_ID" "$BETREIBER"
```

Der zweite Befehl ist der separate Rückweg. Er entfernt nur aktive Zuordnungen des genannten Laufs. Spätere menschliche Freigaben und Originalereignisse bleiben erhalten. Die Liste `skipped` enthält beim Schreiben übersprungene Fälle. Diese neu inventarisieren. Derselbe bestätigte Lauf lässt sich gefahrlos wiederholen. Nach einem Prozessabbruch zuerst prüfen, dass kein Prozess mehr schreibt. Nur dann eine hinterlassene leere Sperre `.lock` entfernen und den Vorgang erneut starten. Beim Renderer-Rückwechsel die zum Build passende Sicherung prüfen. Fremde Referenzen bleiben unwirksam.

## Regelmässige Kontrolle

Der wöchentliche CI-Lauf prüft synthetische Systeme. Kundendaten bleiben auf dem Betreiberhost. Für lokale Kontrollen den Vergleich regelmässig mit `ARVE_FULL_AUDIT=1` auf einer aktuellen isolierten Sicherung planen. Er vergleicht die Wiederverwendung der berechneten Ergebnisse mit einem unabhängigen Volllauf. Abweichungen sperren vorhandene Zuordnungen und beenden den Lauf mit Fehler. Die Kontrolle mit Schreibzugriff auf den privaten Index nur im vorgesehenen Wartungsfenster ausführen.

Für einen gezielten Wiederholungsversuch `npm run editorial:continuity -- capture INVENTAR URL NEU BISHER` verwenden. Der letzte Parameter ist optional. Ohne ihn wird vollständig neu berechnet. `npm run editorial:continuity -- audit VOLL INKREMENTELL` prüft Abhängigkeitsindex, Bilddateien und Gleichheit. Laufzeit, wiederverwendete und ungeklärte Fälle stehen in der Ausgabe. Auffällige Unterschiede gegen die Bilder und den fachlichen Befund prüfen. Eine automatische Ersetzung der freigegebenen Referenz findet nicht statt.
