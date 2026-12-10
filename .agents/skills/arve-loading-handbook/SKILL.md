---
name: arve-loading-handbook
description: Erarbeite oder prüfe eine UX-Handbuchseite zu Laden und Fortschritt. Klärt Ladebereich, passende Anzeige, Platzstabilität, erlaubte Interaktionen und Abschluss aus Quellen und Rückfragen; für beliebige Design-Systeme, nicht zur Implementierung von Loader-Komponenten oder Backendprozessen.
---

# Laden und Fortschritt im Handbuch erklären

Die Seite hilft entscheiden, **was lädt, wo es sichtbar wird und was währenddessen möglich bleibt**. Spinner, Skeleton und Fortschrittsbalken sind mögliche Bausteine; ihre Aufzählung allein erklärt keinen Ladeablauf.

Schreibe alltagsnah: „Lass die bisherigen Einträge stehen“ statt „Kontext beim partiellen Nachladen erhalten“. Nenne konkret, was gesperrt wird und was weiter nutzbar bleibt. Einmal als Beispiel kennzeichnen genügt; die Texte an den Anzeigen dürfen danach wie verständliche Produktrückmeldungen klingen. Keine Erzählung über „lokale Ergebnisfälle“, „belegte Mengenbezüge“ oder den Prüfablauf vor die Gestaltung stellen.

Kläre Zielsystem und Auftrag: vorhandene Regeln dokumentieren, Lücken prüfen oder einen ausdrücklich delegierten Entwurf ausarbeiten. Lies vorhandene Lade-, Feedback- und relevante Komponentenseiten gezielt. Trenne Bibliotheksfunktion, Systemregel und lokale Beispielentscheidung. Fehlende Angaben bleiben offen; weder ein Backdrop noch eine vollständige Interaktionssperre ist vorausgesetzt.

## Entscheidungen erarbeiten

Nutze die [Ladefragen](references/loading-questions.md), um vorhandene Antworten zuzuordnen und tatsächliche Lücken zu klären. Frage in kleinen zusammengehörigen Bündeln; bereits vorhandene oder delegierte Entscheidungen nicht erneut abfragen. Ein unbekannter Bedarf ist nicht automatisch irrelevant.

Halte diese Dimensionen auseinander:

- **Aufgabe und Phase:** erstmalig laden, vorhandene Daten aktualisieren, Inhalte ergänzen oder eine Änderung verarbeiten.
- **Bereich:** einzelne Aktion, Passage, Bild/Grafik, Card, Liste oder ganze Ansicht.
- **Bekanntes Ergebnis:** Inhaltsform, voraussichtlicher Platz, Datenumfang und messbarer Fortschritt sind unterschiedliche Kenntnisse.
- **Anzeige:** sichtbarer Text, reservierte Fläche, Skeleton, Spinner oder bestimmter/unbestimmter Fortschritt.
- **Bedienbarkeit:** unabhängig weiterarbeiten, nur abhängige Aktionen sperren oder begründet den ganzen Kontext blockieren.

Keine automatische Kette „langsam → grosser Spinner → ganze Seite gesperrt“. Eine Anzeige reserviert nicht automatisch Platz und eine dunklere Fläche sperrt keine Tastatur. Umgekehrt ist `aria-busy` keine Interaktionssperre. Für jedes verwendete Rezept benennen: betroffener Bereich, Anzeigeort, weiterhin mögliche Handlung, gesperrte Handlung samt Grund und Ende der Sperre. Diese Zuordnung darf kompakt bei der Probe stehen.

## Zeigen statt ausführen lassen

Zeige früh **denselben Inhalt während und nach dem Laden**. Form, Ausdehnung und Reihenfolge sollen den späteren Inhalt nachvollziehbar ankündigen. Ein grosser Kartenplatzhalter für eine kurze Textantwort braucht eine andere Lösung; ein Spinner allein reserviert keinen Bildraum. Unbekannte Mengen nicht mit einer riesigen erfundenen Inhaltsstruktur überdecken.

Wähle Beispiele nach den unterschiedlichen Entscheidungen des Zielsystems. Ein kurzer Text, ein Medium/Diagramm und eine ausgelöste Aktion können andere Regeln benötigen; nicht für jede Kombination eine Demo erzeugen. Eine vorhandene, weiter bedienbare Nachbaraktion macht eine lokale Sperre verständlich. Bei globaler Sperre muss erkennbar werden, warum ein lokaler Ladebereich nicht reicht.

Statische Zustandsvergleiche genügen, wenn Auslöser, Ergebnis und Bediengrenzen erkennbar sind. Eine steuerbare Probe ist sinnvoll, wenn gerade der Wechsel, Platzstabilität oder Mehrfachauslösung geprüft werden soll. Simulation als solche kennzeichnen; Start, Abschluss und Fehler bewusst wiederholbar machen. Keine automatische Endlosschleife oder unechte Speicherung behaupten.

Vorgefertigte CMS-Proben nur verwenden, wenn sie die relevante Entscheidung zeigen. Eine Feldprobe ersetzt keine beliebige Ladeansicht; fehlen passende Mittel, die Darstellungslücke benennen. Beispiele bleiben auswechselbare Systemdaten, keine systemabhängige Renderer-Verzweigung.

## Seite strukturieren

In Arve den vorhandenen Seitentyp `pattern` verwenden, üblicherweise unter **UX-Patterns → Laden und Fortschritt**. Die sichtbare Gliederung folgt dem Seitentyp, nicht der Reihenfolge der Autorenfragen:

| Feld | Aufgabe |
| --- | --- |
| `task` | Kurz erklären, was die Person während des Wartens verstehen und weiter tun können soll. |
| `usage` | Wahlhilfe für Ladebereich, Inhaltsform und passende Anzeige; Einschränkungen direkt zuordnen. |
| `flow` | Früh sichtbarer Vergleich oder Ablauf: Auslösen → Laden → Ergebnis, mit Bediengrenzen am Beispiel. |
| `states` | Aktualisierung, Teilantworten, leer, Fehler, lange Wartezeit und gegebenenfalls unklaren Ausgang auseinanderhalten. |
| `accessibility` | Tatsächliche Erreichbarkeit, Fokus, angemessene Ansagen, reduzierte Bewegung und konkrete Prüfungen. |

Quellen nahe an ihren Aussagen beziehungsweise als externe Quellen verlinken. Spinner-/Skeleton-/Progress-Seiten führen deren Varianten und Semantik weiter; Feedback führt die Bedeutung des Ergebnisses, Animation dessen Bewegungsrezept. Keine zweite vollständige Komponentenbeschreibung oder identische Absätze in mehreren Feldern anlegen. Bestehende Seiten und URLs bei einer Übernahme erhalten; ein neues Themenpattern ersetzt nicht ungefragt den bisherigen Zustandsüberblick.

## Gegenprobe

Prüfe die Seite an einer belegten oder ausdrücklich entworfenen Aufgabe: Kann eine Person Anzeige und Bereich wählen, erlaubte Handlungen erkennen und den Abschluss einordnen, ohne mündliche Zusatzregeln zu benötigen? Ein bewusst offener Punkt ist eine zulässige Antwort.

Bei technischen Proben im **tatsächlichen Portal** prüfen, nicht nur eigenständig: Auslösen, langsames Laden, Austausch, Fehler und erneuter Versuch; aktivierbare Nachbaraktion und gesperrte abhängige Aktion mit Maus und Tastatur. Eine Sandbox kann lokale Formularabläufe verhindern. Ein sichtbarer Button oder Skeleton belegt den Ablauf nicht.

Breite und schmale Ansicht mit passendem realistischem Inhalt vergleichen: Springen Leseposition, Fokus, Cardhöhe oder das angepeilte Bedienelement? Bleiben Bilder/Grafiken im vorgesehenen Format und Buttons bei wechselndem Label stabil? Natürliche Inhaltsänderung von vermeidbarem Ladesprung unterscheiden; eine CLS-Zahl allein ist kein UX-Urteil.

Nur ausgeführte Prüfungen mit Kontext berichten. Keine generelle Zugänglichkeits- oder Plattformfreigabe aus einer Simulation. Der Skill gibt Fragen, Struktur und Qualitätskriterien vor; konkrete Zeitgrenzen, Masse, Sperren, Texte und Produktabläufe werden aus dem Zielsystem erarbeitet.
