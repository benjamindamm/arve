# Offene Entscheidungen

Jede Frage ist eine echte Entscheidung, nicht eine Aufgabe. Ohne Antwort bleibt der Folgeentwurf gesperrt. Empfehlungen sind Vorschläge des Entwurfs, keine Vorgaben.

## Entscheidungsreihenfolge

Q1 legt den Zuschnitt des ersten Durchstichs fest. Q2 prägt das Datenmodell. Q12 und Q16 bestimmen das Anker-Vokabular, Q3 und Q4 legen fest, was der Harness überhaupt behaupten darf. Q15 bündelt die Pilotentscheidung. Der Rest ist danach beantwortbar.

---

## Q1 — Welcher Artefakttyp kommt zuerst?

Der Harness kann nur prüfen, was er versteht. Der erste Artefakttyp bestimmt Genauigkeit, Nutzen und Aufwand.

- **A) Strukturierte UI-Beschreibung** (Seite, Komponenten, Zustände, Tokens, Beschriftungen). Höchste Trefferquote, aber der Agent muss sie zuverlässig liefern.
- **B) Code oder DOM-Snapshot.** Praktisch für Pull Requests, gut für Anwesenheit und Tokens, blind für Gestaltung.
- **C) Screenshot.** Niedrigste Hürde, schwächste Belege, nicht reproduzierbar.
- **D) Contract-Referenz.** Präzise, aber nur für Systeme mit gebundener Library.

**Empfehlung:** B plus A zuerst, C ausdrücklich nur assisted. **Blockiert:** Prüfarten, Ergebnisformat, Golden-Set, CI-Variante.

## Q2 — Regel als Blocktyp oder eigene Collection?

- **A) Blocktyp auf der Seite.** Publikation bleibt die Seite als Einheit; Snapshot, Freigabehash, Export, Statik und MCP-Projektion funktionieren unverändert. Ein Regelverzeichnis entsteht als abgeleiteter Index.
- **B) Eigene Collection mit Bezug auf Seite und Abschnitt.** Regeln sind seitenübergreifend wiederverwendbar und zentral pflegbar, zerschneiden aber die publikationsatomare Seite und verändern Freigabehash, Snapshot und Export.

**Empfehlung:** A zuerst, B erst wenn Regeln tatsächlich geteilt werden müssen. **Blockiert:** Datenmodell, Migrationspfad, Projektion, Aufwand der Redaktion.

## Q3 — Welche Prüfarten sind zulässig, und wer rechnet?

- **A) Kleine feste Menge generischer Arten** (`measure`, `presence`, `token`, `contract`, `assisted`, `manual`), servergerechnet, datengetrieben.
- **B) Freie Prüfdefinition pro Regel** (Ausdruck, Skript, Selektor). Mächtiger, aber Code im Inhalt und Systemverzweigung im Laufzeitcode.
- **C) Nur assisted** — Modell interpretiert Regeltext gegen Artefakt. Billig, aber nicht reproduzierbar.

**Empfehlung:** A. **Blockiert:** Ehrlichkeitsgrenze des Ergebnisses, Aufwand, Testbarkeit.

## Q4 — Wie verbindlich ist ein Review-Ergebnis?

- **A) Gesprächsartefakt.** Lesend, nicht gespeichert, wie `compare_color_roles`. Kein Schema, kein Rechteweg.
- **B) Gespeichertes Review** als eigene Collection mit Verlauf und Bezug zu Seite/Regelstand. Braucht Rechte, Aufbewahrung und Datenschutzentscheidung.
- **C) CI-Prüfung.** Derselbe Regelsatz als Werkzeug gegen einen Pull Request.

**Empfehlung:** A zuerst, C als zweite Stufe auf demselben Regelsatz, B nur bei belegtem Bedarf. **Blockiert:** Werkzeugform, Datenmodell, Betrieb.

## Q5 — Was geschieht mit `searchMetadata.scope`?

- **A) `scope` in das Regelobjekt überführen; Discovery-Hinweise hängen an der Regel.** Eine Quelle der Wahrheit.
- **B) Beides parallel führen.** Billiger jetzt, garantiert auseinanderlaufende Klassifikation.

**Empfehlung:** A mit einem prüfbaren Migrationsschritt für bestehende Einträge. **Blockiert:** Regelmodell, Migration, Suchverhalten.

## Q6 — Wie wird Abdeckung berichtet, und gibt es ein Urteil?

- **A) Nur Befunde plus Abdeckungszahlen**, kein Gesamtwert.
- **B) Zusätzlich ein Urteil** wie „freigabefähig" oder „blockiert", abgeleitet aus Modalitäten.
- **C) Zusätzlich ein numerischer Wert** („UX-Score").

**Empfehlung:** A, B erst wenn die Mehrheit der Regeln deterministisch prüfbar ist. C wird nicht empfohlen: scheinpräzise und nicht belegbar. **Blockiert:** Ergebnisformat, Verständlichkeit, Haftung.

## Q7 — Gelten globale Arve-Leitfäden im Review mit?

`pageScope: global` ist ein bestehendes Konzept. Offen ist, ob ein Review pro System auch globale Leitfäden prüft und wie das im Ergebnis gekennzeichnet wird.

- **A) Nein.** Review gilt nur für ein System und dessen Regelstand.
- **B) Ja, getrennt ausgewiesen** als eigener Abschnitt mit eigenem Stand.

**Empfehlung:** B, aber erst nach Q1/Q2 und mit eigener Kennzeichnung. **Blockiert:** Scope-Modell, Ergebnisformat.

## Q8 — Wie entstehen Regeln aus bestehenden Do/Don't-Inhalten?

- **A) Deterministisch ableiten** (Empfehlung und Begründung übernehmen), Bedingungen und Modalität redaktionell nachziehen.
- **B) Vollständig redaktionell neu erfassen.**
- **C) Bestehende Blöcke unverändert lassen** und Regeln nur für neue Inhalte verlangen — dauerhaft zwei Qualitäten.

**Empfehlung:** A mit einem Bericht „abgeleitet, ungeprüft" und sichtbarem Fortschritt. **Blockiert:** Migration, Aufwand, Datenqualität.

## Q9 — Bleibt Retrieval optional?

- **A) Ja.** Der lexikalische Kern bleibt Pflicht; hybride Suche und Embeddings sind zuschaltbar und fallen auf lexikalisch zurück.
- **B) Nein.** Semantische Kandidatensuche wird Voraussetzung für assisted-Prüfungen.

**Empfehlung:** A. **Blockiert:** Betrieb ohne LLM-Endpoint, statischer Modus, Abhängigkeiten.

## Q10 — Wie wird die Wirkung belegt?

- **A) Golden-Set** aus Artefakten mit bekannten Befunden, inklusive „nicht anwendbar" und „keine Regel"; Messung von False Positives/Negatives.
- **B) Nur redaktionelle Stichprobe.**
- **C) Kein Nachweis, Einführung auf Zuruf.**

**Empfehlung:** A vor der ersten Freigabe des Harness. **Blockiert:** jede Aussage über Qualität, CI-Eignung.

## Q11 — Wird UI Contracts zur Prüfquelle?

- **A) Ja, nur wenn eine Library gebunden ist**; ohne Contract entfallen `contract`-Prüfungen und werden als nicht erreichbar ausgewiesen.
- **B) Nein.** Review bleibt unabhängig von Contracts.

**Empfehlung:** A, weil die Bindung optional ist und Arve ohne Contracts funktionieren muss. **Blockiert:** Prüfarten, Abdeckungsangabe.

## Q12 — Woher kommt das Anker-Vokabular?

Eine Regel ist nur auswertbar, wenn ihre Anker auf einer kontrollierten Liste stehen und im Artefakt wiedererkannt werden.

- **A) Katalog als Quelle** (Seiten, Komponenten, Pattern-Katalog). Immer vorhanden, auch ohne Contracts.
- **B) UI-Contract-Referenzen als Quelle.** Präziser, setzt aber eine gebundene Library voraus.
- **C) Beides, mit Vorrang der Contract-Referenz wenn gebunden**, sonst Katalog.

**Empfehlung:** C. **Blockiert:** Ankerauflösung, Abdeckungsangabe, Verhalten ohne Contracts.

## Q13 — Handlungsanker: bestehender `UX-###`-Katalog oder eigenes Aufgaben-Vokabular?

- **A) Den Pattern-Katalog erweitern** und als Gültigkeitsanker zulassen. Dafür müsste der `candidate`-Status fachlich aufgelöst werden.
- **B) Ein eigenes, gröberes Aufgaben-Vokabular** (etwa 15–25 Aufgaben wie „Formular abschicken", „Fehler korrigieren", „Auswahl treffen").
- **C) Im ersten Schritt keine Handlungsanker.** Nur Komponente, Zustand, Kontext, Ort.

**Empfehlung:** C zuerst, B danach; A nur, wenn der Katalog fachlich geprüft ist. **Blockiert:** assisted-Prüfungen, Abdeckung, Redaktionsaufwand.

## Q14 — Wie wird „gilt immer" dargestellt?

- **A) Eigener Wert `always`.** Eindeutig auswertbar, globale Regeln bleiben sichtbar.
- **B) Leere Bedingung bedeutet immer.** Kürzer, aber nicht von „nie ausgewertet" unterscheidbar.

**Empfehlung:** A. **Blockiert:** Auswertung globaler Regeln, Ergebnisformat.

## Q15 — Welcher Pilotumfang?

- **A) Ein System, komponentengebundene und `always`-Regeln, Eingabe Code/DOM.** Vollständig deterministisch, sofort CI-fähig.
- **B) Alle Ankerarten gleichzeitig.** Größte Abdeckung, aber Handlungs- und Zustandsanker sind noch nicht belegt.
- **C) Screenshot-first.** Niedrigste Hürde, schwächste Belege.

**Empfehlung:** A, danach Zustand, dann Kontext, dann Handlung. **Blockiert:** Aufwand, Golden-Set, Aussagekraft des ersten Ergebnisses.

## Q16 — Was ist die kanonische Komponentenidentität?

`Pages.ts` erlaubt heute, dass die Handbuch-Kennung von der optionalen Contract-Kennung abweicht.

- **A) Handbuch-Kennung ist kanonisch**, Contract ist optionaler Beleg.
- **B) Contract-Kennung ist kanonisch**, das Handbuch bindet daran.
- **C) Beide gleichrangig mit expliziter Zuordnung** pro Komponente.

**Empfehlung:** C, weil die Trennung bereits existiert und Systeme ohne Contract sonst keinen Anker hätten. **Blockiert:** Ankerauflösung, Befundzuordnung, Systeme ohne Contracts.

---

## Nicht zur Entscheidung gestellt

Diese Punkte folgen aus den bestehenden Projektregeln und stehen nicht zur Abstimmung:

- Veröffentlichte Daten bleiben die gemeinsame Grundlage für Portal, Statik und MCP. Entwürfe erscheinen in keinem Review.
- Ein Review ist lesend und veröffentlicht nichts; Befunde sind kein Freigabeersatz.
- Keine Systemverzweigung im Laufzeitcode; Regeln, Bedingungen und Prüfarten sind Daten.
- Ein Review gilt für genau ein System und einen Regelstand; systemübergreifende Bewertungen sind unzulässig.
- Keine Klassifikation durch ein Modell zur Laufzeit.
- Anker sind kontrollierte Werte, kein Freitext. Die Auflösung wird beim Publizieren geprüft, nicht erst im Review.
- Handlungsanker erzeugen nie einen `fail`; sie wählen Kandidaten aus und liefern höchstens assisted-Befunde.
- Ein nicht auflösbarer Anker wird als `unverified` berichtet, niemals als `pass`.
