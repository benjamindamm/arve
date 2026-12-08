## Context

Arve 0.3.0 registriert Inhaltsblöcke und Darstellungen fest im Build. Der vorhandene UI-Contracts-Connector ist bereits ein Payload-Plugin. Er ist jedoch global eingebunden; sein Config-Schalter kann kein Design-System einzeln steuern. Quellen und Einschränkungen: [analysis.md](analysis.md).

**Dieses Dokument beschreibt den Zielzustand.** Vorgeschlagene Namen, Datenfelder und Verzeichnisse existieren noch nicht. Es werden weder Unternehmenspakete installiert noch Datenbanken verändert.

## Goals / Non-Goals

Ziel: Ein Standard-Arve-Image bietet native Plugins und Inhaltsblöcke. Pro Design-System werden verfügbare Funktionen bewusst gewählt. Eigene Beispiele kommen aus getrennten Projekten. Menschen und Agenten erhalten denselben veröffentlichten Stand.

Nicht Ziel: beliebigen Servercode aus der Datenbank laden, einen Plugin-Marktplatz betreiben, Design-Systeme als private Mandanten isolieren oder eine Entwicklungs-Workbench in Arve einbauen. Arve beschreibt und zeigt; IDE, Framework-Projekt und Workbench entwickeln Implementierungen.

## Decisions

### 1. Plugins liefern Fähigkeiten, Inhaltsblöcke speichern deren Verwendung

Ein **Arve-Plugin** ist die technische Implementierung eines Funktionsmoduls. Ein natives Plugin verwendet Payloads Config-Erweiterung und liefert seine Beiträge über einen gemeinsamen Arve-Descriptor. „Modul“ bezeichnet diese Fähigkeit im Produkt und ihre Aktivierung pro System. Keine zweite parallele Plugin-Registry bauen.

Ein Plugin kann mehrere Inhaltsblöcke liefern, etwa Farbpalette und Kontrastvergleich. Es kann auch nur eine Integration liefern: UI Contracts benötigt keinen künstlichen Pflichtblock. Jeder Block gehört genau einem registrierten Plugin oder dem Kern. Der Block speichert Seiteninhalte und eine Referenz auf seine Darstellung; der Plugin-Descriptor enthält Code und Metadaten.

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
  E["Separates Angular-Beispielprojekt"] --> X["Versioniertes Manifest und Browser-Artefakte"]
  X --> G["Generischer Beispielblock im nativen Plugin"]
  G --> D
```

**Fall A – Farbproben:** Das Plugin `arve.color-specimens` liefert die vorhandenen Blocktypen `colorPalette` und `contrastComparison`. Ein Herausgeber aktiviert es für System A. Ein Autor fügt eine Farbpalette auf dessen Farbseite ein und pflegt dort eigene Werte. System B bleibt unverändert. Nach der Deaktivierung in A verschwinden weder Farbseite noch Werte; der bestehende Inhalt ist ruhend lesbar und neue Proben sind gesperrt.

**Fall B – Firmenkomponente:** Ein getrenntes Angular-Projekt importiert die echte Firmenbibliothek und baut ein Beispiel. Ein Administrator stellt dessen Manifest und versionierte Browser-Assets bereit. Ein Autor wählt im generischen Beispielblock Paket, Version und Eintrag aus. Auf der Seite werden nur Bindung, Props und Alternative gespeichert. Arve lädt keinen Firmen-Servercode. Ein Contract kann zusätzlich verknüpft werden, ist aber keine Voraussetzung.

**Nicht tun:** Für jede Firmenkomponente einen neuen Payload-Block mit eigenem Import in Arve anlegen. Das würde wieder einen individuellen Image-Build verlangen. Neue native Fähigkeiten und generische externe Beispiele sind zwei bewusst unterschiedliche Erweiterungswege.

### 2. Ein gemeinsamer Plugin-Descriptor statt verstreuter Listen

Vorgeschlagener Ort: `src/modules/` mit `definition.ts`, `registry.ts`, `resolve.ts`, Payload-Adapter und nativen Plugin-Implementierungen. Die bestehende UI-Contracts-Integration wird adaptiert, nicht neu geschrieben.

Ein Descriptor enthält eine stabile ID, exakte Implementierungsversion, `moduleApiVersion`, kompatible Abhängigkeiten und optionale Beiträge: Payload-Config, Blocktypen, Admin-Metadaten, Renderer, semantische Projektion, Skill-Referenzen und Beispielkatalog. Funktionen stammen ausschliesslich aus vertrauenswürdigem Build-Code. Externe JSON-Dateien können keine Hooks oder Funktionen registrieren.

Der Payload-Adapter registriert Schema und Admin-Komponenten; der Portal-Adapter verwendet dieselben Blockzuordnungen. Suche, MCP und Export verwenden die semantische Projektion derselben Registrierung. Ein sichtbarer Baustein ohne Agenten-/Textalternative darf nicht neu freigegeben werden. Unbekannte Blocktypen erhalten einen ausdrücklichen Fehler-/Fallbackpfad, statt zufällig als Empfehlung gerendert zu werden.

Doppelte Plugin-IDs, kollidierende Block-Slugs und zyklische oder inkompatible Abhängigkeiten scheitern bei der Validierung. Neue Aktivierungen verwenden exakte Versionen. Native Versionsnummern müssen nicht unabhängig vom Arve-Release gepflegt werden; zunächst können sie dessen exakten Stand übernehmen. API-Version und Paketversion bleiben getrennte Begriffe.

### 3. Eigene veröffentlichte Konfiguration pro Design-System

Vorgeschlagene Sammlung: `SystemModuleConfigurations`, genau ein logischer Datensatz pro System mit Payload-Entwürfen und Historie. Felder: Systembezug, Modulbindungen `{ moduleId, moduleVersion, enabled, settings }`, optionale Profilbindung und Freigabemetadaten. Die Publikationslogik benötigt eine bewusste Erweiterung: die heutigen Hooks sind auf Seiten und Implementierungen zugeschnitten.

Administratoren bestimmen installierte Plugins, zugelassene Pakete und vertrauenswürdige Origins. System-Herausgeber bearbeiten und veröffentlichen ihre Auswahl innerhalb dieser Grenzen. Autoren verwenden aktivierte Beiträge; Leser sehen nur die veröffentlichte Konfiguration. Bestehende rollenbezogene Systemgrenzen bleiben erhalten.

Ein zentraler Resolver kombiniert installierte Registrierung, freigegebene Systemkonfiguration und betriebliche Sperren. Er unterscheidet `enabled`, `disabled`, `unavailable` und `blocked`; die Konfiguration selbst ist zusätzlich Entwurf oder veröffentlicht. `unavailable` bedeutet fehlendes oder inkompatibles Paket, nicht bewusst deaktiviert. Eine betriebliche Originsperre darf externe Ausführung sofort stoppen, verändert aber keine Inhalte oder redaktionellen Freigaben.

Öffentliche Leser verwenden niemals den neuesten Konfigurationsentwurf. Eine neue Modulfreigabe ändert den Snapshot-Stand; sie schreibt nicht nachträglich Seiteninhalte oder deren Freigabehashes um. Inhalts- und Konfigurationsfreigabe bleiben unterscheidbar.

### 4. Deaktivierung erhält Inhalte

Deaktiviert bedeutet: keine neuen Verwendungen und keine aktive Integrationsausführung. Bestehende Texte und semantische Angaben bleiben lesbar. Interaktive Proben und externe Browser-Beispiele erhalten eine ruhende, verständliche Alternative mit Zustandsangabe. Vorhandene veröffentlichte Contract-Daten bleiben im Handbuch lesbar; keine neuen Connector-Aktionen für dieses System.

Admin-Auswahl und serverseitige Schreibprüfung greifen gemeinsam. Ein vorhandener deaktivierter Block bleibt unverändert speicherbar, wenn jemand beispielsweise nur den Seitentitel ändert. Neue Blöcke oder Veränderungen an dessen Plugin-Daten werden abgelehnt; explizites Entfernen ist erlaubt. Die Prüfung vergleicht alte und neue Teilbäume anhand stabiler Block-IDs. REST-, GraphQL- und Local-API-Schreibwege dürfen das nicht umgehen; privilegierte Migrationen müssen einen eng begrenzten, dokumentierten Kontext verwenden.

Reaktivierung stellt die gespeicherten Werte wieder bereit. Das Zurückziehen einer Seite erfolgt separat über den Veröffentlichungsablauf. Weder Deaktivierung noch fehlende Installation löscht Daten, Versionen oder Quellenbindungen.

### 5. Bestandsmodus vor Migration

Fehlt eine Modulkonfiguration bei einem bestehenden System, gilt ein ausdrücklich benannter Legacy-Kompatibilitätsmodus mit bisherigem Verhalten. Keine opportunistische Deaktivierung optionaler Funktionen beim ersten Start. Eine Migration berechnet zunächst einen Bericht und einen Konfigurationsentwurf, ohne neue Freigaben zu erfinden. Nach Prüfung kann ein Herausgeber diesen veröffentlichen.

Bestehende `blockType`-Werte, Feldpfade, Demoschlüssel, IDs und URLs behalten ihre Bedeutung. Die fest eingebauten shadcn-Studien bleiben über einen Adapter erreichbar. Sie werden nicht pauschal in generische Unternehmensblöcke umgeschrieben. Der zusätzliche shadcn-Filter in der Demo-Datenprojektion muss bei einer späteren generischen Bindung bewusst ersetzt werden.

### 6. Strukturprofile geben Fragen vor, keine Firmenantworten

Profile besitzen stabile Kapitel-Schlüssel, exakte Profilversionen, Seitentypen, Skill-Referenzen und Empfehlungen für Plugins. Eine Vorschau zeigt neue, bereits zugeordnete und nicht anwendbare Seiten. Erst Bestätigung erzeugt fehlende leere Entwürfe mit Autorenfragen. Ein Kapitel kann ohne interaktiven Proben-Plugin existieren.

Aktualisierungen werden als Unterschied dargestellt; sie überschreiben keine Fachtexte, Titel, URLs oder Freigaben. Eine erneute Anwendung derselben Profilversion erzeugt keine Duplikate. Eigene Abweichungen sind zulässig. Herkunft und Version bleiben nachvollziehbar. shadcn ist Anschauungsmaterial, kein einzukopierender Inhaltsstandard.

### 7. Externe Pakete über einen generischen Inhaltsblock

Das native Plugin `arve.external-examples` liefert einen einzigen allgemeinen Block, hier vorgeschlagen als `extensionExample`. Dieser bindet Paket-ID, exakte Version, Entry-ID, Props-Schemaversion, validierte Props sowie eine gespeicherte Text-/Datenalternative. Der Name ist ein Entwurf, keine bereits vorhandene API.

Ein Paket enthält ein deklaratives Manifest mit Formatversion, ID, Version, Arve-API-Kompatibilität, Beispiel-IDs, Framework-/Bibliotheksangaben, begrenztem Props-Schema und unveränderlichen Darstellungs-URLs. Ein separater Unternehmens-Build erstellt die tatsächlichen HTML-/CSS-/JS-Artefakte. So kann eine Angular-Anwendung echte Bibliothekskomponenten importieren und deren Tokens verwenden. Arve verlangt weder eine React-Portierung noch Angular Elements.

Die erste Paketaufnahme liest geprüfte Manifeste aus einem schreibgeschützten Deployment-Verzeichnis. Ein möglicher späterer Variablenname wäre `ARVE_EXTENSION_PACKAGES`; er ist heute **nicht implementiert**. Administratoren registrieren vertrauenswürdige Pakete; Herausgeber binden freigegebene Einträge im System. Kein ZIP-/npm-Upload im CMS, kein Laufzeit-`npm install`, kein `eval`, keine beliebigen URL-Fetches aus Autorenfeldern.

Der Props-Editor unterstützt zunächst eine dokumentierte Teilmenge: String, Zahl, Boolean, Enum und begrenzte Objekte/Listen. Unbekannte Typen, ausführbare Ausdrücke, externe Schema-Referenzen und übergrosse Werte werden zurückgewiesen. Die Schema-Unterstützung und ihre Grenzen sind selbst versioniert. Freie Tokens/CSS/JavaScript sind kein Props-Ersatz.

Paket- und Handbuchkomponenten werden über explizite stabile IDs verknüpft. Unterschiedliche Namen sind erlaubt; automatische Namensähnlichkeit ist höchstens ein unbestätigter Vorschlag. Die Verknüpfung zu UI Contracts bleibt eine weitere optionale Bindung.

### 8. Browser-Ausführung isolieren

Ein echter externer Renderer läuft in einem iframe auf einer **anderen Origin** als CMS und Portal. HTTPS und eine administrative Origin-Allowlist sind erforderlich. Sandbox und CSP erlauben nur die benötigten Fähigkeiten; Navigation des Elternfensters, Popups und Downloads bleiben standardmässig gesperrt. `allow-scripts` zusammen mit `allow-same-origin` darf nicht für vom CMS-Origin geladene fremde Inhalte verwendet werden.

Ein kleines versioniertes Nachrichtenprotokoll erlaubt Initialisierung und begrenzte Höhenänderungen. Jede Nachricht prüft Origin, `event.source`, Instanz-ID und Schema. Keine Stern-Origin, CMS-Cookies, Tokens oder Schreib-/Freigabebefugnisse weiterreichen. Props enthalten nur freigegebene Beispieldaten. Fehler, Timeout oder fehlende Authentifizierung zeigen die gespeicherte Alternative und gegebenenfalls einen erlaubten externen Link.

Overlays bleiben innerhalb des Beispiels. Für grosse Prozesse kann ein eigener Beispiel-Tab nötig sein. Browserbeispiele sind kein Nachweis nativer iOS-/Android-Ausführung. Intranet-/SSO-Zugriff ist eine Betriebsanforderung und muss im Zielumfeld geprüft werden; Arve kann ihn nicht durch Credential-Weitergabe lösen.

Manifest-Hashes identifizieren Definitionen, garantieren aber keine später geladenen iframe-Bytes. Der Betreiber muss unveränderliche, versionierte Asset-URLs samt Aufbewahrung alter Versionen sicherstellen. Kein stilles Fallback von einer fehlenden Version auf `latest`.

### 9. Gleiche Semantik in Portal, MCP und Export

Der veröffentlichte Datenzugang enthält Konfigurationsrevision, Plugin-/Paketversionen, Blockdaten, Zustand und semantische Alternative. Kompakte Suche liefert Auswahl und Herkunft; vollständige Daten bleiben abschnittsweise abrufbar. MCP führt kein fremdes JavaScript aus und liest keine privaten Mountpfade aus. Eine Textalternative darf keine tatsächliche Framework-Verfügbarkeit vortäuschen.

Globale MCP-Werkzeuge bleiben registriert, auch wenn ein Plugin nur für System A deaktiviert ist. Die gezielte Antwort nennt dessen Zustand; System B bleibt unverändert. Allgemeine Skill-Dateien können weiterhin lesbar sein, während Empfehlungen und ausführbare Optionen die Systemkonfiguration beachten.

Statische Website und separates MCP-Paket verwenden denselben veröffentlichten Snapshot. Dieser enthält alle nötigen semantischen Daten ohne Live-CMS-Zugriff. Externe Beispiele können zusätzlich Netz- und Paket-Hosting benötigen; das ist ausdrücklich keine vollständig offline gebündelte Anwendung.

### 10. Portables Format bewusst erweitern

Zielentscheidung: ein neues Systemexport-/Bootstrap-Format v2 mit eigener versionierter Modulsektion; bisherige v1-Dateien bleiben lesbar. Der genaue heutige Format-Identifier ist vor Umsetzung im Validator zu übernehmen, kein hier erfundener String. v1 erhält keine heimlich unbekannten Felder. Ein v2-Export enthält veröffentlichte Auswahl, Paket-/Profilbindungen und semantische Alternativen, keine Benutzerkonten, Secrets oder künstlichen Freigaben.

Import validiert zuerst die gesamte Datei und meldet Abhängigkeiten. Fehlende externe Pakete bleiben als nicht ausführbare Bindungen mit Alternative erhalten. Unbekannte native Blockschemata können im heutigen Payload-Schema nicht einfach gespeichert werden: Import pausiert vor jeder Schreiboperation oder legt den Originalbestand in einem expliziten Quarantäneartefakt ausserhalb der aktiven Pages ab. Er darf keine Blöcke verwerfen und keinen scheinbar vollständigen Import melden. Automatische Veröffentlichung ist kein Bestandteil des Imports.

Der bestehende abgeleitete Bootstrap-Validator braucht bewusste Unterstützung für begrenzte JSON-Props und neue Sammlungen/Felder. Export-Picklisten, kompakte MCP-Metadaten und Hashbildung müssen gemeinsam erweitert werden. Ein Export inventarisiert externe Assets und deren Lieferanforderungen; Metadaten allein sind keine Kopie dieser Assets.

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
5. Externe Pakete, generischen Block und isolierten Host als gesonderten Durchstich liefern. Echtes Angular-Beispiel separat bauen und prüfen.
6. Standard-Image in isolierter Umgebung prüfen. Veröffentlichung erst nach eigenem Nutzerauftrag.

Rollback hält die bisherige Softwareversion, Datenbanksicherung und unveränderliche Paketstände bereit. Additive Spalten bleiben erhalten; kein automatisches Rückgängigmachen durch Datenverlust. Neue v2-Inhalte dürfen nicht ungeprüft mit altem Code bearbeitet werden. Ein Rollback benötigt entweder kompatiblen Code oder Rückkehr zur vorher gesicherten Datenbank.

## Open Questions

Diese Punkte sind vor der jeweiligen Phase zu entscheiden, blockieren aber nicht die Dokumentation:

- Phase 1: genaue Sammlung-/Feldnamen und Freigabeoberfläche nach Prüfung der bestehenden Publikationsprimitiven. Defaults und Zustände sind hier bereits festgelegt.
- Profile: erstes fachlich überprüftes Standardprofil und dessen verantwortliche Pflege. Kein vollständiger Firmeninhalt erforderlich.
- Externe Pakete: Manifest-JSON-Schema, Props-Untermenge, Zahlenlimits, Nachrichtenprotokoll und Hosting-Beispiel. Vor Browser-Implementierung konkrete Limits und Negativtests festlegen.
- Betrieb: SSO-/Intranet-Voraussetzungen und Aufbewahrungsdauer externer Assets. Öffentliche Testbeispiele beweisen keine Unternehmensnetz-Kompatibilität.

Keine offenen Entscheidungen: Plugins liefern registrierte Beiträge; Aktivierung ist pro System und freigegeben; Inhalte bleiben erhalten; Firmen-Servercode wird nicht nachgeladen; UI Contracts ist optional.
