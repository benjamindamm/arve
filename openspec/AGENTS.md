# OpenSpec · Arbeitsregeln

Zuerst [Übersicht und Zuständigkeiten](modularity-roadmap.md) lesen; für gemeinsame Begriffe den [Basis-Einstieg](changes/add-design-system-modules/START-HERE.md) nutzen. Danach nur die für den Auftrag nötigen Dokumente laden.

- `analysis.md`: belegter Ausgangsstand; nicht nachträglich als Nachweis zukünftigen Codes darstellen.
- `proposal.md`: Problem, Umfang und Fähigkeiten.
- `design.md`: Entscheidungen und Zielarchitektur; Codebeispiele sind Entwürfe.
- `specs/*/spec.md`: normative Anforderungen mit Szenarien.
- `tasks.md`: offene Umsetzung in Reihenfolge.

Ändert eine Entscheidung das Verhalten, betroffene Szenarien und Aufgaben ebenfalls anpassen. Widersprüche offen nennen. Keine App implementieren, nur weil eine Spezifikation erstellt oder geprüft wurde. `openspec status` zeigt Vollständigkeit der Dokumente, keine Funktionsabnahme.

Prüfung: `openspec validate --all --strict --no-interactive`. OpenSpec CLI ist ein Entwicklungswerkzeug, keine neue Arve-Laufzeitabhängigkeit. Keine automatische Archivierung oder Übernahme in Baseline-Spezifikationen ohne abgeschlossene Umsetzung.
