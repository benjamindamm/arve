## Context

Arve 0.3.0 registriert Inhaltsblöcke und Darstellungen fest im Build. Der vorhandene UI-Contracts-Connector ist bereits ein Payload-Plugin. Er ist jedoch global eingebunden; sein Config-Schalter kann kein Design-System einzeln steuern. Quellen und Einschränkungen: [analysis.md](analysis.md).

**Dieses Dokument beschreibt den Zielzustand.** Vorgeschlagene Namen, Datenfelder und Verzeichnisse existieren noch nicht. Es werden weder Unternehmenspakete installiert noch Datenbanken verändert.

## Goals / Non-Goals

Ziel: Ein Standard-Arve-Image bietet native Plugins und Inhaltsblöcke. Pro Design-System werden verfügbare Funktionen bewusst gewählt. Eigene Beispiele kommen aus getrennten Projekten. Menschen und Agenten erhalten denselben veröffentlichten Stand.

Nicht Ziel: beliebigen Servercode aus der Datenbank laden, einen Plugin-Marktplatz betreiben, Design-Systeme als private Mandanten isolieren oder eine Entwicklungs-Workbench in Arve einbauen. Arve beschreibt und zeigt; IDE, Framework-Projekt und Workbench entwickeln Implementierungen.

## Decisions

### 1. Plugins liefern Fähigkeiten, Inhaltsblöcke speichern deren Verwendung

Ein **Arve-Plugin** ist die technische Implementierung eines Funktionsmoduls. Ein natives Plugin verwendet Payloads Config-Erweiterung und liefert seine Beiträge über einen gemeinsamen Arve-Descriptor. „Modul“ bezeichnet diese Fähigkeit im Produkt und ihre Aktivierung pro System. Keine zweite parallele Plugin-Registry bauen.

Ein Plugin kann mehrere Inhaltsblöcke liefern, etwa Farbpalette und Kontrastvergleich. Es kann auch nur eine Integration liefern: UI Contracts benötigt keinen künstlichen Pflichtblock. Jeder Block gehört genau einem registrierten Plugin oder dem Kern. Der Block speichert Seiteninhalte; seine Darstellung wählt der Blocktyp über die Registry, nicht über ein Datenfeld im Block. Der Plugin-Descriptor enthält Code und Metadaten.

| Ebene | Zuständigkeit | Änderbar ohne neuen Arve-Build? |
| --- | --- | --- |
| Natives Payload-/Arve-Plugin | Schema, Hooks, Serverrechte, Renderer, Projektion | Nein, neuer Standard-Release nötig |
| Systembezogene Aktivierung | Freigegebene Auswahl installierter Plugins und Einstellungen | Ja, im CMS |
| Inhaltsblock | Werte, Beschriftungen und Beispielbindungen einer Seite | Ja, im CMS |
| Externes Beispielpaket | Manifest, Props-Schema, separat gebaute Browser-Anwendung | Ja, über Paketbereitstellung und CMS-Bindung |
| Strukturprofil | Empfohlene Kapitel, Autorenfragen und Plugin-Auswahl | Ja, deklarativ und versioniert |

Alle nativen Schemas werden beim Start registriert, auch wenn ein Plugin für ein System deaktiviert ist. Aktivierung verändert keine Tabellen. Ein Config-Plugin pro Request ein- oder auszuschalten wäre falsch. Ein separates Firmen-Payload-Plugin bleibt möglich, benötigt aber ein eigenes Image und gehört nicht zum hier versprochenen Weg ohne Imageänderung.

### Anschaulich: vom Plugin zur Seite

```mermaid
flowchart TD
  P["Natives Arve-/Payload-Plugin im Standard-Image"] --> R["Gemeinsame Registrierung"]
  R --> B["Inhaltsblock-Typen und Editor"]
  R --> V["Darstellung und semantische Projektion"]
  C["Freigegebene Konfiguration pro System"] --> A["Zentrale Zustandsauflösung"]
  R --> A
  B --> D["Seite mit eigenen Blockwerten in der DB"]
  D --> O["Veröffentlichter Datenstand"]
  A --> O
  V --> O
  O --> H["Portal"]
  O --> M["MCP und statischer Export"]
  E["Separates Referenz-Beispielprojekt"] --> X["Versioniertes Manifest und Browser-Artefakte"]
  X --> G["Generischer Beispielblock im nativen Plugin"]
  G --> D
```

**Fall A – Farbproben:** Das Plugin `arve.color-specimens` liefert die vorhandenen Blocktypen `colorPalette` und `contrastComparison`. Ein Herausgeber aktiviert es für System A. Ein Autor fügt eine Farbpalette auf dessen Farbseite ein und pflegt dort eigene Werte. System B bleibt unverändert. Nach der Deaktivierung in A verschwinden weder Farbseite noch Werte; der bestehende Inhalt ist ruhend lesbar und neue Proben sind gesperrt.

**Fall B – Firmenkomponente:** Ein getrenntes Projekt (jedes Framework, etwa Angular oder React) importiert die echte Firmenbibliothek und baut ein Beispiel. Ein Administrator stellt dessen Manifest und versionierte Browser-Assets bereit. Ein Autor wählt im generischen Beispielblock Paket, Version und Eintrag aus. Auf der Seite werden nur Bindung, Props und Alternative gespeichert. Arve lädt keinen Firmen-Servercode. Ein Contract kann zusätzlich verknüpft werden, ist aber keine Voraussetzung.

**Fall C – Bestehendes Storybook:** Ein Unternehmen mit bestehendem Storybook kann dessen statischen Build als Beispielpaket nutzen: Ein Storybook-Addon gibt kuratierte Stories als Manifest-Einträge aus (begrenztes Props-Schema aus ausgewählten Args) und fügt dem Build eine Protokoll-Adapter-Seite hinzu, die `arve-extension` spricht und die Story als verschachtelten iframe derselben Origin einbettet; die Storybook-Origin wird damit zur Beispiel-Origin. Voraussetzung bleiben eigene Origin, unveränderliche Versionierung und die üblichen Grenzen. Der Adapter ist an Storybook-Hauptversionen gekoppelt und wird entsprechend versioniert; fehlt eine kompatible Adapterversion, greift die gespeicherte Alternative. Das ist Werkzeuging – die Basisarchitektur bleibt unverändert.

**Nicht tun:** Für jede Firmenkomponente einen neuen Payload-Block mit eigenem Import in Arve anlegen. Das würde wieder einen individuellen Image-Build verlangen. Neue native Fähigkeiten und generische externe Beispiele sind zwei bewusst unterschiedliche Erweiterungswege.

### 2. Ein gemeinsamer Plugin-Descriptor statt verstreuter Listen

Vorgeschlagener Ort: `src/modules/` mit `definition.ts`, `registry.ts`, `resolve.ts`, Payload-Adapter und nativen Plugin-Implementierungen. Die bestehende UI-Contracts-Integration wird adaptiert, nicht neu geschrieben. Die Adaption nutzt ausschliesslich öffentliche Payload-APIs (Collections, Felder, Hooks, Access, Versionen); Payload wird weder gepatcht noch geforkt und bleibt updatebar. Eigene Migrationsannahmen beschränken sich auf additive, dokumentierte Schritte.

Ein Descriptor enthält eine stabile ID, exakte Implementierungsversion, `moduleApiVersion`, kompatible Abhängigkeiten und optionale Beiträge: Payload-Config, Blocktypen, Admin-Metadaten, Renderer, semantische Projektion, Skill-Referenzen und Beispielkatalog. Funktionen stammen ausschliesslich aus vertrauenswürdigem Build-Code. Externe JSON-Dateien können keine Hooks oder Funktionen registrieren.

Der Payload-Adapter registriert Schema und Admin-Komponenten; der Portal-Adapter verwendet dieselben Blockzuordnungen. Suche, MCP und Export verwenden die semantische Projektion derselben Registrierung. Ein sichtbarer Baustein ohne Agenten-/Textalternative darf nicht neu freigegeben werden. Unbekannte Blocktypen erhalten einen ausdrücklichen Fehler-/Fallbackpfad, statt zufällig als Empfehlung gerendert zu werden.

Doppelte Plugin-IDs, kollidierende Block-Slugs und zyklische oder inkompatible Abhängigkeiten scheitern bei der Validierung. Neue Aktivierungen verwenden exakte Versionen. Native Versionsnummern müssen nicht unabhängig vom Arve-Release gepflegt werden; zunächst können sie dessen exakten Stand übernehmen. API-Version und Paketversion bleiben getrennte Begriffe.

### 3. Eigene veröffentlichte Konfiguration pro Design-System

Vorgeschlagene Sammlung: `SystemModuleConfigurations` (Slug `system-module-configurations`), genau ein logischer Datensatz pro System mit Payload-Entwürfen und Historie wie bei Seiten (`versions: { drafts: true, maxPerDoc: 0 }`). Felder: `designSystem` (Beziehung, erforderlich, eindeutig und nach Anlage unveränderlich), `modules` als Array von Bindungen `{ moduleId, moduleVersion, moduleApiVersion, enabled }` — `enabled` ohne Default als bewusste Wahl, `moduleApiVersion` wird bei der Aktivierung als geprüfte Modul-API notiert, `settings` entfällt in Phase 1 und wird additiv ergänzt, sobald das erste Modul benannte Einstellungen benötigt; kein freies JSON — sowie `editorialStatus` mit derselben Notizregel wie Seiten (optionale `editorialNote`, bei „Zu klären" erforderlich) und `publication` aus denselben Bausteinen wie Seiten. Die optionale Profilbindung `profile` entsteht erst in Phase 2 als exakt gepinnte Textbindung `{ profileId, profileVersion }` – keine Beziehung, da Strukturprofile deklarative Dateien sind und keine CMS-Sammlung bilden.

Freigabeoberfläche nach Prüfung der bestehenden Publikationsprimitive: `contentHash` erhält eine dritte Pickliste (`designSystem`, `modules`, später um `profile` ergänzt), sodass Bindungsänderungen die Freigabe zurücksetzen; Kanonisierung und Normalisierung bleiben unverändert. `capturePublicationIntent` erhält eine dritte Sperrenkennung nach bestehendem Muster (vorgeschlagen: `198737`), `enforcePublication` einen dritten Sammlungszweig mit Besitzerfeld `designSystem` ohne die Seitenprüfungen für Startseitenlinks, Medien und Elternseiten, und `recordPublicationEvent` erweitert `documentType` um `system-module-configurations`, leitet das System dafür unmittelbar aus `designSystem` ab (nicht über `componentPage`) und behält die Aktionsliste unverändert. Schreibregeln: Anlegen nur mit zielbezogener Rechteprüfung für das Zielsystem (`hasSystemRole(req.user, data.designSystem, 'publisher')`, Muster `pageAccess.create`), Ändern über `scope(req.user, 'designSystem', 'publisher')`, Lesen veröffentlicht öffentlich und Entwürfe redaktionell nach dem `pageRead`-Muster, Versionslesezugriff für System-Autoren, Löschen gesperrt (`delete: () => false`) und Zurückziehen der Veröffentlichung abgelehnt – der zuletzt veröffentlichte Stand bleibt wirksam –, da beides still auf Legacy-Verhalten umschalten würde; bewusste Rückkehr bleibt ein Migrationsschritt. Autoren bearbeiten Seiten, nicht die Modulauswahl. Die Publikationslogik wird damit bewusst erweitert, nicht durch eine zweite Freigabemaschinerie ersetzt.

Administratoren bestimmen installierte Plugins, zugelassene Pakete und vertrauenswürdige Origins. System-Herausgeber bearbeiten und veröffentlichen ihre Auswahl innerhalb dieser Grenzen. Aktivierung bedeutet das Setzen einer `enabled`-Bindung in einem Konfigurationsentwurf; öffentlich wirksam wird sie erst mit dessen Veröffentlichung. Beim Speichern werden nur neue oder geänderte Bindungen geprüft; unveränderte Bindungen, deren Paket inzwischen fehlt oder inkompatibel ist, blockieren keine anderen Änderungen und bleiben als `unavailable` erhalten, bis sie bewusst entfernt oder ersetzt werden. `unavailable` im Betrieb entsteht durch Umgebungsänderungen, nicht durch Speichern. Autoren verwenden aktivierte Beiträge; Leser sehen nur die veröffentlichte Konfiguration. Bestehende rollenbezogene Systemgrenzen bleiben erhalten.

Ein zentraler Resolver kombiniert installierte Registrierung, freigegebene Systemkonfiguration und betriebliche Sperren. Er unterscheidet `enabled`, `disabled`, `unavailable` und `blocked`; die Konfiguration selbst ist zusätzlich Entwurf oder veröffentlicht. `unavailable` bedeutet fehlendes oder inkompatibles Paket oder eine nach einem Arve-Upgrade abweichende Modul-API, nicht bewusst deaktiviert. Native Bindungen lösen über die Modul-API-Kompatibilität auf: Deklariert das installierte Plugin dieselbe `moduleApiVersion` wie die bei der Aktivierung notierte, bleibt die Bindung ohne neue Freigabe aktiv; eine abweichende API-Version ergibt `unavailable`. Die gepinnte `moduleVersion` ist Nachweis, kein Auflösungskriterium. Externe Pakete bleiben exakt gepinnt, weil ihre Artefakte unveränderlich sind. Betriebliche Sperren meinen die administrative Sperrung externer Origins aus Phase 3; eine davon unabhängige Sperrfläche für native Module gibt es nicht, weshalb `blocked` vor Phase 3 unerreichbar ist. Eine betriebliche Originsperre darf externe Ausführung sofort stoppen, verändert aber keine Inhalte oder redaktionellen Freigaben.

Öffentliche Leser verwenden niemals den neuesten Konfigurationsentwurf. Eine neue Modulfreigabe ändert den Snapshot-Stand; sie schreibt nicht nachträglich Seiteninhalte oder deren Freigabehashes um. Inhalts- und Konfigurationsfreigabe bleiben unterscheidbar.

### 4. Deaktivierung erhält Inhalte

Deaktiviert bedeutet: keine neuen Verwendungen und keine aktive Integrationsausführung. Bestehende Texte und semantische Angaben bleiben lesbar. Interaktive Proben und externe Browser-Beispiele erhalten eine ruhende, verständliche Alternative mit Zustandsangabe. Vorhandene veröffentlichte Contract-Daten bleiben im Handbuch lesbar; keine neuen Connector-Aktionen für dieses System.

Admin-Auswahl und serverseitige Schreibprüfung greifen gemeinsam. Ein vorhandener deaktivierter Block bleibt unverändert speicherbar, wenn jemand beispielsweise nur den Seitentitel ändert. Neue Blöcke oder Veränderungen an dessen Plugin-Daten werden abgelehnt; explizites Entfernen ist erlaubt. Die Prüfung vergleicht alte und neue Teilbäume anhand stabiler Block-IDs nach folgendem Identitätsmodell: Payload vergibt bereits eine eingebaute ID je Blockelement; sie dient dem Teilbaumvergleich auf dem Schreibpfad. Zusätzlich erhält jeder Block ein additives, administrativ verstecktes Feld `blockId` als portable Identität, weil der heutige Exportpfad eingebaute `id`-Schlüssel entfernt (belegt in `scripts/lib/export-system.ts`); `blockId` wird serverseitig beim ersten Speichern erzeugt und bleibt bei Umordnungen erhalten. `blockName` bleibt das bestehende redaktionelle Namensfeld und bereits öffentlicher Abschnitts-Bezeichner; es ist kein Ersatz für `blockId`. Bestehende Blöcke ohne ID fallen auf einen dokumentierten Vergleich über Blocktyp und Inhalts-Hash zurück, nicht auf die Position, damit legitime Einfügungen und Umordnungen keine False Positives erzeugen. REST-, GraphQL- und Local-API-Schreibwege dürfen das nicht umgehen. Der bestehende vertrauensvolle Local-Pfad ohne Benutzer – heute Grundlage des Imports – wird nicht still erweitert: Modulprüfungen gelten auch dort, ausgenommen ein explizit benannter Migrationskontext (vorgeschlagen `req.context.arveModuleMigration`), den ausschliesslich geprüfte Import-/Bootstrapskripte setzen dürfen.

Reaktivierung stellt die gespeicherten Werte wieder bereit. Das Zurückziehen einer Seite erfolgt separat über den Veröffentlichungsablauf. Weder Deaktivierung noch fehlende Installation löscht Daten, Versionen oder Quellenbindungen.

### 5. Bestandsmodus vor Migration

Solange ein System keinen veröffentlichten Modulkonfigurationsstand besitzt, gilt ein ausdrücklich benannter Legacy-Kompatibilitätsmodus mit bisherigem Verhalten; ein vorhandener, aber unveröffentlichter Konfigurationsentwurf beendet ihn nicht. Die Regel gilt einheitlich für bestehende und für später neu angelegte Systeme. Keine opportunistische Deaktivierung optionaler Funktionen beim ersten Start. Eine Migration berechnet zunächst einen Bericht und einen Konfigurationsentwurf, ohne neue Freigaben zu erfinden. Nach Prüfung kann ein Herausgeber diesen veröffentlichen. Das Zurückziehen einer veröffentlichten Konfiguration ist gesperrt: Der zuletzt veröffentlichte Stand bleibt wirksam, bis ein neuer ihn ersetzt. Nur so kann das Wegfallen einer Konfiguration deaktivierte Module nicht still reaktivieren.

Bestehende `blockType`-Werte, Feldpfade, Demoschlüssel, IDs und URLs behalten ihre Bedeutung. Die fest eingebauten shadcn-Studien bleiben über einen Adapter erreichbar. Sie werden nicht pauschal in generische Unternehmensblöcke umgeschrieben. Der zusätzliche shadcn-Filter in der Demo-Datenprojektion muss bei einer späteren generischen Bindung bewusst ersetzt werden.

Das Referenzsystem bleibt bewusst hybrid: Ausführbare Artefakte – Renderer, Demo-Komponenten und der Demo-Katalog – sind Build-Code; Seiten, Texte, Blöcke, `demo`-Schlüssel und Freigaben liegen in der DB; der Erststart seedet das Referenzsystem über `ARVE_BOOTSTRAP_REFERENCE`. Eine Migration des ausführbaren Codes in Daten findet nicht statt – sie widerspräche dem Verbot, Code aus Daten zu laden. Der Adapter leistet je Ebene: Legacy-Seiten behalten ihre `demo`-Schlüssel, die über den registrierten Beispielkatalog auflösen; der bisher systemgebundene `shadcn`-Vergleich wird durch dieselbe Auflösung ersetzt; Präsentations- und Navigations-Sonderfälle bleiben beim Folgevorhaben `decouple-page-presentations`. Der frühere Demo-Katalog (vier Angular-Studien) bleibt für bestehende `demo`-Schlüssel lesbar; die Referenzbeispiele der shadcn-Seiten laufen als versioniertes Paket über `arve.external-examples`. Neue Systeme erben die systemgebundenen Demo-Einträge nicht.

### 6. Strukturprofile geben Fragen vor, keine Firmenantworten

Profile besitzen stabile Kapitel-Schlüssel, exakte Profilversionen, Seitentypen, Skill-Referenzen und Empfehlungen für Plugins. Strukturprofile sind deklarative, versionierte Dateien: Standardprofile liefert das Arve-Projekt mit, zusätzliche entstehen über einen Deployment-Bereich analog zu Paketmanifesten, und die Aufnahme validiert sie gegen die Registry. Es gibt keine CMS-Sammlung und keinen Autorenpfad für Profilinhalte. Das erste Standardprofil (vorgeschlagene ID `arve.standard-handbook`) liegt in der Verantwortung des Arve-Projekts, orientiert seine Kapitel-Schlüssel an den vier vorhandenen Seitentypen und enthält ausschliesslich Fragen; die fachliche Überprüfung vor jeder Veröffentlichung liegt bei der betreuenden fachlichen Seite, nicht bei Agenten. Die Zuordnung von Seiten zu Profil-Kapiteln erfolgt über ein additives Feld `profileChapterKey` je Seite, das bei bestätigter Anwendung gesetzt wird; Vorschau, Unterschiedsdarstellung und idempotente Wiederholung vergleichen über dieses Feld, nicht über Slugs, Namen oder Seitentypen. Vorschau und Anwendung sind Autorenarbeit (Schreibrechte für Seiten des Systems); das Setzen der Profilbindung auf der Konfiguration bleibt Herausgebersache. Profile erzeugen ausschliesslich Seiten der vier Vorlagen-Seitentypen (Grundlage, Layout, Pattern, Komponente); `overview`- und `guide`-Seiten erzeugt kein Profil. Eine Vorschau zeigt neue, bereits zugeordnete und nicht anwendbare Seiten. Erst Bestätigung erzeugt fehlende leere Entwürfe mit Autorenfragen. Ein Kapitel kann ohne interaktiven Proben-Plugin existieren.

Aktualisierungen werden als Unterschied dargestellt; sie überschreiben keine Fachtexte, Titel, URLs oder Freigaben. Eine erneute Anwendung derselben Profilversion erzeugt keine Duplikate. Eigene Abweichungen sind zulässig. Herkunft und Version bleiben nachvollziehbar. shadcn ist Anschauungsmaterial, kein einzukopierender Inhaltsstandard.

### 7. Externe Pakete über einen generischen Inhaltsblock

Das native Plugin `arve.external-examples` liefert einen einzigen allgemeinen Block, hier vorgeschlagen als `extensionExample`. Dieser bindet Paket-ID, exakte Version, Entry-ID, Props-Schemaversion, validierte Props sowie eine gespeicherte Text-/Datenalternative. Der Name ist ein Entwurf, keine bereits vorhandene API.

Ein Paket enthält ein deklaratives Manifest mit Formatversion, ID, Version, Arve-API-Kompatibilität, Beispiel-IDs, Framework-/Bibliotheksangaben, begrenztem Props-Schema und unveränderlichen Darstellungs-URLs. Ein separater Unternehmens-Build erstellt die tatsächlichen HTML-/CSS-/JS-Artefakte. So kann eine Anwendung echte Bibliothekskomponenten importieren und deren Tokens verwenden, etwa eine Angular- oder React-Anwendung. Arve verlangt keine Portierung auf einen bestimmten Stack.

Die erste Paketaufnahme liest geprüfte Manifeste aus einem schreibgeschützten Deployment-Verzeichnis. Ein möglicher späterer Variablenname wäre `ARVE_EXTENSION_PACKAGES`; er ist heute **nicht implementiert**. Administratoren registrieren vertrauenswürdige Pakete; Herausgeber binden freigegebene Einträge im System. Kein ZIP-/npm-Upload im CMS, kein Laufzeit-`npm install`, kein `eval`, keine beliebigen URL-Fetches aus Autorenfeldern. Konkrete Feld- und Grenzwertskizzen stehen im Abschnitt „Phase-3-Verträge (Entwurf)“.

Der Props-Editor unterstützt zunächst eine dokumentierte Teilmenge: String, Zahl, Boolean, Enum und begrenzte Objekte/Listen. Unbekannte Typen, ausführbare Ausdrücke, externe Schema-Referenzen und übergrosse Werte werden zurückgewiesen. Die Schema-Unterstützung und ihre Grenzen sind selbst versioniert. Freie Tokens/CSS/JavaScript sind kein Props-Ersatz.

Paket- und Handbuchkomponenten werden über explizite stabile IDs verknüpft. Unterschiedliche Namen sind erlaubt; automatische Namensähnlichkeit ist höchstens ein unbestätigter Vorschlag. Die Verknüpfung zu UI Contracts bleibt eine weitere optionale Bindung.

### 8. Browser-Ausführung isolieren

Ein echter externer Renderer läuft in einem iframe auf einer **anderen Origin** als CMS und Portal. HTTPS und eine administrative Origin-Allowlist sind erforderlich; die Allowlist wird aus der Paketregistrierung abgeleitet (siehe „Phase-3-Verträge (Entwurf)“). Sandbox und CSP erlauben nur die benötigten Fähigkeiten; Navigation des Elternfensters, Popups und Downloads bleiben standardmässig gesperrt. `allow-scripts` zusammen mit `allow-same-origin` darf nicht für vom CMS-Origin geladene fremde Inhalte verwendet werden. Für Inhalte von der getrennten Beispiel-Origin ist `allow-same-origin` dagegen zulässig und erforderlich: ohne es erhält der Frame eine opake Origin, `event.origin` wäre immer `null`, die exakte Origin-Prüfung könnte nie bestehen, und sessionbasierte Beispiele samt SSO wären strukturell ausgeschlossen.

Ein kleines versioniertes Nachrichtenprotokoll erlaubt Initialisierung und begrenzte Höhenänderungen. Jede Nachricht prüft Origin, `event.source`, Instanz-ID und Schema. Keine Stern-Origin, CMS-Cookies, Tokens oder Schreib-/Freigabebefugnisse weiterreichen. Props enthalten nur freigegebene Beispieldaten. Fehler, Timeout oder fehlende Authentifizierung zeigen die gespeicherte Alternative und gegebenenfalls einen erlaubten externen Link.

Overlays bleiben innerhalb des Beispiels. Für grosse Prozesse kann ein eigener Beispiel-Tab nötig sein. Browserbeispiele sind kein Nachweis nativer iOS-/Android-Ausführung. Intranet-/SSO-Zugriff ist eine Betriebsanforderung und muss im Zielumfeld geprüft werden; Arve kann ihn nicht durch Credential-Weitergabe lösen. Diese Prüfung ist ein bewusster Prüfpunkt von Aufgabe 4.1, kein optionales Gutachten.

**Editor, Datenschutz und Betrieb:** Autoren erhalten im Editor eine Live-Vorschau im selben isolierten Host mit Entwurfs-Props; veröffentlichte Leser sehen nie Entwurfsdaten. Die Beispiel-Origin ist eine Dritt-Origin: Sie kann eigene Cookies oder Storage setzen, und eine Einwilligungs-/Datenschutzprüfung ist Betriebsverantwortung (Aufgabe 4.1), nicht stillschweigend gelöst. Die CSP des Portals wird aus der veröffentlichten Konfiguration der zulässigen Origins generiert, nicht als statische Handliste gepflegt. Beispiele laden verzögert mit reservierter Höhe und zeigen explizite Lade-/Timeout-Zustände mit Wiederholungsmöglichkeit; für Druck und PDF gilt die gespeicherte Alternative, Beispiele werden nicht gedruckt.

Manifest-Hashes identifizieren Definitionen, garantieren aber keine später geladenen iframe-Bytes. Der Betreiber muss unveränderliche, versionierte Asset-URLs samt Aufbewahrung alter Versionen sicherstellen. Kein stilles Fallback von einer fehlenden Version auf `latest`.

### 9. Gleiche Semantik in Portal, MCP und Export

Der veröffentlichte Datenzugang enthält Konfigurationsrevision (Hash des veröffentlichten Konfigurationsstands samt Freigabemetadaten), Plugin-/Paketversionen, Blockdaten, Zustand und semantische Alternative. Aufgelöste Demo-Metadaten – stabile Demo-Kennung, Label, Framework- und Bibliotheksangabe sowie Zustand – stehen im veröffentlichten Snapshot, damit MCP und Export nicht vom Code-Stand abhängen. Konfigurationsänderungen ändern die System-Snapshot-Identität, aber keine Seiteninhalts-Hashes. Kompakte Suche liefert Auswahl und Herkunft; vollständige Daten bleiben abschnittsweise abrufbar. MCP führt kein fremdes JavaScript aus und liest keine privaten Mountpfade aus. Eine Textalternative darf keine tatsächliche Framework-Verfügbarkeit vortäuschen.

Globale MCP-Werkzeuge bleiben registriert, auch wenn ein Plugin nur für System A deaktiviert ist. Die gezielte Antwort nennt dessen Zustand; System B bleibt unverändert. Allgemeine Skill-Dateien können weiterhin lesbar sein, während Empfehlungen und ausführbare Optionen die Systemkonfiguration beachten.

Statische Website und separates MCP-Paket verwenden denselben veröffentlichten Snapshot. Dieser enthält alle nötigen semantischen Daten ohne Live-CMS-Zugriff. Externe Beispiele können zusätzlich Netz- und Paket-Hosting benötigen; das ist ausdrücklich keine vollständig offline gebündelte Anwendung.

### 10. Portables Format bewusst erweitern

Zielentscheidung: ein neues Systemexport-/Bootstrap-Format v2 mit eigener versionierter Modulsektion; bisherige v1-Dateien bleiben lesbar. Der genaue heutige Format-Identifier ist vor Umsetzung im Validator zu übernehmen, kein hier erfundener String. v1 erhält keine heimlich unbekannten Felder. Ein v2-Export enthält veröffentlichte Auswahl, Paket-/Profilbindungen und semantische Alternativen, keine Benutzerkonten, Secrets oder künstlichen Freigaben.

Import validiert zuerst die gesamte Datei und meldet Abhängigkeiten. Fehlende externe Pakete bleiben als nicht ausführbare Bindungen mit Alternative erhalten. Unbekannte native Blockschemata können im heutigen Payload-Schema nicht einfach gespeichert werden: Import pausiert vor jeder Schreiboperation oder legt den Originalbestand in einem expliziten Quarantäneartefakt ausserhalb der aktiven Pages ab; das Quarantäneartefakt ist nicht öffentlich lesbar und nur Administratoren zugänglich. Er darf keine Blöcke verwerfen und keinen scheinbar vollständigen Import melden. Automatische Veröffentlichung ist kein Bestandteil des Imports.

Der bestehende abgeleitete Bootstrap-Validator braucht bewusste Unterstützung für begrenzte JSON-Props und neue Sammlungen/Felder. Export-Picklisten, kompakte MCP-Metadaten und Hashbildung müssen gemeinsam erweitert werden. Ein Export inventarisiert externe Assets und deren Lieferanforderungen; Metadaten allein sind keine Kopie dieser Assets.

## Phase-3-Verträge (Entwurf)

Die folgenden Skizzen führen die Entscheidungen 7 und 8 auf Feld- und Grenzwertebene aus. Alle Namen, Formate und Zahlen sind Vorschläge für die Umsetzung; keines davon existiert heute. Aufgabe 3.1 überführt sie mit Negativtests in die verbindliche Vorlage.

### Paketmanifest (`manifest.json`, Formatversion 1)

Ablage im schreibgeschützten Deployment-Verzeichnis (vorgeschlagene Variable `ARVE_EXTENSION_PACKAGES`) als `<packageId>/<version>/manifest.json`. Die Aufnahme validiert die gesamte Datei, begrenzt Pfade per Normalisierung und Realpath auf das Paketverzeichnis (Muster des Skill-Katalogs; absolute Pfade, Traversal und herausführende Symlinks werden abgelehnt) und berechnet einen SHA-256 über die Manifest-Bytes; der Hash identifiziert die Definition, nicht die später vom Browser geladenen Bytes.

| Feld | Regel |
| --- | --- |
| `formatVersion` | genau `1`; unbekannte Felder führen zur Ablehnung |
| `id` | Umkehrdomain: Labels aus Kleinbuchstaben, Ziffern und Bindestrichen, mindestens zwei durch Punkte getrennte Labels, keine benachbarten, führenden oder endenden Punkte; über alle Versionen stabil |
| `version` | exakte Version aus Ziffern, Buchstaben, Punkt und Bindestrich, ohne führende oder endende sowie benachbarte Sonderzeichen; keine Bereiche, kein `latest` |
| `arveApi.moduleApiVersion` | ganze Zahl; die Registry muss sie unterstützen |
| `framework` | `{ name, version }`; reine Angabe, keine Prüfung durch Arve |
| `library` | optional `{ name, version }` der gezeigten Komponentenbibliothek; reine Herkunftsangabe |
| `entries[]` | 1 bis 100 Einträge |
| `entries[].id` | `[a-z0-9][a-z0-9-]{0,79}`, stabil je Paket |
| `entries[].title`, `entries[].description` | Beschriftung für die Auswahl; `description` höchstens 500 Zeichen |
| `entries[].propsSchemaVersion` | ganze Zahl; versioniert je Eintrag |
| `entries[].propsSchema` | begrenzte Untermenge (siehe unten), serialisiert höchstens 16 KB |
| `entries[].renderUrl` | HTTPS ohne Nutzerangaben (`user:pass@` abgelehnt, Muster wie `safeLink`), exakte Paketversion als eigenes Pfadsegment; lokale HTTP-Origins (`localhost`, `127.0.0.1`, `[::1]`) nur für Entwicklung |

Bei Bibliotheksbeispielen empfiehlt sich, die Paketversion an die Version der gezeigten Bibliothek zu koppeln, damit Herkunft und Aufbewahrung zusammenfallen; die `library`-Angabe macht die gezeigte Version im Snapshot und für Agenten sichtbar.

### Begrenzte Props-Untermenge (Version 1)

| Typ | Regel |
| --- | --- |
| `string` | `maxLength` erforderlich, höchstens 5000 Zeichen |
| `number` | endliche Zahl, optional `min`/`max`, Arve-Rahmen ±1 000 000 000 |
| `boolean` | – |
| `enum` | höchstens 100 Werte à höchstens 200 Zeichen |
| `object` | höchstens 20 Felder, keine zusätzlichen Eigenschaften |
| `array` | genau ein Elementtyp, höchstens 100 Einträge |

Serialisierte Props pro Block höchstens 32 KB. Die Verschachtelungstiefe von höchstens 3 gilt übergreifend für Objekte und Listen. Nicht unterstützt: `pattern`, `$ref`, `format`, ausführbare Ausdrücke und externe Referenzen. Die Untermenge und ihre Grenzen sind selbst versioniert; alle Schreib- und Importwege prüfen gegen die gepinnte Schemaversion.

### Nachrichtenprotokoll (`arve-extension`, Version 1)

Umschlag: `{ protocol, version, type, … }`; ab `init` zusätzlich die vom Host zugewiesene `instanceId`. Sequenz: Der Frame meldet nach seinem Start zuerst `ready` innerhalb von 10 Sekunden, sonst zeigt der Host die gespeicherte Alternative. Der Frame wiederholt `ready` in kurzen Abständen, bis `init` ankommt, weil der Host seinen Listener erst nach dem Laden des Frames anhängen kann; der Host behandelt wiederholte `ready`-Meldungen idempotent. Diese erste Meldung trägt noch keine `instanceId`; der Host ordnet sie über `event.source` und den erwarteten Origin dem wartenden Frame zu und ignoriert sie andernfalls. Erst danach vergibt der Host die `instanceId` in `init` mit `{ instanceId, props }`, Ziel-Origin exakt; alle weiteren Meldungen (`height`, ganzzahlig 32 bis 20000 Pixel) müssen die zugewiesene `instanceId` tragen. Die Ziel-Origin-Regel gilt beidseitig: Der Host sendet nur an die exakte Frame-Origin; der Frame ermittelt die Host-Origin aus `document.referrer` (der Host setzt `referrerpolicy="origin"`) oder übernimmt sie aus `event.origin` der `init`-Meldung und adressiert alle weiteren Meldungen dorthin. Solange die Host-Origin unbekannt ist, darf das einmalige `ready` ohne Nutzdaten mit `*` gesendet werden. Der Host drosselt Höhenmeldungen auf eine wirksame Änderung je 500 Millisekunden; die erste Meldung wirkt immer. Jede eingehende Meldung prüft den exakten Origin, `event.source` gegen das Frame-Fenster, die bekannte Protokollversion, die erwartete Form und – ab `init` – die zugewiesene `instanceId`; ungültige Meldungen werden ignoriert, ohne den Zustand zu verändern. Kein Stern-Origin, keine Cookies, Tokens oder CMS-Pfade; Props enthalten nur freigegebene Beispieldaten.

### Herkunft und Sperrung von Origins

Zulässige Origins werden aus der Registrierung abgeleitet: sie sind die `renderUrl`-Origins der aufgenommenen Pakete. Eine separate Allowlist-Pflege entfällt. Für die betriebliche Sperrung dient eine kleine, nur für Administratoren schreibbare Sammlung `extension-origin-blocks` (Origin eindeutig, Grund, `blockedBy`/`blockedAt`). Eine Sperre stoppt die Ausführung in Live-Auflösung (Portal, Live-MCP) sofort, verändert keine Inhalte oder Freigaben; statische Veröffentlichungen folgen erst mit einem neuen Snapshot – nach einer Sperre muss der Betreiber neu exportieren. Das Aufheben der Sperre stellt die Ausführung ohne Änderung gespeicherter Bindungen wieder bereit. Das entspricht dem Zustand `blocked` des Resolvers. Die Sperrsammlung ist nicht öffentlich lesbar, damit interne Hostnamen nicht über öffentliche Endpunkte sickern.

### Identitätsbindung zu Handbuchkomponenten

Der Block `extensionExample` erhält ein optionales Textfeld `component` für die Handbuch-Kennung – denselben Bezeichnerraum wie das bestehende Seitenfeld `component` („Handbuch-Kennung“). Jedes Beispiel ist damit explizit an höchstens eine Handbuchkomponente gebunden, unabhängig vom Seitentyp und auch bei mehreren Beispielen auf einer Seite; die Kennung darf vom Paket-Entry-Namen und von der optionalen Contract-Kennung abweichen. Eine Mapping-Tabelle entsteht nicht; Namensähnlichkeit bleibt unbestätigter Vorschlag der Auswahlhilfe. Die Kennung ist formatgeprüft (Zeichen- und Längenregel des Bezeichnerraums); Import validiert sie streng, Export führt sie unverändert mit. Die drei `component`-Felder – Seite, Contract-Gruppe, Block – sind bewusst verschiedene Zwecke und in Projektion und Export getrennt zu kennzeichnen. Die Verknüpfung zu UI Contracts bleibt die bestehende, optionale Bindung.

### Hosting-Beispiel

Getrennte Origin zu CMS und Portal (etwa `examples.company.com`), ausschliesslich HTTPS, versionierte Pfade mit exakter Paketversion (etwa `/…/1.4.2/…`). Der Beispielrahmen läuft mit `sandbox="allow-scripts allow-same-origin"` – ohne Popups, ohne Top-Level-Navigation, ohne Downloads –, sodass `event.origin` die echte Beispiel-Origin ist und sessionbasierte Beispiele möglich bleiben; die CSP des Hosts listet die zulässigen Origins exakt auf, und die Beispiel-Origin setzt ihrerseits `frame-ancestors` auf CMS- und Portal-Origin, damit Dritte die Beispiele nicht einbetten. Aufbewahrung: jede Version, die von einem veröffentlichten Snapshot oder der Versionshistorie referenziert wird, muss verfügbar bleiben; ihr Entzug erfordert die bewusste Rücknahme aller Referenzen. Vorgeschlagenes Minimum: veröffentlichte Paketversionen mindestens zwölf Monate nach Rücknahme der letzten Referenz vorhalten; der Betreiber dokumentiert die tatsächliche Politik. Kein stiller Fallback auf `latest`.

## Risks / Trade-offs

| Risiko | Gegenmassnahme / Grenze |
| --- | --- |
| Viele Adapter verändern vorhandenes Verhalten | Zuerst Farbproben vollständig durch einen Descriptor führen und Bestand vergleichen |
| Schalter versteckt Daten oder umgeht Rechte | Zentrale Auflösung, serverseitige Teilbaumprüfung und Tests aller Schreibwege |
| Native und externe Plugins werden verwechselt | Native Codeinstallation nur beim Build; externe Pakete rein deklarativ plus Browser-Anwendung |
| Firmenbeispiele ändern sich hinter stabiler URL | Unveränderliche Versionierung und betriebliche Aufbewahrung; Hash-Grenze ausdrücklich dokumentieren |
| Inhalte werden beim Export still gekürzt | Striktes Format, Abhängigkeitsbericht und Import vor Schreibbeginn validieren |
| Modulpflege wird zweite Inhaltspflege | Descriptor ist eine Quelle; Profile enthalten Fragen statt Fachtexte |

## Migration Plan

1. Registry und Adapter an bestehenden Farbproben einführen. Keine Feldumbenennung und keine native Funktion entfernen.
2. Versionierte Systemkonfiguration, Rechte und zentrale Auflösung hinzufügen; Legacy-Modus als Standard für bestehende Systeme. Erstmigration nur als prüfbarer Entwurf.
3. Portal, MCP, statischen Snapshot und portable Formate gemeinsam nachziehen, bevor Aktivierung produktiv angeboten wird.
4. Weitere native Proben und UI-Contracts-Anbindung adaptieren. Strukturprofile mit leeren Entwürfen ergänzen.
5. Externe Pakete, generischen Block und isolierten Host als gesonderten Durchstich liefern. Echtes Referenzbeispiel (Standard-shadcn, React) separat bauen und prüfen.
6. Standard-Image in isolierter Umgebung prüfen. Veröffentlichung erst nach eigenem Nutzerauftrag.

Rollback hält die bisherige Softwareversion, Datenbanksicherung und unveränderliche Paketstände bereit. Additive Spalten bleiben erhalten; kein automatisches Rückgängigmachen durch Datenverlust. Neue v2-Inhalte dürfen nicht ungeprüft mit altem Code bearbeitet werden. Ein Rollback benötigt entweder kompatiblen Code oder Rückkehr zur vorher gesicherten Datenbank.

## Open Questions

Diese Punkte sind vor der jeweiligen Phase zu entscheiden, blockieren aber nicht die Dokumentation:

- Profile: Ablage (deklarative, versionierte Dateien), Verantwortung (Arve-Projekt, vorgeschlagene ID `arve.standard-handbook`) und Prüfmodus sind festgelegt; der vollständige Fragensatz entsteht in Phase 2 (Aufgabe 2.3) mit fachlicher Durchsicht.
- Externe Pakete: die Skizzen zu Manifest, Props-Untermenge, Grenzwerten, Nachrichtenprotokoll und Hosting stehen im Abschnitt „Phase-3-Verträge (Entwurf)“; Aufgabe 3.1 übernimmt sie mit Negativtests als verbindlich.
- Betrieb: Aufbewahrung (Invariant: referenzierte Versionen bleiben verfügbar; zwölf Monate Minimum nach letzter Referenz-Rücknahme) und der SSO-/Intranet-Prüfpunkt in Aufgabe 4.1 sind festgelegt; die tatsächliche Politik dokumentiert der Betreiber. Öffentliche Testbeispiele beweisen keine Unternehmensnetz-Kompatibilität.
- Storybook-Adapter: als eigenes Folgevorhaben prüfen (kuratierte Story-Auswahl, Args→Props-Abbildung, Adapterpflege je Storybook-Hauptversion, Manifest-Generierung). Die Basisarchitektur ändert sich dafür nicht.
- Datenschutz/Einwilligung: Konzept für Dritt-Origin-Beispiele (eigene Cookies/Storage der Beispiel-Origin, Einwilligungsbedarf, Datenfluss) vor Phase 3/4 festlegen.

Keine offenen Entscheidungen: Plugins liefern registrierte Beiträge; Aktivierung ist pro System und freigegeben; Inhalte bleiben erhalten; Firmen-Servercode wird nicht nachgeladen; UI Contracts ist optional.
