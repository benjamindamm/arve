## Purpose

Eine portable, versionierte Projektbeschreibung verbindet unabhängige Storybooks und strukturierte Handbücher mit dem gewünschten Markenauftritt und optionaler Redaktion.

## ADDED Requirements

### Requirement: Gemeinsame geprüfte Projektbeschreibung

Arve MUST eine versionierte, deklarative `arve.config.ts` für alle Projektbefehle gleich auswerten. Die Auswertung darf keinen Konfigurationscode ausführen. Relative Projektpfade beziehen sich auf die gewählte Konfigurationsdatei. Unbekannte Felder und inkompatible Versionen führen vor Änderungen zu einer verständlichen Diagnose.

#### Scenario: Start im Unterordner
- **WHEN** ein Nutzer im Unterordner desselben Projekts oder mit `--config` aus einem anderen Arbeitsordner startet
- **THEN** werden bei identischer Konfigurationsdatei dieselben Quellen, Marke und Ausgabeziele aufgelöst

#### Scenario: Fremder Code oder neueres Schema
- **WHEN** die Datei einen dynamischen Funktionsaufruf, ein unbekanntes Feld oder eine nicht unterstützte Schemaversion enthält
- **THEN** nennt Arve Datei und Fehlerstelle oder Feld und beendet die Prüfung ohne Nebeneffekt

### Requirement: Datengetriebene Systeme und eindeutige Referenzen

Ein Projekt MUST pro System eine unabhängige Storybook-Bibliothek, ein lokales Handbuch oder beide zusammen erlauben. System- und Referenzkennungen müssen in ihrem jeweiligen Geltungsbereich eindeutig bleiben. Ein weiteres System erfordert ausschliesslich seine Daten und Konfiguration.

#### Scenario: Gleiche lokale Story-ID
- **WHEN** zwei Bibliotheken eine gleichnamige Story enthalten und eine dritte Bibliothek hinzukommt
- **THEN** bleiben Direktlinks, Suche und Navigation über die Referenz eindeutig und bisherige URLs unverändert

#### Scenario: Wechsel zwischen bereits geöffneten Vorschauen
- **WHEN** eine Person einen Control-Wert ändert und dieselbe lokale Story-ID in einer zweiten Bibliothek öffnet
- **THEN** erhält die zweite Bibliothek keinen Argumentwert aus der ersten Bibliothek
- **AND** auch nach dem Wechsel zwischen Docs und Story sowie beim Zurück- und Vorblättern stimmen sichtbare Vorschau, Referenz und Adresse überein

#### Scenario: Zwei Handbücher unter derselben Domain
- **WHEN** zwei URL-Unterpfade dieselbe lokale Docs-ID liefern und ein Nutzer über Abschnittstreffer zwischen beiden hin- und zurückwechselt
- **THEN** stimmen Referenz, Seitenadresse, Fokus und Originalzugang bei jeder Auswahl und nach Neuladen überein

#### Scenario: Eigener Einstieg und mehrere Docs zur gleichen Komponente
- **WHEN** ein Index eine einleitende Story, Autodocs und eine zusätzliche benannte MDX-Seite enthält
- **THEN** öffnen Startseite und Systemwechsel die konfigurierte Docs-ID und die Suche findet die benannte Seite unter ihrem eigenen Namen
- **AND** die zugehörigen Stories bleiben einzeln erreichbar

#### Scenario: Reiner Story-Katalog oder nachträglich verschobene Startseite
- **WHEN** kein Start angegeben ist oder die zuvor gültige Docs-ID im laufenden Betrieb entfällt
- **THEN** öffnet das Portal den ersten nutzbaren Eintrag und meldet eine entfallene Vorgabe beim betroffenen System

#### Scenario: Handbuch und Bibliothek im selben System
- **WHEN** eine Markdown-Seite eine Story mit zulässiger Version und erlaubten Parametern einbettet
- **THEN** verwendet die Seite die für dieses System zugeordnete Originalbibliothek
- **AND** die generierte Docs-Referenz und die eigenständige Bibliotheksreferenz haben unterschiedliche Kennungen

#### Scenario: Ungültige Zuordnung
- **WHEN** eine Kennung kollidiert, der Systemstart von der Zuordnung abweicht oder eine Quelle fehlt
- **THEN** weist Arve die betroffene Konfiguration mit Angabe des Systems und der zu korrigierenden Stelle zurück

### Requirement: Native Composition und eigenständige Bibliotheken

Arve MUST eine geprüfte Storybook-URL oder ein fertiges Storybook-Verzeichnis über native Composition einbinden. Die direkte native Ansicht mit der passenden ausgewählten Story und der gemeinsame Manager bleiben getrennt erreichbar. Das Original und seine Konfiguration bleiben unverändert.

#### Scenario: Angular-Komponente im Browser bedienen
- **WHEN** ein Nutzer die Angular-Story im Portal sucht, einen Control-Wert ändert und eine Aktion auslöst
- **THEN** ändern sich die sichtbare Originalkomponente und ihr Status, die konfigurierte Action ist aufrufbar
- **AND** nach einem Direktaufruf oder Neuladen bleibt das richtige System ausgewählt

#### Scenario: Werkzeuge nur im Original
- **WHEN** eine Bibliothek einen Theme-Schalter besitzt, den der gemeinsame Manager nicht übernimmt
- **THEN** führt der direkte Bibliothekszugang zur passenden Story mit dem dort vorhandenen Werkzeug

#### Scenario: Spätere Bibliothek trotz blockiertem ersten Index
- **WHEN** der erste Index aussteht und eine Person eine erreichbare Story einer anderen Referenz öffnet
- **THEN** kann sie die Story und deren Controls bereits vor Abschluss der ersten Anfrage bedienen
- **AND** beim schnellen Wechsel zählt die jüngste Auswahl auch nach einer verspäteten Antwort

#### Scenario: Index erreichbar und Einbettung gesperrt
- **WHEN** der Index einer Bibliothek lesbar ist und der Browser die Einbettung der Vorschau verweigert
- **THEN** bleibt die Seite über ihre ursprüngliche URL und lokale ID erreichbar und Arve respektiert die Einbettungsregeln

#### Scenario: Kollidierende Zusatzdaten
- **WHEN** zwei Bibliotheken verschiedene Typinformationen am gleichen Dienstpfad bereitstellen
- **THEN** zeigt Arve nur eindeutig zugeordnete Informationen oder weist auf die fehlende Zuordnung und die Originalansicht hin
- **AND** keine Bibliothek überschreibt die Metadaten einer anderen

### Requirement: Quellen und Suchumfang bleiben nachvollziehbar

Arve MUST die vorhandenen Markdown-, YAML-, Medien- und Skill-Verträge verwenden. Die Suche darf nur vorhandene und für den jeweiligen Betriebsmodus zugelassene Inhalte berücksichtigen. Das Produkthandbuch bleibt unabhängig von den Kundensystemen.

#### Scenario: Bibliothek ohne eigene Handbuchquellen
- **WHEN** nur ein Storybook-Index eingebunden ist
- **THEN** findet die Suche dessen Titel, Hierarchie und Story-Namen und verspricht keine Volltextsuche im gerenderten Inhalt
- **AND** die fremde Bibliothek erhält keine Bearbeitungsfunktion

#### Scenario: Suchbegriff in einem Absatz
- **WHEN** eine Regel nur im Text eines zugelassenen Handbuchabschnitts steht
- **THEN** führt der Treffer zum passenden Abschnitt im richtigen System und übersteht einen Seitenreload

### Requirement: Gemeinsame Marke und getrennte Ablagen

Portal und Studio MUST dieselbe gewählte Marke verwenden. Kundenspezifische Ressourcen dürfen ausschliesslich aus den zugeordneten Dateien stammen. Paket, Kundeneingaben, temporäre Dateien, öffentliche Ausgabe und private Studio-Ablage müssen voneinander abgegrenzt sein.

#### Scenario: Firmenlogo und Kurzname
- **WHEN** eine Firma ein Logo, eine mobile Kurzform und ein Favicon auswählt
- **THEN** verwenden beide Oberflächen die konfigurierte Marke und die Bibliotheksinhalte behalten ihre eigene Gestaltung
- **AND** andere Dateien aus dem Markenordner erscheinen nicht in der Ausgabe

#### Scenario: Unsicheres Ausgabeziel
- **WHEN** ein Ziel über einen relativen Pfad, vorhandenen Symlink oder übergeordneten Ordner Quellen, Konfiguration, private Daten oder die Paketinstallation gefährdet
- **THEN** verweigert Arve den Vorgang vor dem ersten Schreibzugriff auf das Ziel
