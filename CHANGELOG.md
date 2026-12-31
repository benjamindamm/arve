# Changelog

Änderungen an Arve. [CLI](packages/arve-cli/README.md) und [MCP](packages/arve-mcp/README.md) verwenden dieselbe Versionsnummer wie Arve.

## [Unreleased]

## [0.10.0] - 2026-12-31

### Hinzugefügt
- Mit dem Discovery-Skill vergleicht ihr Figma, Confluence und Code. Der Builder ordnet die Ergebnisse den passenden Handbuchseiten zu und hilft beim Erstellen von Entwürfen. Der Katalog zeigt alle 17 mitgelieferten Autoren-Skills samt Vorlagen.
- Die Farbseite berechnet den Kontrast der eigenen Paletten. Der Theme-Vergleich zeigt Auswahl, Fokus und Rückmeldungen in Hell und Dunkel. Mit der Typografieprobe lassen sich Schriftgrössen, Abstände und Ziffern vergleichen.

### Verbessert
- Das Arve-Handbuch bündelt die Anleitungen in fünf Kapiteln. Die bisherigen Adressen führen zu den zugehörigen Abschnitten. Die Navigation trennt das eigene Designsystem von der Arve-Hilfe.
- Die Komponenten stehen in der Navigation alphabetisch und im Katalog nach Aufgaben gruppiert. Alle Gruppen sind gleichzeitig sichtbar. Der UX-Pattern-Katalog durchsucht Entscheidungen, Synonyme und Beobachtungen.
- Die gemeinsamen Vorlagen für Grundlagen, Layouts und Datenvisualisierung führen direkt zu den Themen. Zurück-Links, Kopfzeile und Abstände sind auf kleinen und grossen Bildschirmen einheitlich.

### Hinweise zum Update
- Die Darstellung der Handbuchseiten hat sich geändert. Prüft betroffene Seiten in Studio erneut und erstellt für den nächsten Export einen aktuellen Freigabenachweis. Das statische MCP-Archiv bleibt unverändert.

## [0.9.1] - 2026-12-28

### Behoben
- Studio behält bestehende Seitenfreigaben, wenn sich im Storybook-Lockfile nur Arves eigene Versionsnummer ändert. Änderungen an der Vorschau und ihren Abhängigkeiten erfordern weiterhin eine neue Prüfung.

### Verbessert
- Die Installationsanleitung unterscheidet zwischen der ersten Einrichtung mit `npx arve-cli init` und dem Paketupdate in einem bestehenden Projekt. Sie zeigt auch, wie du das veröffentlichte Archiv für eine Offline-Installation beziehst.
- Die Release-Anleitung beschreibt die Freigabe der CLI über GitHub Actions, die einmalige Einrichtung von npm Trusted Publishing und den Vergleich des veröffentlichten Archivs mit dem geprüften Stand.

## [0.9.0] - 2026-12-28

### Hinzugefügt
- `arve-cli` verbindet vorhandene Storybooks und Markdown-Handbücher. `npx arve-cli init` zeigt vor der Einrichtung einen Plan. `dev`, `studio` und `build` verwenden dieselbe Projektdatei. Die Bibliotheken behalten ihre eigenen Build-Befehle.
- Die statische Studio-Demo zeigt anhand eines Löschdialogs, wie die Redaktion Text und Beispiel vergleicht, zusammenführt und freigibt. Die Auswahl bleibt im Browser.
- Installationsprüfungen mit dem Paketarchiv, unter anderem für Nx mit Angular, Vite, Webpack, pnpm und Yarn Plug’n’Play. CLI und MCP haben getrennte Freigaben für die Veröffentlichung.
- MIT-Lizenz für eigenen Code, Handbuch und Anleitungen. Das CLI-Paket enthält die Rechtehinweise der mitgelieferten Bibliotheken.
- Sechs gemeinsame Vorlagen für Systemstart, Kapitel und Layout-Unterkapitel. Eigene Systeme können mit leeren Kapiteln oder mit Beispielseiten beginnen. Die Quellen enthalten Hinweise für Redaktion und Agenten.
- Die shadcn-Referenz zeigt 69 Komponentenvorschauen, vier Layoutskizzen und 28 durchsuchbare Abläufe. Bei den interaktiven Beispielen lassen sich JSX und passende Projektdateien kopieren oder herunterladen.

### Geändert
- In Arve Studio wählst du Original oder Entwurf direkt über der jeweiligen Vorschau. Die Pfeile unten bleiben beim Wechsel an ihrem Platz. Daneben erscheint jeweils der nächste Schritt.
- Die shadcn-Seite für Toggle Group zeigt verbundene Segmente und die Voreinstellung mit Abstand. Eine gefüllte Fläche kennzeichnet aktive Formate.
- Portal und Handbücher führen von einer Aufgabe zum passenden Abschnitt. Die Suche unterstützt Filter auf kleinen Bildschirmen. Die Kataloge behalten auf dem Rückweg die Auswahl und den Fokus.
- Der Schnellzugriff gruppiert Komponenten nach Aufgabe. Storybook Composition trennt die Auswahl und Story-Argumente gleichnamiger Einträge aus mehreren Bibliotheken.
- GitHub Pages öffnet das Arve-Portal mit Abschnittssuche, Storybook Composition und interaktiven Beispielen. Bestehende shadcn-Links, Downloads und statische MCP-Daten bleiben erreichbar. Die Redaktion läuft separat in Arve Studio.
- Die README zeigt Portal, Suche und den visuellen Vergleich in Studio.

### Entfernt
- Storybook und das optionale Studio sind der einzige aktive Installationsweg. Die bisherige Payload-Anwendung mit Docker, PostgreSQL und den zugehörigen Prüfungen ist im [Archiv](docs/payload-einstieg.md) gesichert.
- Die Bootstrap-Referenz entfällt in den Quellen, Beispielpaketen, Referenzimporten und öffentlichen Ausgaben.

## [0.8.0] - 2026-12-15

### Hinzugefügt
- Handbuch auf Markdown-Basis mit eigenständigem Storybook, Composition und der shadcn-Referenz mit 116 Dokumentationsseiten und 144 Stories.
- Arve-Portal mit systemübergreifender Abschnittssuche, eigener Navigation und 33 Produktanleitungen.
- Arve Studio als lokaler Pilot für visuelle Vergleiche, Rückfragen, einzelne Seitenfreigaben und selektive Übernahme. Ein optionaler Editor unterstützt Textkorrekturen und Bilder.
- Dateibetrieb ohne eigene Datenbank und optionaler Git-Adapter mit Versionsverlauf, Drei-Wege-Vergleich und Schutz bei konkurrierenden Änderungen.

### Hinweise zum Betrieb
- Starte im Ordner `storybook/` mit `npm ci` und `npm run studio:core`. Die Demo verwendet eine eigene Kopie. Bestehende Installationen mit Payload, öffentliche Seiten und ihre Freigaben werden nicht automatisch auf Studio umgestellt.
- Vor einem Kundeneinsatz bleiben Geräte- und Bedienungstests sowie die Anbindung der tatsächlichen Identitäts-, Anbieter- und Auslieferungsdienste offen.

## [0.7.1] - 2026-12-10

### Behoben
- Das Kapitelmenü scrollt auf mobilen Geräten in einem eigenen nativen Bereich. Suche und Schliessen bleiben auch bei wenig Platz und geöffneter Bildschirmtastatur erreichbar.

## [0.7.0] - 2026-12-10

### Hinzugefügt
- Eigenes Pattern „Laden und Fortschritt“ für shadcn und Bootstrap: Autoren-Skill, acht steuerbare Ladefälle, stabile Inhaltsflächen, lokale und globale Sperren sowie messbarer Fortschritt. Bestehende Datenbanken erhalten die neuen Seiten über einen gezielten Entwurfsimport.
- Die Docker-Veröffentlichung liefert zusätzlich die Bootstrap-Handbuchbeispiele und die Ladepattern-Proben als separate Images.

### Verbessert
- Beide Referenzhandbücher Seite für Seite sprachlich überarbeitet: konkrete Gestaltungsregeln, kürzere Erklärungen und verständlichere Beispiele. Die UX-Pattern-Übersicht bietet Suche, Fachseiten und gruppierte Abläufe; Schritte und Beobachtungsgrenzen sind gezielt aufklappbar.
- Alle bisherigen 50 Bootstrap-Seiten nach Autoren-Skills neu ausgearbeitet: klare Quellen, visuelle Proben, lokale Pattern-Abläufe und versioniertes Beispielpaket 1.1.0. Die Referenz enthält jetzt 51 Bootstrap- und 119 shadcn-Seiten.
- Komponentenkatalog mit funktionierenden Kategorien und Suchvorschlägen aus dem jeweiligen Bestand. Mobiler Einstieg, Layoutvergleiche, Feldskizzen und responsive Typografie sind übersichtlicher.
- Autoren-Skills unterscheiden Struktur und Gegenprüfung von konkreten Systemwerten und Seitentexten. Neue Beispiele bleiben auch ohne Einbettung als Textalternative lesbar.
- MCP-Bridge meldet unterstützte Funktionen korrekt, erhält Initialisierungsanweisungen und leitet Listenänderungen sowie Abbruchsignale weiter. HTTP-Protokoll und Bridge haben eigene Tests; daraus folgt keine belegte Behebung einer Copilot-spezifischen Tool-Erkennung.

### Behoben
- Eingebettete Formulare können lokale Submit-Handler ausführen. Geöffnete Dropdowns werden vollständig angezeigt; die Handshake-Frist lazy geladener Beispiele beginnt erst bei Sichtbarkeit.
- Deaktivierte Module zeigen ruhende Inhaltsalternativen. Statische Abrufe erhalten die veröffentlichte Modulkonfiguration aus portablen Exporten.

### Sicherheit
- Contract-Dateisätze sind dauerhaft einem System zugeordnet. Fremde Dateisätze können nicht mehr über Seitenbindungen veröffentlicht werden; Kopien bleiben nach dem Löschen der Ursprungsseite lesbar.
- Dateisatzwechsel invalidieren die Freigabe. Alte Freigabehashes erfordern eine ausdrückliche erneute Prüfung; Veröffentlichen erzeugt keine Freigabe.
- Same-Origin-Beispielcode bleibt auf den datenbankfreien statischen Export begrenzt. Das CMS bindet Beispiele erst nach Origin-Prüfung ein; deaktivierte UI Contracts sperren neue Dateibindungen und Uploads.

### Hinweise zum Betrieb
- Vor dem Update einer bestehenden Datenbank die additive Dateisatz-Migration prüfen und anwenden: `npm run db:contract-asset-sets`, danach `npm run db:contract-asset-sets -- --apply`. Im Runtime-Image die Skripte direkt mit Node ausführen; siehe [Datenbank-Upgrades](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/deployment/database-upgrades.md). Dateien, Seiten und Freigaben werden durch die Migration nicht umgeschrieben.
- Die Referenz-Seeds aktualisieren keine bereits gepflegten Handbuchseiten automatisch. Neue Ladeseiten und überarbeitete Bootstrap-Inhalte werden in bestehenden Installationen bewusst als Entwürfe übernommen; siehe [Ladepattern](docs/handbook/authoring/loading-review.md) und [Bootstrap-Referenz](https://github.com/benjamindamm/arve/blob/f29884c56da39d8343e4f6804bb189428eeb987b/docs/handbook/authoring/bootstrap-reference.md).

## [0.6.2] - 2026-12-10

### Behoben
- Die Live-Bridge bietet einen `--tools-only`-Modus: Sie bewirbt dann ausschliesslich `tools` und leitet keine Resources/Prompts weiter. Der normale Modus bleibt unverändert. Korrektur: Die ursprüngliche Behauptung, dies behebe Copilots Tool-Erkennung zuverlässig, war nicht durch einen Copilot-Test belegt.

## [0.6.1] - 2026-12-10

### Behoben
- Die MCP-Live-Bridge beantwortet `prompts/list` mit einer leeren Liste, wenn der Arve-Server keine Prompts anbietet, statt den Client mit einem Capability-Fehler abzuweisen. Clients wie VS Code sehen die Tools dadurch zuverlässig; Tools und Resources werden weiterhin an den Live-Endpunkt durchgereicht.

## [0.6.0] - 2026-12-10

### Hinzugefügt
- Das MCP-Paket unterstützt den Live-Betrieb: `--remote-url` bzw. `ARVE_MCP_URL` verbindet es als stdio-Bridge mit dem laufenden Arve-Endpunkt `/mcp` und leitet Tools, Resources und Prompts weiter. Der statische, release-gepinnte Modus bleibt der Standard.

## [0.5.1] - 2026-12-10

### Behoben
- Erststart mit Referenzsystemen funktioniert auch ohne gemountete Beispielpakete. Der Referenz-Seed überspringt die Paketauflösung; bis die optionalen Pakete bereitstehen, zeigen die Seiten die Textalternative.
- Der Docker-Smoke prüft die aktuelle Referenzgrösse (120 Seiten inklusive JSON-Import) statt der alten 134.

## [0.5.0] - 2026-12-10

### Hinzugefügt
- Statische Beispiel-Artefakte: shadcn und Bootstrap werden aus ihren Dockerfiles gebaut, als Web-Root extrahiert und same-origin unter `/examples/<paket-id>/<version>/` ausgeliefert. GitHub Pages und der CMS-Container nutzen dieselben Bytes; `check:static` verbietet lokale Iframe-Origins für Pakete mit `static`.
- CMS-Betrieb ohne Beispiel-Container: `ARVE_EXAMPLE_PUBLIC_BASE` schreibt Pakete mit `static` auf vorab gebaute Artefakte um; `compose.static-examples.yaml` mountet Manifeste und Dateien read-only. Eine separate HTTPS-Origin bleibt möglich.
- Produkt-UI auf Tailwind v4 und Base UI: gemeinsame Bausteine für Button, Input, Field, Badge, Dialog, Tabs, Toggle und ScrollArea; Kapitel-Dialog, Katalogsuche, Kopieren, Editorial-Badge, Site-Menü und Portalrahmen migriert. `check:product-ui-boundary` sichert die Grenze zu Inhaltsrenderern und Admin.
- Container-Images nach dem Release: eigener Workflow baut AMD64/ARM64 nativ, prüft den Erststart und veröffentlicht nach GHCR und Docker Hub. Der Quellen-Release bleibt unabhängig und wiederholbar.
- Referenzauswahl beim Erststart: `ARVE_REFERENCE_SYSTEMS=none|shadcn|bootstrap|both` (auch als Liste). Neue Installationen starten mit beiden Systemen zur Orientierung; `none` erzeugt eine leere, aber vollständig eingerichtete Datenbank.
- Der Container-Workflow veröffentlicht zusätzlich die Beispiel-Origins `arve-shadcn-examples` und `arve-bootstrap-examples` für AMD64 und ARM64.
- Design-Systeme lassen sich als Ganzes löschen: Seiten inklusive Versionen, Implementierungen, Contract-Bindings, Modulkonfiguration, Medien und Benutzerrechte in einer Transaktion; Bestätigung per Systemkennung und Audit-Marke.
- Gelöschte Referenzsysteme werden beim Neustart nicht wieder angelegt. `npm run reference:restore -- --system <slug>` stellt sie ausdrücklich wieder her.
- Referenz-Seed für mehrere Systeme; shadcn und weitere Systeme teilen sich Format, Rechte und Löschweg.
- Kanonische Seitenvorlagen für alle Systeme: `overview` und `guide` ergänzt, allgemeiner Freitext (`notes`) für jeden Seitentyp; additive Migration `db:canonical-template-fields`.
- Seitenfelder für Strukturrollen, Kapitelrollen, URL-Bildung und freie Autoren-Skill-Bindung; additive Migration `db:page-structure-roles`.
- Kanonische Seitenhierarchie: eine Startseite, Kapitel unter der Startseite, Grundlagen-Kapitel für Bootstrap, URL-Bildung über `pathMode`; bestehende URLs bleiben stabil (`db:page-hierarchy`).
- Kanonischer Abschnittsrenderer mit Pilot für shadcn- und Bootstrap-Button; Systemstand jetzt im festen Fuss „Quelle und Stand“ statt im Header.
- Komponenteninhalte in die kanonischen Abschnitte migriert (99 Seiten); alte Blöcke bleiben vorerst als Rückfall erhalten. Bootstrap ist als zweites Referenzsystem mit 50 Seiten veröffentlicht.
- Komponentenkatalog aus CMS-Daten: Kategorien als Sammlung, Katalogbeschreibung/Suchbegriffe/Miniaturform pro Seite; derselbe Katalog für shadcn und Bootstrap.
- Globale Arve-Leitfäden aus dem Code: 14 allgemeine Leitfäden unter `/handbuch/wissen`, zweite Sidebar-Sektion „Arbeitshilfen aus Arve“ auf System- und Abschnittsseiten, Verweise pro System kuratiert.
- Alte System-URLs der allgemeinen Leitfäden leiten mit 307 auf `/handbuch/wissen/...` um; die Altseiten sind aus dem öffentlichen Bestand genommen.
- Datenbank-Skill-Bibliothek: eigene Markdown-Skills mit Namespace, Umfang, Dateien und Herkunft; Live-MCP führt sie mit den mitgelieferten Skills zusammen.
- Rechnungsbeispiel liegt generisch unter `/systems/[system]/beispiele/rechnungen`; Navigation und Rücklinks kommen aus dem Systemparameter, nicht aus einem festen shadcn-Pfad.
- Nachprüfung: Guard erkennt auch `slug`-, Objekt-, Slug-Map- und JSX-Systemmuster; externe Related-Links liegen als Seitenquellen vor, System-/Revisionsinhalte sind aus den globalen Leitfäden entfernt. Format-3-Roundtrip inklusive Skillstatus/-revision, Kapitel-Skill-Auflösung und Skill-Limits (20/256 KB/2 MB) sind nachgezogen.
- Referenz-Seeds melden Abweichungen bei Kategorien, Autoren-Skills, Strukturrollen, Katalogfeldern, Darstellungen und Vorlagen, statt sie still zu übernehmen.
- Autoren-Skills haben einen lifecycle: Entwurf/Veröffentlicht (nur veröffentlichte Skills erscheinen in Portal, MCP und Statik), inhaltsbasierte Revision, automatische SHA-256-Prüfsummen, Grössen-/Dateilimits und Löschschutz für gebundene Skills. „Mitgelieferten Skill kopieren“ legt einen Entwurf an; MCP-Aufrufe können auf eine exakte Revision pinnen. Migration `20261209-authoring-skill-status.sql`.
- Globale Leitfäden sind kanonische Seiten: `pageScope: global`, `pageType: guide`, Template-Felder und `notes`, vier Kapitel (Methoden, Barrierefreiheit/Inhalte, Betrieb/Technik, Mitwirken); `/handbuch/wissen` zeigt Kapitel und Leitfäden, jede Seite nutzt dieselbe Abschnittsfolge.
- Suche, `list_documentation_tree` und MCP kennzeichnen globale Treffer mit `scope: global`; `get_global_guidance` liefert die kanonischen Abschnitte. System-/Contract-Revisionen und shadcn-spezifische Regeln wurden aus den globalen Texten entfernt.
- Arbeitshilfen im Admin: geordnete Auswahl mit Kapitelgruppen und Vorschau; unbekannte oder doppelte IDs werden serverseitig abgelehnt.
- Systemunabhängigkeit ist erzwungen: Der Guard prüft System-, Pfad- und Abschnitts-Literale gegen die Seed-Slugs, erkennt auch Regex-Pfade und läuft mit `--enforce` in `check:system-independence` und `check:release`.
- Laufzeitcode ohne shadcn-Sonderfälle: Abschnitts- und Komponentenroute, Navigation, Katalogdaten, Layout-, Farb- und Komponentenstudien, Rechnungsbeispiel und globale Leitfäden beziehen System und Ziele aus Daten. Darstellungen werden über `presentation`-Deskriptoren gebunden (neu `arve.content-layout-*`, Migration `db:presentation-bindings`).
- Katalog ohne kuratierte Code-Map: Kategorien, Beschreibung, Suchbegriffe und Form kommen aus dem CMS; ein drittes System funktioniert ohne Codeänderung.
- Neue Prüfungen `check:canonical-structure` und `check:page-hierarchy`; der Guard meldet keine Laufzeitverstösse mehr.
- Struktur ist vor der Veröffentlichung verbindlich: Pflicht-Seitentyp, keine fremden Abschnittsbereiche, keine Blöcke mit unbekanntem `sectionKey`; Entwürfe bleiben frei speicherbar.
- Kanonische Hierarchie serverseitig: genau eine Startseite, Kapitel unter der Startseite, Unterkapitel nur unter dem Layout-Kapitel; die Elternauswahl im Admin folgt denselben Regeln. Migration `db:canonical-hierarchy` hebt bestehende Container-Seiten zu Unterkapiteln.
- Freie Blöcke können über `sectionKey` an einen kanonischen Abschnitt gebunden werden; der Renderer gruppiert sie dort, ungebundene Blöcke bleiben in bisheriger Reihenfolge. Additive Migration `scripts/migrations/20261209-block-section-keys.sql`.
- Der Freigabe-Hash umfasst jetzt Strukturrolle, Kapitelrolle, URL-Bildung, Skill-Bindung und Katalogfelder; Strukturänderungen verlangen eine neue Prüfung. Migration `db:publication-hashes` übernimmt bestehende Freigaben ohne Inhaltsänderung.
- MCP und Live-Lesen zerstören nicht mehr die gemeinsame Payload-Instanz beim Lesen der Autoren-Skills.
- Seed-Normalisierung: Format 1 und 2 werden beim Lesen auf das Format-3-Modell gebracht (Seitentyp-Abschnitte, `notes`, Struktur-/Kapitelrolle, `pathMode`, Skill-Bindungszustand, Katalogfeld, Status). Fehlende Werte bleiben leer statt erfunden.
- Export/Import in Seed-Format 3: Katalogkategorien, Katalogfelder, globale Leitfäden-Verweise, Strukturrollen und Autoren-Skills; Referenzsysteme ohne veröffentlichte Startseite werden als Entwürfe mitgeführt und nie veröffentlicht. Entwürfe bleiben aus Portal, Statik und MCP ausgeschlossen.
- Bootstrap 5.3.9 als zweites Referenzsystem **ohne UI Contracts**: 50 Seiten, 30 offline gebündelte Beispiele, eigene Suche und MCP-Ausgabe. Belegt die Optionalität der Contract-Dateien.

### Hinweise zum Betrieb
- Bestehende Datenbanken additiv migrieren: `db:seed-tombstones` (mit `--apply`).
- Die in den Einträgen genannten weiteren `db:*`-Migrationen vor dem Update anwenden; der Container führt sie nicht automatisch aus.
- Mit dem Release werden die Container-Images für Arve und die Beispiel-Origins veröffentlicht. `latest` zeigt danach auf diese Version.

## [0.4.0] - 2026-12-08

### Hinzugefügt
- Modulare Design-System-Basis: versionierte Systemkonfiguration pro Design-System, Registry für native Module, Rechte- und Freigabeprüfung, Exportformat v2 und portable Block-IDs. Bestehende Inhalte, Slugs und Freigaben bleiben erhalten.
- Native Proben-Module für Farbe, Typografie, Abstände, Layout und Komponenten; UI-Contracts sind pro System optional zuschaltbar.
- Strukturprofile: deklaratives Standardprofil, Vorschau und idempotente Anlage leerer Entwürfe; Admin-Panel „Strukturprofil“.
- Externe Beispiele: versioniertes Paketmodell mit Manifest, begrenztem Props-Schema, Protokoll und isoliertem Host; URL-Embeds mit admin-gepflegter Origin-Allowlist; `extension:csp`-Generator für Beispiel-Origins.
- Referenzpaket `dev.arve.shadcn-examples@1.0.0` mit 69 bedienbaren shadcn-Beispielen, eigenem Container und gemeinsamem Referenz-Stack (`compose.reference.yaml`).
- Contract-Dateien pro Komponente in der Datenbank, mit festen Admin-Feldern für technisches Interface, Tokens/CSS, Verhalten und Accessibility; Export und MCP liefern Einzeldateien.
- Versionierte Seitendarstellungen (Pilot Grundlagenübersicht) mit expliziten Darstellungskarten und Legacy-Fallback.
- Suchmetadaten pro Seite: begrenzte Synonyme, Aufgaben- und Quellenbeziehungen als veröffentlichter Inhalt; Live-Suche, MCP und statische Ausgabe nutzen dieselbe Projektion. Die historischen Sonderzuordnungen liegen als Seed in den shadcn-Seiten.
- Autoren-Skills als versionierte Pakete: Manifest mit Namespace, exakter Version und Datei-Hashes, ausschliesslich Markdown, Realpath- und Grössenprüfung; Herkunft in Portal und MCP, Installationsprüfung für Profil-Empfehlungen.

### Verbessert
- Referenzbeispiele auf die Standard-shadcn-Bibliothek umgestellt; Angular/Spartan aus Demos, Abhängigkeiten und Referenzinhalt entfernt.
- Admin: Beispiel-Picker mit Vorschau, Profil-Panel, Contract-Upload mit Feldprüfung und Seitenbaum.
- MCP und statische Ausgabe nutzen dieselbe veröffentlichte Auflösung für Module, Beispiele und Contract-Dateien; `static:capture` löst Beispiele beim Export auf.
- Erststart: Das Basis-Schema wird einmal eingespielt; die Referenz ist in Sekunden statt Minuten verfügbar.

### Behoben
- Beispiel-Overlays (Popover, Dialoge, Menüs, Toasts) reservieren im iframe ausreichend Platz; der Fehlerzustand bietet „Erneut versuchen“.
- Statische Seiten-Contract-Assets verlinken korrekt auf `/contracts/page/<revision>/…`.

### Hinweise zum Betrieb
- Bestehende Datenbanken additiv migrieren: `db:module-configurations`, `db:page-block-ids`, `db:profile-chapter-key`, `db:extension-origin-blocks`, `db:extension-example`, `db:contract-asset-sets`, `db:external-embeds`, `db:presentation-pilot` und `db:search-metadata` (jeweils mit `--apply`).
- Release veröffentlicht keine vorgebauten Container-Images mehr. Betreiber bauen aus dem gewünschten Tag mit `docker compose ... up -d --build --wait`; der Release enthält Compose-Datei, Umgebungsbeispiel und MCP-Paket.
- Der Referenz-Stack ist lokal: `docker compose -f compose.reference.yaml up --build`. Produktions-Origins benötigen HTTPS; die Referenz-Manifeste nutzen die Entwicklungsausnahme für localhost.

## [0.3.0] - 2026-12-08

- Versionierte Container-Images aus Docker Hub für Linux AMD64 und ARM64, mit geprüftem Erststart, JSON-Import, MCP und Erhalt von Inhalten beim Neustart. Deployment verwendet ein fertiges Image statt eines lokalen Builds.
- Sicherheitsprüfung des fertigen Images mit Veröffentlichungssperre für behebbare hohe/kritische Lücken und schwere Secret-Funde; SBOMs und Scanberichte pro Architektur. Globale Build-Werkzeuge werden nicht im Runtime-Image benötigt.

- Autoren-Einstieg mit direktem Weg zum Seitenbaum, kontextbezogenem Rückweg aus dem Editor und aktualisierten Anleitungen. Themenwahl und nachgeladene Originaldateien bei Autoren-Skills; systembezogene Live-Beispiele, gesperrte Freigabeauswahl für Autoren und zentrale MCP-Release-Links.

- Seitenbaum pro Design-System im Admin mit Suche, Status, Unterseiten und Einordnung als Entwurf. Bestehende Veröffentlichungen bleiben erhalten; ungültige Elternbezüge und Zyklen werden auch im Editor verhindert.

- Seiteneditor mit getrennten Bereichen für Inhalt, Quellen und Einstellungen; deutsche Admin-Bedienung, gruppierte Bausteine mit Vorschaubildern, benannte Einträge und Farbauswahl. Bestehende Datenpfade bleiben erhalten.

- CMS-Komponentenproben für Varianten und Zustände mit eigenen Darstellungswerten, validierten Vergleichen und vollständigem MCP-Abruf; allgemeiner Komponenten-Autoren-Skill.

- Allgemeine CMS-Layoutprobe mit eigenen Bereichen, vier Anordnungsfamilien, breiten/schmalen Schemata, Geometrieprüfung und vollständigem MCP-Text; Layout-Autoren-Skill ergänzt.

- Wiederverwendbare Typografieproben für Rollen, Schnitte und Textzusammenhänge sowie Abstandsskalen und Feldgruppenskizzen; eigene Werte im CMS, im Portal und über MCP, mit aktualisierten Autoren-Skills.

- Wiederverwendbare CMS-Bausteine für eigene Farbproben und Kontrastvergleiche mit berechneten Ergebnissen, Ausgabe über Portal und MCP sowie aktualisiertem Farb-Autoren-Skill.

- JSON-Download pro Design-System in der Admin-Oberfläche, mit Rechteprüfung und Auswahl des gespeicherten oder veröffentlichten Standes.

- Schreibgeschützter JSON-Export eines frei gewählten Design-Systems aus der Datenbank, kompatibel mit dem Erstimport.

- Validierter JSON-Erstimport über `.env`, atomarer Importnachweis und Schutz bestehender Inhalte beim Neustart.

- Dockerfile und Compose-Deployment mit konfigurierbarer Datenbank, dauerhaftem Upload-Speicher und Healthcheck.
- Erstaufbau der Referenz funktioniert auch im Produktionsmodus; vorhandene Inhalte bleiben beim Neustart erhalten.
- Kürzere README mit Arve-Logo und getrennten Einstiegen für Autoren-Skills, Redaktion und Betrieb.
- Interaktionsgrundlagen mit visuellen Zustandsvergleichen, Fokusringen und optionaler Flying-Focus-Probe; zugehöriger Autoren-Skill.

## [0.2.0] - 2026-11-30

Erste gemeinsam versionierte Arve-Basis mit MCP-Paket. Die bisherige Entwicklungsnummer war `0.1.0`; das veröffentlichte MCP-Paket `mcp-v0.1.0` bleibt unverändert. Frühere Änderungen bleiben in der Git-Historie nachvollziehbar.

### Hinzugefügt

- Mehrere Design-Systeme mit eigenem Seitenbaum und editierbaren Inhalten in Payload CMS.
- shadcn-Referenz mit Grundlagen, Layouts, UX-Patterns und 69 Komponentenseiten; Import als Ausgangspunkt für eigene Systeme.
- Autoren-Skills für die Ausarbeitung von Handbuchinhalten und Zugriff über MCP.
- Redaktionelle Zustände, Rechte je Design-System, Seitenversionen und protokollierte Freigaben.
- Optionale UI-Contracts-Anbindung mit Registry, importierbaren Paketen und frei zugeordneten Komponentenseiten.
- Statischer Export für GitHub Pages und versionierte JSON-Daten für das separat installierbare MCP-Paket.
- Externe Quellen wie Figma und Storybook als Links im Seitenkopf.
- Zentraler dokumentierter Komponentenrelease je Design-System mit optionalen Bibliotheksständen, Anzeige im Seitenkopf und Zugriff über MCP sowie statische Exporte.
- Zentrale Arve-Versionsangabe im Menü und statischen Export; geprüfter Ablauf für Changelog und GitHub-Releases.

### Verbessert

- Kontrastbeispiele zeigen Verwendung, Farbpaar, Messwert und Ziel gemeinsam, auch in schmalen Ansichten.
- Der Farben-Autoren-Skill fordert sichtbare Ergebnisse und ausdrücklich offene Prüfungen statt allgemeiner Kontrasttexte.

### Behoben

- Der Komponentenrelease-Test erzeugt die benötigte MCP-Oberfläche selbst, damit er auch in einer frischen CI-Umgebung läuft.

### Hinweise zum Betrieb

- GitHub Pages zeigt den aktuellen Stand von `main`. Ein Arve-Release erstellt keine zusätzliche Website.
- Bestehende Datenbanken benötigen je nach Ausgangsstand die im README beschriebenen Erweiterungen, für den zentralen Komponentenrelease insbesondere `npm run db:component-release -- --apply`. Ein Code-Release enthält weder Datenbanksicherung noch vollständige Seitenhistorie.
