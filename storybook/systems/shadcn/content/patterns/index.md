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
        - Filter zurücksetzen
        - Filter entfernen
        - Trefferliste
        - Suchbegriff löschen
        - Ergebnisliste
        - Zurück zur Liste
    - why: Keine Treffer, noch keine Einträge oder ein fehlgeschlagener Abruf? Entscheide, wann eine neue Suche
        hilft und wann ein erneuter Abruf nötig ist.
      scope: task
      section: empty-or-failed
      synonyms:
        - Nulltreffer
        - keine Treffer
        - ohne Treffer
        - 0 Treffer
        - nichts gefunden
        - kein Ergebnis
        - keine Ergebnisse
        - Ladefehler
        - Fehler beim Laden
        - Abruf fehlgeschlagen
        - Zugriff
        - Berechtigung
        - Verbindung
        - offline
        - Netzwerkfehler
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
  - label: GOV.UK · Patterns
    url: https://design-system.service.gov.uk/patterns/
    type: documentation
---

<!-- text: catalog-intro -->

## Aufgaben und beobachtete Abläufe

Suche nach einer Aufgabe wie «Änderungen verwerfen». Die Leitfäden helfen bei der Entscheidung. Beobachtete Abläufe liefern weitere Ideen.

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

<!-- text: registry-notes -->

## Zwei weitere Kandidaten ohne aktuelle Beobachtung

UX-007 · Dashboard anpassen · Kategorie: Bearbeiten · Kandidat ohne aktuelle Beobachtung. Kein Ablauf aus der aktuellen Aufnahme verfügbar.

UX-015 · Karussell anhalten · Kategorie: Verstehen · Kandidat ohne aktuelle Beobachtung. Kein Ablauf aus der aktuellen Aufnahme verfügbar.

<!-- text: pattern-guidance -->

## Welcher Verlust droht?

Bei [ungespeicherten Änderungen](../layout/beispiele/projektpilot.md) bleibt die gespeicherte Fassung erhalten. Wer ein [Projekt endgültig löscht](../komponenten/alert-dialog.md), verliert auch die gespeicherten Dateien.

[Formulare prüfen](formulare-validierung.md) · [Suche erhalten](suchen-filtern.md) · [Fehler beheben](laden-leer-fehler.md) · [Fortschritt zeigen](laden-und-fortschritt.md)

[Destruktive Aktionen](https://benjamindamm.github.io/arve/handbuch/wissen/destruktive-aktionen) · [Systemzustände und Wiederherstellung](https://benjamindamm.github.io/arve/handbuch/wissen/systemzustaende) · [Werte auswählen](https://benjamindamm.github.io/arve/handbuch/wissen/auswahl-und-suche) · [Tabellen und Listen](https://benjamindamm.github.io/arve/handbuch/wissen/tabellen-und-listen)

Benenne, was nach dem Bestätigen passiert. [Aktionen verständlich formulieren](https://benjamindamm.github.io/arve/handbuch/wissen/content-design)

<!-- text: catalog-sources -->

## Quellen und Prüfgrenzen

Grundlage ist eine begrenzte Referenzaufnahme vom 20.11.2026 mit 28 beobachteten Mustern. Zwei weitere Kandidaten sind verzeichnet, wurden in dieser Aufnahme aber nicht beobachtet. Die IDs bleiben bei weiteren Bearbeitungen erhalten. Kategorien und Tags helfen beim Finden; sie sagen nichts über die Qualität oder Umsetzbarkeit eines Patterns aus.

Die Vorschauen fassen Beobachtungen redaktionell zusammen. Bei einer einzelnen betrachteten Ansicht beschreiben die drei Schritte eine Lesereihenfolge, keine ausgeführten Aktionen. Beim Kandidaten stehen die tatsächlichen Beobachtungen, ergänzenden Prüfungen und offenen Fragen.

Es liegt keine allgemeine fachliche, responsive oder barrierefreie Freigabe vor. Lokale Komponentenfähigkeiten sowie vollständige Erfolgs-, Fehler-, Abbruch- und Wiederaufnahmewege müssen für ein konkretes Produkt separat geprüft werden.

[Cloudscape · Ungespeicherte Änderungen](https://cloudscape.design/patterns/general/unsaved-changes/) · [Carbon · Patterns](https://www.carbondesignsystem.com/building-blocks/core/patterns/overview)
