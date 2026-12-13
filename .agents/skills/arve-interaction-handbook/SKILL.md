---
name: arve-interaction-handbook
description: Erarbeite oder prüfe Interaktionsgrundlagen eines Design-System-Handbuchs. Führt zu anschaulichen Seiten über Aktionen und Navigation, Tastatur, Fokus, Escape und Textcursor; nicht zur Implementierung einer App oder zur vollständigen Accessibility-Abnahme.
---

# Interaktion erarbeiten

Das Kapitel hilft einem Team, erwartbares Verhalten festzulegen und verständlich darzustellen: Was führt zu einem Ziel, was löst eine Aktion aus, wo wird gerade bedient und was geschieht beim Bestätigen oder Schliessen? Es verbindet Gestaltung und Bedienung, ohne Komponenten-APIs zu wiederholen.

## Seitenaufbau in Arve

Lege die Interaktionsseite als `foundation` direkt unter dem Kapitel „Grundlagen“ an. Verwende die Standarddarstellung mit den Abschnitten Zweck, Rollen, Quelle und Barrierefreiheit. Soll das Kapitel ein Kartenraster zeigen, wähle an der Kapitelübersicht (`overview`) die Darstellung „Grundlagenübersicht“ und ergänze eine Darstellungskarte mit der URL-Kennung der Themenseite. Die Karte wird öffentlich sichtbar, sobald Übersicht und Zielseite veröffentlicht sind. [Felder und Darstellungsversion](../../../docs/contracts/canonical-page-structure.md#grundlagenübersicht-und-themenseiten)

## Auftrag und Ausgangslage

Bestimme aus dem Auftrag Zielsystem, Plattformen, vorhandene Regeln und gewünschte Tiefe. Lies gezielt die betroffenen Vorgaben, Komponenten und realen Aufgaben. Im **Bestand** bleiben fehlende Entscheidungen offen. Im **delegierten Entwurf** sind begründete lokale Vorschläge möglich; sie bleiben von belegten Regeln getrennt. Bereits delegierte Entscheidungen nicht erneut zur Erlaubnisfrage machen.

Ausgangspunkt ist eine zusammenhängende Seite **Interaktion** unter den Grundlagen. Ein Auftrag nur zu Links, Buttons oder Fokus bearbeitet diesen Teil. Bei genügend eigenständigem Inhalt sind verknüpfte Unterseiten möglich; weder eine feste Seitenzahl noch ein kompletter Themenkatalog sind vorgeschrieben. Vorhandene Gliederung berücksichtigen.

Nutze [Leserfragen und Darstellungen](references/page-plan.md) zur Planung und internen Abdeckungsprüfung. Quellen und Prüfbehauptungen anhand der [Quellen- und Prüfhilfe](references/sources-and-checks.md) behandeln. Keine anderen Autoren-Skills oder ganzen Handbücher vorsorglich nachladen.

## Entscheidungen vor Gestaltung

Trenne **Interaktionsabsicht**, **visuelle Gewichtung** und **Zustand**. Ein Link darf eine gefüllte Schaltfläche sein; ein Button darf als dezenter Text erscheinen. Verhalten, Beschriftung und Kontext müssen die Erwartung verständlich machen. Eine Darstellungsvariante namens „link“ in einer Bibliothek belegt keine Navigationssemantik.

Erarbeite die Wahl aus der Aufgabe: Ziel aufrufen, Handlung ausführen, Wert auswählen oder Inhalt ein-/ausblenden. Im Web sprechen ein adressierbares Ziel und erwartetes Linkverhalten für einen echten Link. Eine Aktion kann im Ablauf anschliessend navigieren; ein Formularabschluss wird dadurch nicht automatisch zum Link. Umgekehrt macht eine bislang fehlende Route ein eigentliches Navigationsziel nicht zur fachlichen Aktion. Auf nativen Plattformen deren eigene Navigations-/Bedienkonventionen beziehen; HTML-Elemente und URLs nicht universell voraussetzen.

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist.

Unterscheide **Hover, Tastaturfokus, Auswahl, Aktivierung, Textmarkierung und Einfügemarke**. Der Mauszeiger und ein blinkender Textcursor sind keine Fokusrahmen. Ein ausgewählter Eintrag kann ausgewählt bleiben, während der Fokus woanders liegt. Änderungen im Inhalt oder eine Erfolgsmeldung begründen für sich keinen Fokuswechsel.

Leite Tastatur- und Escape-Verhalten aus dem konkreten Bedienelement und Kontext ab. Kein globales „Enter bestätigt alles“, „Pfeile navigieren immer“ oder „Escape verwirft alle Eingaben“. Für ein relevantes Overlay klären: Öffnen, sinnvoller Anfangsfokus, Bewegung innerhalb/ausserhalb, Schliessen, Werterhalt und Rückkehr. Innere Auswahlfenster oder Texteingabe können eine Taste zuerst benötigen. Komponentenregeln und offene Konflikte ausdrücklich benennen.

Beim Textcursor native Eingabebedienung und Nutzer-/Systemeinstellungen berücksichtigen. Eine sichtbare Einfügemarke zeigt die Bearbeitungsstelle, kein Laden und keinen Erfolg. Eigenes Blinken oder andere Aufmerksamkeitssignale nur bei tatsächlichem Bedarf behandeln; Bedeutung, ruhige Alternative und betroffene Umgebung klären. Keine universelle Blinkfrequenz, CSS-Technik oder Präferenzunterstützung erfinden.

## Von Fragen zu einer lesbaren Seite

Beginne mit der **sichtbaren Interaktionssprache**, wenn die Seite Grundlagen für Designer vermitteln soll: Woran erkennt man Bedienbarkeit schon vor dem ersten Kontakt, was verändert Hover, was markiert Tastaturfokus, Betätigung, Auswahl oder Nichtverfügbarkeit? Semantik und Tastaturregeln allein beantworten diese Gestaltungsfragen nicht. Zeige dieselbe Komponente in direkt vergleichbaren Zuständen; ergänze kurze reale Bedienproben. Statische Zustandsmuster ausdrücklich von echtem Fokus unterscheiden.

Leite Signale aus dem System ab: etwa dauerhafte Unterstreichung von Textlinks, Verstärkung bei Hover, Fläche/Kontur für Aktionen und Felder sowie ein abgesetzter Fokusring. Nicht allein auf Farbe, Handzeiger oder Hover verlassen; Touch und helle/dunkle Umgebungen berücksichtigen. Hover darf die Fokusmarkierung nicht ersetzen. Auswahl bleibt sichtbar, wenn der Fokus weiterzieht. Konkrete Ringbreiten und Abstände sind lokale Rezepte, keine allgemeine Kontrastfreigabe.

Eine bewegte Fokusmarkierung („Flying Focus“) ist bei Bedarf eine optionale Vergleichsprobe, kein Pflichtmerkmal oder automatisch vorhandener Bibliotheksstandard. Der tatsächliche Fokus muss sofort und dauerhaft erkennbar bleiben; Animation ergänzt ihn nur. Reduzierte Bewegung und eine ruhige Alternative vorsehen. Aus dem Beispiel keine allgemeine WCAG-Konformität ableiten.

Plane pro Bereich **Leserfrage → sichtbarer Vergleich oder kurzer Ablauf → knappe Einsatzregel**. Beginne bei der Auswahlentscheidung, nicht mit einer langen Begriffsdefinition. Zeige etwa dieselbe Navigation einmal als Textlink und einmal prominent; beide behalten dasselbe Ziel. Daneben eine echte Aktion, damit Darstellung und Verhalten unterscheidbar werden.

Ein weiterer kleiner Zusammenhang kann Fokus, Auswahl, Eingabe und Schliessen verbinden. Er sollte nachvollziehbare Anfangs-/Endzustände zeigen. Wenige beschriftete Vergleiche sind hilfreicher als ein Absatz zu jeder Taste. Vollständigkeit entsteht durch beantwortete Entscheidungen, nicht durch wiederholte Prinzipien, Fazits oder Pflichtkarten. Ausführliche Erklärungen nur dort ergänzen, wo sie eine zusätzliche Entscheidung tragen.

Bei Textausgabe einen konkreten Darstellungsplan, kurze Tabellen oder eine Bildfolge liefern. Bei beauftragter Seitenumsetzung Beispiele tatsächlich bedienbar machen, sofern der Umfang das umfasst. Eine gezeichnete Fokusumrandung oder Textfolge nicht als nachgewiesene Tastaturbedienung ausgeben. Mobil müssen Beispiel, Beschriftung und Aussage zusammenpassen; Hover darf kein vorausgesetzter Zugang sein. Keine langen Kartenstapel oder breiten Tastentabellen als Standardlayout.

Fragen in kleinen zusammenhängenden Bündeln stellen: Aufgabe/Plattform zuerst, danach wirklich offene Regeln. Visuelle Alternativen bei Bedarf am selben Objekt zeigen. „Noch offen“ bleibt gültig. Keine Zustimmung, Freigaben oder universellen Firmenregeln simulieren.

## Ergebnis und Gegenprobe

Das Ergebnis enthält eine auffindbare Auswahlhilfe, konkrete Verhaltensvereinbarungen, anschauliche Beispiele und deren Herkunft. Bedingte Themen nur bei relevantem Bedarf vertiefen. In der internen Autorenprüfung pro Leserfrage Fundstelle, konkrete Lücke oder begründete Nichtanwendbarkeit festhalten; daraus keine sichtbare Fragebogenstruktur machen.

Gegenprobe: Kann jemand für eine reale Aufgabe die passende Interaktion wählen, die visuelle Gewichtung bestimmen, sie ohne Maus durchspielen und erklären, was nach Schliessen oder einer Zustandsänderung erhalten bleibt? Ist deutlich, was eine Quellregel, eine lokale Entscheidung oder ein noch ungeprüfter Vorschlag ist? Nur tatsächlich durchgeführte Prüfungen berichten.

Nachbarkapitel führen ihre Details: Komponenten Varianten und konkrete Bedienverträge, UX-Patterns vollständige Abläufe, Farbe Fokus-/Zustandsrollen, Abstände aktive Flächen, Animation zeitliche Gestaltung, Content Design Benennung. Hier die nötigen Beziehungen erklären und für Details verweisen. Der Skill setzt kein Framework, CMS oder MCP voraus und autorisiert keine zusätzlichen App-, Contract- oder Veröffentlichungsänderungen.
