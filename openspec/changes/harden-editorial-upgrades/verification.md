# Nachweise zur Stabilisierung vom 13. Dezember 2026

## Umfang

Die [Abnahmefälle](acceptance.md) betreffen den Redaktionsbetrieb und den Wechsel der zugrunde liegenden Bibliotheken. Die lokalen Versuche verwenden zwei synthetische Systeme, PostgreSQL 16, getrennte Arbeitsverzeichnisse, Chromium und Node 26.15.0. Die Installation bleibt auf Payload 3.93.0. Für den Kandidaten wurden ausschliesslich in der Testkopie die direkten Payload-Abhängigkeiten auf 3.94.0 gesetzt und eine eigene Lockdatei aufgelöst. Next.js 16.4.6, React 19.3.1, pg 8.20.0 und Drizzle 0.45.2 waren auf beiden Seiten gleich.

Die Prüfergebnisse betreffen lokale Arbeitsstände. Die GitHub-Freigabe erfordert zwei konkrete Commits und den Nachweis aus demselben Workflow-Lauf. Weder ein Rollout noch eine Migration der laufenden Installation fand statt.

## Freigabe und Daten

- **P0.1** Vor der Korrektur scheiterte die Gegenprobe mit abgeschaltetem Farbmodul bei unveränderter Seite. Die [Abhängigkeitstests](../../../scripts/editorial/dependencies.test.ts) prüfen ausserdem Dateiaustausch am selben Pfad, Alternativtext, referenzierte Seiten, Zyklen, Darstellungsbindung, Renderer, Paketrevision und unbenutzte Ressourcen. Aktive, nicht belegte externe Ausgaben verhindern eine Freigabe. Die externe Dateiversion wird über die [betriebliche Bestätigung](../../../docs/deployment/editorial-updates.md#externe-beispiele) gebunden.
- **P0.2** Die zweite ursprünglich fehlgeschlagene Gegenprobe lieferte eine falsche Version bei identischem Zeitstempel. [Fehlerinjektion](../../../scripts/editorial/version-rollback.ts) an echten Schreibvorgängen in PostgreSQL prüft falsche Dokumentzuordnung und abweichenden Inhalt bei Seitenbearbeitung, Wiederherstellung sowie Freigabe von Implementierungen und Modulkonfigurationen. Dokument, Versionsliste und Ereigniszahl blieben unverändert.
- **P0.3** Der [Workflow](../../../.github/workflows/editorial-upgrade.yml) verlangt den vollständigen Nachweis für Pull Requests, Release und Container. YAML und eingebettete Bash-Skripte wurden lokal geprüft. Die [Gegenproben](../../../scripts/editorial/gate.test.mjs) verwerfen unter anderem fehlende Migration, fehlenden Browserlauf, fremden Build, falschen Commit und fehlende Rückkehr. GitHub meldete für main keinen aktiven Branch-Schutz und keine wirksamen Regeln. Die Repository-Variable `ARVE_EDITORIAL_REFERENCE` war über die API nicht abrufbar. Die externe Einrichtung, der Lauf auf GitHub und die Freigabe eines konkreten Release-Artefakts stehen aus.
- **P0.4** Der [Datenbanktest](../../../scripts/publication.integration.ts) prüft Agenten mit Herausgeberrolle, unbekannte Konten, Selbstprüfung, zweite Person und eine protokollierte administrative Ausnahme. Der HTTP-Test prüft die Zuordnung zum ursprünglichen Auftrag. Auf dem isoliert eingespielten alten Basisschema liefen Migrationsvorschau, Anwendung und wiederholte Anwendung durch. Bestehende Konten müssen vor der Freigabe klassifiziert werden.

## Anwendungsgrenzen und Oberfläche

- **P1.1** Der [Fachkern](../../../src/editorial/) wird einschliesslich transitiver Imports geprüft. Speicherersatz und Payload prüfen Entscheidungen, Platzierung, gespeicherte Version, Wiederherstellung und Ereignisse. Fehlende Transaktionsverbindung und mehrdeutige Versionsantworten brechen ab. Die Zuordnung zur internen PostgreSQL-Sitzung und Payloads Hook-Reihenfolge bleiben bewusst überwachte Adapterabhängigkeiten.
- **P1.2** Zwei HTTP-Verbindungen warteten in beiden Reihenfolgen hinter einer Datenbanksperre. Nur der erste Schreiber konnte den Ausgangsstand übernehmen. In beiden Payload-Versionen blieb nach 409 der eingegebene Titel im angemeldeten Formular erhalten. Der [Formulartest](../../../scripts/editorial/conflict.mjs) verglich den gespeicherten und den lokalen Titel und speicherte das zusammengeführte Ergebnis als ungeprüften Entwurf.
- **P1.3** Dashboard, Baum, Vorschau, Vergleich und Editor wurden bei 320, 390, 768, 1024 und 1440 px mit Scrollleisten geprüft. Der Test misst frühe Frames, kontrolliert die Speichern-Aktion, öffnet Kennung und Menü, bedient die Navigation per Tastatur und verwendet eine andere Collection als Kontrolle. Vergleichsbasis ist der separat gebaute Referenzstand im selben Browser.
- **P1.4** Die vollständige Inventur erfasste 108 Tabellen einschliesslich Blocktabellen und Beziehungen. Die [Verlustprobe](../../../scripts/editorial/check-loss.mjs) entfernte in zurückgerollten Transaktionen einzelne verschachtelte Blöcke, Beziehungen, Modulbindungen, Implementierungsversionen, private Notizen, Gesprächsbeiträge und Ereignisse. Ein separater Dateitest entfernte ein Bild. Alle Verluste wurden erkannt.
- **P1.5** Die Tests prüfen Leser, Autoren, Agenten, Herausgeber und Administration, einschliesslich einer Person mit zwei Systemen. Direkte URLs, Stand und Entscheidung wurden über HTTP geprüft. Innerhalb desselben Systems waren ein fremder Entwurf und das nur dort verwendete Medium bis zur Zuweisung gesperrt. Die öffentlichen Wege über Portal, Suche, MCP und Export blieben frei vom Entwurfsmarker.

## Skalierung und Zusammenarbeit

- **P2.1** Der [Sperrversuch](../../../scripts/editorial/locks.mjs) verwendete acht Verbindungen, zwei Systeme und 80 Transaktionen je Variante mit je 20 ms simulierter Arbeit. Die globale Sperre erreichte 37 Transaktionen/s bei 214 ms Wartezeit am 95. Perzentil. Die Systemsperre erreichte 75 bei 90 ms, die dokumentbezogene Sperre für reine Inhaltsänderungen 196 bei 14 ms. Das misst die Sperrstrategie, keinen Anwendungsdurchsatz. Der Baumtest prüfte gleichzeitig entgegengesetzte Verschiebungen.
- **P2.2** Bei 506 Seiten sank das über die lokale API geladene Volumen von 1.622.615 auf 211.752 Bytes pro warmem Abruf. Der Median aus drei Messungen sank von 4.236 auf 968 ms. Bei 756 Seiten waren es 2.569.233 gegenüber 311.052 Bytes und 3.975 gegenüber 1.253 ms. Je Bestand waren die Ergebnis-Hashes gleich. Abbruch, Neuaufbau, Entzug des Zugriffs und unabhängige Entscheidung wurden separat getestet. Zeitwerte sind hostabhängig.
- **P2.3** Die vollständige Prüfung hat keinen Paket- oder Pfadfilter. Sie erfasst damit auch transitive Änderungen und läuft zusätzlich wöchentlich. Der [Workflow-Test](../../../scripts/editorial/workflows.test.mjs) prüft Aufruf, Zeitplan, Fehleranzeige und Abhängigkeiten der Auslieferung. Der tatsächliche Benachrichtigungsempfang hängt von den GitHub-Einstellungen ab.
- **P2.4** Im HTTP-Test legte ein Herausgeber einen Auftrag an. Ein Agent antwortete, durfte den Vorgang jedoch nicht abschliessen. Eine zweite berechtigte Person löste ihn auf. Ein fremdes Konto konnte weder lesen noch antworten. Die Seitenrevision blieb gleich. Zwei Browserkonten behielten getrennte persönliche Notizen.

## Lokaler Versionsvergleich

| Payload | Build-ID | SHA256 der Lockdatei |
| --- | --- | --- |
| 3.93.0 | `j3BDB-kyddFcWS9MZ_7ji` | `efeff7c2a56974b9dd830843880ac53c8c0df8557a91a9697ffefc0b244b2ba5` |
| 3.94.0 | `3tFxiQF0zPquAV1T4OPSC` | `a88037ab752f3c685408329176ea020fdd15f2b918e28626c302dcca53b45212` |

Beide Neuinstallationen und beide Migrationen bestanden die Browser- und HTTP-Prüfungen. Die Referenz startete nach der Rücksicherung mit identischem Daten- und Medienfingerabdruck. Anmeldung, Vergleich und öffentliche Lesewege funktionierten. Generierte Typen und Import Map waren identisch. Alle 80 Bildvergleiche bestanden. Die grösste Abweichung betrug 0,0174 Prozent der Pixel bei einer Toleranz von 0,5 Prozent. Der Daten- und Medienfingerabdruck der gemeinsamen Sicherung war `1de681142e696ef3052823e1f4bf30df9e5acce5a61af74d53083c92dc7ff7b1`.

Der Formular-Konflikttest und die gezielten Verlustproben liefen separat. Der Workflow verlangt diese zusätzlichen Nachweise künftig im selben Lauf. Die lokalen Teilnachweise lassen sich nicht als Release-Freigabe verwenden.

## Weitere Prüfungen

- TypeScript ohne Fehler, 42 Redaktionstests bestanden. Release-Checks einschliesslich Systemunabhängigkeit, Docker-Konfiguration, Docker-Sicherheitsrichtlinie und Compose-Konfiguration erfolgreich.
- Isolierte Integrationsprüfungen für Veröffentlichung, alte Freigaben, Seitenbaum, Systemmodule, Projektion, Portabilität, Isolation, Durchsetzung, Contract-Module, Dateisätze, Connector, Beispielerweiterungen, Strukturprofile, Komponentenrelease, Startseiten und externe Links bestanden.
- Strikte OpenSpec-Validierung der Änderungen `harden-editorial-upgrades`, `portal-editorial-preview` und `document-editorial-review` sowie `git diff --check` bestanden.
