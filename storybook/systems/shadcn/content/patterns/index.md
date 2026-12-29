---
id: shadcn-patterns
title: UX-Patterns
type: pattern
role: chapter
parent: shadcn-uebersicht
order: 2
chapterRole: pattern
pathMode: flat
summary: Suche nach einer Aufgabe wie «Änderungen verwerfen». Die Leitfäden helfen bei der Entscheidung.
  Beobachtete Abläufe liefern weitere Ideen.
authoringSkillMode: inherit
authoringSkill: arve-pattern-handbook
searchMetadata:
  catalogue:
    categories:
      Finden: Suchen, filtern und sortieren
      Auswählen: Einzelne oder mehrere Einträge wählen
      Eingeben: Felder erklären und Fehler korrigieren
      Verstehen: Folgen erkennen und Optionen vergleichen
      Zustände: Laden, leere Listen und Fehler unterscheiden
      Handeln: Aktionen anbieten und Löschen bestätigen
      Navigieren: Ansichten wechseln und zurückfinden
      Bearbeiten: Änderungen speichern oder verwerfen
    items:
      search-empty:
        category: Finden
        context: Liste
        situation: Keine Treffer
        section: search-states
        question: Was hilft, wenn die Suche nichts findet?
        aliases: [Suche liefert nichts, leere Suche, Suche ohne Ergebnis, no results]
      reset-filters:
        category: Finden
        context: Liste
        situation: Keine Treffer
        title: Filter zurücksetzen
        question: Wie komme ich zurück zu allen Einträgen?
        target: shadcn-suchen-filtern
        section: search-states
        aliases: [Filter löschen, Filter entfernen, Filter leeren, Filter aufheben, clear filters]
      empty-or-failed:
        category: Zustände
        context: Liste
        situation: Leerer Bestand
        section: states-empty
        question: Fehlen Daten, der Zugriff oder passende Treffer?
        aliases: [Empty State, leerer Zustand, keine Daten, leere Liste]
      failed-load:
        category: Zustände
        context: Liste
        situation: Fehler
        title: Fehlgeschlagenen Abruf wiederholen
        question: Wann hilft ein erneuter Versuch?
        target: shadcn-laden-leer-fehler
        section: states-error
        aliases: [Ladefehler, Abruf fehlgeschlagen, Fehler beim Laden, Netzwerkfehler, offline, retry]
      save-unknown:
        category: Bearbeiten
        context: Formular
        situation: Unklarer Ausgang
        title: Speichern wurde nicht bestätigt
        question: Was bleibt erhalten und wann darf ich erneut senden?
        target: shadcn-laden-leer-fehler
        section: states-unknown
        aliases: [Speichern ohne Antwort, unbestätigtes Speichern, unbestätigte Speicherung, Speichern ohne Bestätigung, Timeout beim Speichern, keine Antwort, save timeout]
      exit-with-changes:
        category: Bearbeiten
        context: Formular
        situation: Abbruch
        section: exit-states
        question: Wann muss ich vor dem Verlust von Eingaben warnen?
        aliases: [Entwurf verwerfen, ungespeicherte Änderungen, unsaved changes, discard changes]
      delete-object:
        category: Handeln
        context: Dialog
        situation: Datenverlust
        title: Destruktive Aktionen bestätigen
        target: shadcn-destruktive-aktionen
        section: regeln
        question: Wann braucht das Löschen eine Bestätigung?
        aliases: [Löschen, löschen bestätigen, Delete, Entfernen, rückgängig machen, Undo, Papierkorb]
      form-check:
        category: Eingeben
        context: Formular
        situation: Fehler
        section: validation
        question: Wo zeige ich Fehler und wie komme ich zum betroffenen Feld?
        aliases: [Formularfehler, Eingabe ungültig, ungültige Eingabe, validation error, error message]
      wait-progress:
        category: Zustände
        context: Datei
        situation: Laden
        section: loading-flow
        question: Ab wann lässt sich der Fortschritt messen?
      shadcn-auswahl-und-suche: {category: Auswählen, context: Liste, section: regeln}
      shadcn-felder-und-fehlermeldungen: {category: Eingeben, context: Formular, situation: Fehler, section: regeln}
      shadcn-gestaltungs-pilot: {category: Verstehen}
      shadcn-komponenten-auswahl: {category: Auswählen}
      shadcn-method: {category: Verstehen}
      shadcn-systemzustaende: {category: Zustände}
      shadcn-tabellen-und-listen: {category: Finden, context: Tabelle}
      UX-001: {context: Liste}
      UX-002: {context: Liste}
      UX-004: {context: Formular, situation: Fehler}
      UX-005: {context: Formular}
      UX-006: {context: Datei, situation: Abbruch}
      UX-009: {context: Liste}
      UX-010: {context: Liste}
      UX-013: {context: Tabelle}
      UX-017: {context: Liste, situation: Keine Treffer}
      UX-020: {context: Tabelle}
      UX-021: {context: Formular, aliases: [Gesamtpreis, total cost]}
      UX-023: {context: Formular, situation: Abbruch}
      UX-026: {context: Liste, situation: Laden}
      UX-029: {context: Liste}
  guidance:
    - why: Behalte die Suchanfrage im Feld. Zeige, welcher Filter die Auswahl einschränkt und wie alle Einträge
        wieder erscheinen.
      scope: task
      section: search-empty
      synonyms:
        - Nulltreffer
        - keine Treffer
        - ohne Treffer
        - 0 Treffer
        - nichts gefunden
        - kein Ergebnis
        - keine Ergebnisse
        - keine Suchergebnisse
        - Trefferliste
        - Suchbegriff löschen
        - Ergebnisliste
        - Zurück zur Liste
    - why: Keine Treffer, noch keine Einträge oder ein fehlgeschlagener Abruf? Entscheide, wann eine neue Suche
        hilft und wann ein erneuter Abruf nötig ist.
      scope: task
      section: empty-or-failed
      synonyms:
        - keine Treffer
        - ohne Treffer
        - 0 Treffer
        - nichts gefunden
        - kein Ergebnis
        - keine Ergebnisse
        - Zugriff
        - Berechtigung
        - Verbindung
        - Serverfehler
        - erneut laden
        - noch keine Daten
    - why: Beim Abbruch mit Änderungen schützt «Weiterbearbeiten» die Eingabe. Verwerfen entfernt nur die
        ungespeicherte Änderung. Zum Projektpilot.
      scope: task
      section: exit-with-changes
      synonyms:
        - Formular abbrechen
        - Abbrechen
        - Datenverlust
        - Verlust
        - Eingaben verlieren
        - Änderungen verwerfen
    - why: Das Entfernen der Dateien ist unumkehrbar. Mit «Abbrechen» im Alert Dialog bleiben das Projekt und die
        Dateien erhalten.
      scope: task
      section: delete-object
      synonyms:
        - Datenverlust
        - Verlust
        - Unwiderruflich
        - Projekt löschen
    - why: Führe von der Fehlerübersicht zur Eingabe und bewahre den Rest. Lass Änderungen vor dem Senden prüfen.
      scope: task
      section: form-check
      synonyms:
        - Pflichtfeld
        - Validierung
        - Prüfen
        - Eingabefehler
        - Absenden
        - Fehlermeldung
        - Korrektur
        - Schritte
        - Formular speichern
    - why: Entscheide zwischen Platzhalter, laufender Rückmeldung und messbarem Fortschritt. Zeige, was
        währenddessen bedienbar bleibt.
      scope: task
      section: wait-progress
      synonyms:
        - Laden
        - Hochladen
        - Upload
        - Datei übertragen
        - Fortschrittsbalken
        - Status
        - Wartezeit
        - Spinner
        - Skeleton
        - Prozent
        - Dauer
        - verzögert
  patterns:
    - synonyms:
        - Gesamtbetrag
        - Gesamtsumme
        - Betrag
        - Zusammenfassung
        - Summen prüfen
        - Folgen
        - Konsequenzen
      patternId: UX-021
      relations:
        - why: Gesamtbetrag und Folgen müssen vor der Entscheidung sichtbar sein.
          scope: rule
          target: shadcn-main-sidebar
          section: ms-rules
        - why: Bei der Rückkehr aus der Zusammenfassung sollen bisherige Angaben erhalten bleiben.
          scope: rule
          target: shadcn-formulare-validierung
          section: goals
        - why: Eine Korrektur kann die Summe ändern. Prüfen und verbindlich übermitteln sind zwei Schritte.
          scope: rule
          target: shadcn-review-decision
          section: guide-rules
    - synonyms:
        - Kostenvergleich
        - Preisvergleich
      patternId: UX-024
  synonyms:
    - unumkehrbar
    - löschen
    - Abbruch
    - verwerfen
    - entfernen
    - rückgängig machen
skill: arve-pattern-handbook
skillSource: page-type
path: /systems/shadcn/patterns
presentation:
  key: arve.pattern-catalog
  version: 1.0.0
sources:
  - label: "GOV.UK: Patterns"
    url: https://design-system.service.gov.uk/patterns/
    type: documentation
  - label: "Cloudscape: Ungespeicherte Änderungen"
    url: https://cloudscape.design/patterns/general/unsaved-changes/
    type: documentation
  - label: "Carbon: Patterns"
    url: https://www.carbondesignsystem.com/building-blocks/core/patterns/overview
    type: documentation
---

<!-- block: exit-with-changes -->

<!-- block: delete-object -->

<!-- block: search-empty -->

<!-- block: empty-or-failed -->

<!-- block: form-check -->

<!-- block: wait-progress -->

<!-- block: UX-001 -->

<!-- block: UX-002 -->

<!-- block: UX-003 -->

<!-- block: UX-004 -->

<!-- block: UX-005 -->

<!-- block: UX-006 -->

<!-- block: UX-008 -->

<!-- block: UX-009 -->

<!-- block: UX-010 -->

<!-- block: UX-011 -->

<!-- block: UX-012 -->

<!-- block: UX-013 -->

<!-- block: UX-014 -->

<!-- block: UX-016 -->

<!-- block: UX-017 -->

<!-- block: UX-018 -->

<!-- block: UX-019 -->

<!-- block: UX-020 -->

<!-- block: UX-021 -->

<!-- block: UX-022 -->

<!-- block: UX-023 -->

<!-- block: UX-024 -->

<!-- block: UX-025 -->

<!-- block: UX-026 -->

<!-- block: UX-027 -->

<!-- block: UX-028 -->

<!-- block: UX-029 -->

<!-- block: UX-030 -->

<!-- text: catalog-sources -->

Die 28 beobachteten Abläufe stammen aus der Referenzaufnahme vom 20.11.2026. Bei einzelnen Ansichten beschreiben die Schritte die Lesereihenfolge.

<!-- text: registry-notes -->

Die Aufnahme belegt weder Barrierefreiheit noch die Eignung für alle Bildschirmgrössen. Prüfe für dein Produkt auch Fehler, Abbruch und Wiederaufnahme.

<!-- text: next-steps -->

- [Komponenten finden](../komponenten/index.md)
- [Layout wählen](../layout/index.md)
