## ADDED Requirements

### Requirement: Geschützte und aktuelle Vorschau

Studio MUST vor der Freigabe den externen Vorschlag und die Ergebnisfassung mit den tatsächlichen Templates, Beispielen und Abhängigkeiten der gewählten Fassung darstellen. Die Vorschau MUST unabhängig von Git, vom öffentlichen Host und von der Auslieferung funktionieren.

#### Scenario: Vorschau vor dem Speichern
- **WHEN** eine Person einen Absatz und einen Beispielparameter in der privaten Dateikopie speichert
- **THEN** sieht sie beides samt Navigation zu den anderen Entwurfsseiten in einer privaten Vorschau ohne vorherigen Commit oder Änderung der Originaldateien
- **AND** ein verspätetes Ergebnis der vorherigen Fassung verdrängt die neue Vorschau nicht

#### Scenario: Vorschau fällt aus
- **WHEN** der Generator oder die Bibliothek nicht erreichbar ist
- **THEN** bleiben Textvergleich und Sichern der Auswahl verfügbar und Studio markiert eine ältere Vorschau oder ein Standbild mit dem tatsächlichen Stand
- **AND** eine fehlende aktuelle Prüfung wird nicht als erfolgreich gewertet und die öffentliche Ausgabe bleibt erreichbar

### Requirement: Story-Auswahl mit Composition

Studio MUST Stories nach System, Name, Kategorie und Variante visuell zugänglich machen. Eine übernommene Verwendung speichert Referenzkennung, lokale Story-ID, unterstützte Parameter und Versionsbezug. Konfigurierbare Werte müssen aus einer geprüften Beschreibung stammen.

#### Scenario: Zwei Bibliotheken verwenden dieselbe ID
- **WHEN** beide Systeme eine Story mit derselben lokalen ID anbieten und eine Designerin sie im Vergleich im zweiten System auswählt
- **THEN** zeigen Vorschau, erneutes Öffnen und native Ansicht die richtige Referenz
- **AND** die Dokumentationsseite enthält nach Übernahme nur deklarative Verweise und unterstützte Eigenschaften

#### Scenario: Unvollständige Information
- **WHEN** der Index eine Story ohne Beschreibung ihrer einstellbaren Eigenschaften liefert oder ein Verweis veraltet ist
- **THEN** zeigt Studio den Befund und bietet nur nachweislich unterstützte Einstellungen an
- **AND** vorhandene Parameter bleiben erhalten und keine gleichnamige fremde Story wird stillschweigend eingesetzt

### Requirement: Unabhängige und native Darstellung

Studio MUST den eigenständigen Storybook-Betrieb, Composition, native Docs, Canvas, Toolbar und verfügbare Add-ons erhalten. Der optionale Portalrahmen darf keine Anpassung am Storybook-Quellcode oder an internen Manager-DOM-Strukturen voraussetzen.

#### Scenario: Kunde entfernt Studio und Portal
- **WHEN** das Team die Systemquellen mit der regulären Storybook-Konfiguration baut
- **THEN** bleiben Systemseiten, Links, Beispiele und Controls im jeweils unterstützten Umfang ohne Dienst, Speicheradapter oder Studio-Plugin nutzbar
- **AND** private Arbeitsstände und die globale Arve-Anleitung werden nicht in die Systembibliothek kopiert

#### Scenario: Eingeschränkte Referenz
- **WHEN** eine fremde Vorschau keine Feldpositionen melden kann
- **THEN** ist ihr Beispiel weiterhin betrachtbar und die Änderung im äusseren Vergleich auffindbar
- **AND** Studio kennzeichnet fehlende Feldrahmen oder unbelegte Prüfergebnisse

### Requirement: Getrennte Suche

Studio MUST für berechtigte Arbeitsstände und ausgelieferte Inhalte getrennte Suchen anbieten. Titel, Überschriften, Volltext, Synonyme, Anwendungsfragen, Komponenten und Beziehungen müssen nach System, Seitentyp und Kapitel filterbar sein. Treffer nennen Fundstelle und Ausschnitt und verlinken den Abschnitt.

#### Scenario: Suche nach einer Aufgabe
- **WHEN** eine Person „Wie bestätige ich das Löschen?“ sucht und nach System und Kapitel filtert
- **THEN** führt ein passender Treffer direkt zur Regel und kennzeichnet die Fassung
- **AND** das Portal kann die veröffentlichte Suche bei abgeschaltetem Studio weiterhin bedienen

#### Scenario: Vertrauliche Suchbegriffe
- **WHEN** nur der private Entwurf einen eindeutigen Begriff enthält
- **THEN** erscheint dieser ausschliesslich im erlaubten Entwurfskontext und weder in öffentlichen Vorschlägen noch in unberechtigten Trefferzahlen, Indizes oder Ausschnitten
