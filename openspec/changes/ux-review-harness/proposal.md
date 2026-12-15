# UX-Review-Harness auf Basis von UX-Regeln

**Status: Erkundung mit offenen Entscheidungen.** Dieses Dokument hält Befunde und Fragen fest. Es spezifiziert kein Verhalten, autorisiert keine Umsetzung und begründet keine Schema-, Code- oder Datenbankänderung. Verbindlich wird erst ein Folgeentwurf nach den Entscheidungen in [questions.md](questions.md).

## Why

Arve liefert heute veröffentlichte Handbuchseiten und Regelhinweise, aber kein prüfbares Verfahren. Ein Agent, der eine Oberfläche beurteilen soll, bekommt Prosa und muss selbst entscheiden, ob eine Aussage Pflicht, Empfehlung oder Beispiel ist. Genau diese Ableitung ist die unzuverlässige Stelle.

Zwei bestehende Befunde begrenzen das:

- `searchMetadata` trägt bereits einen Geltungsbereich `task`, `example`, `rule` (`src/docs/search-metadata.ts`). Die Klassifikation hängt aber an einem Discovery-Hinweis, nicht an einer Regel. `docs/contracts/search-metadata.md` hält ausdrücklich fest: „Suchmetadaten erzeugen keine fachliche Freigabe; die Einstufung als Regel bleibt Sache der Inhaltsprüfung."
- Do/Don't-Inhalte existieren als Block `guideline` mit `recommendation: do|dont` und Pflichtbegründung (`src/collections/Pages.ts`), haben aber keine eigene Kennung, keine Geltungsbedingungen und keine Modalität.

Damit fehlt die Grundlage für einen Review: eine adressierbare, klassifizierte Regel mit Beleg und ein Ergebnisformat, das sagt, was geprüft wurde und was nicht.

## What Changes

Falls die Fragen in [questions.md](questions.md) entsprechend entschieden werden, umfasst der Folgeentwurf voraussichtlich:

- Ein Regelobjekt als veröffentlichte, systemgebundene Einheit mit stabiler Kennung, Modalität, prüfbarem Satz, Begründung, Geltungsbedingungen, Ausnahmen, Alternative, Beleg und Status.
- Eine geschlossene Gültigkeitsbedingung über ein kontrolliertes Anker-Vokabular (Komponente, Zustand, Kontext, Ort, Handlung), das die Regel deklariert und das eingereichte Artefakt wiedererkennt; Anker werden beim Publizieren auf Auflösbarkeit geprüft.
- Eine datengetriebene Prüfbarkeitsangabe pro Regel (`measure`, `presence`, `token`, `contract`, `assisted`, `manual`) ohne Systemverzweigung im Laufzeitcode.
- Ein definiertes Review-Artefakt (strukturierte Beschreibung, Code/DOM, Screenshot, Contract-Bezug) mit ausdrücklicher Abdeckungsangabe.
- Ein Ergebnisformat mit Befunden, Belegstellen und Abdeckung; kein Gesamtwert, kein „bestanden" ohne Abdeckung.
- Ergänzende MCP-Werkzeuge für Regelauswahl und Review; der bestehende lesende MCP-Vertrag und die gemeinsame Projektion für Live, Statik und MCP bleiben erhalten.
- Eine Option, denselben Regelsatz später als Prüfung in der CI zu verwenden.

Nicht Teil dieses Vorhabens: eine neue Suchmaschine, ein Vektorindex als Voraussetzung, eine automatische Veröffentlichung von Befunden oder ein Ersatz der redaktionellen Freigabe.

## Capabilities

### New Capabilities

- `ux-review-harness`: Arbeitsbegriff für ein prüfbares Review-Verfahren auf Basis klassifizierter UX-Regeln. Noch nicht zugesagt; Umfang und Grenzen sind offen.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Die bestehenden Regeln für veröffentlichte Daten, lesenden MCP und Systemunabhängigkeit gelten unverändert weiter.

## Impact

Betroffen wären das Regelmodell im Seiteninhalt, sein Anker-Vokabular, die Projektion in Suche/MCP/Statik sowie neue MCP-Werkzeuge. Nicht betroffen: Rechte, Freigabe, Historie, Seitenhierarchie und die Systemunabhängigkeit der Laufzeit.

Befunde, Belege und Grenzen: [findings.md](findings.md). Offene Entscheidungen: [questions.md](questions.md). Offene Klärungsschritte: [tasks.md](tasks.md).
