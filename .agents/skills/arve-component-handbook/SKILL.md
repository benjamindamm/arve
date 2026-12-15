---
name: arve-component-handbook
description: Erarbeite oder prüfe eine Komponentenseite im UX-Handbuch mit Einsatz, anschaulichen Varianten und Zuständen, Beschriftung und Bedienung. Für beliebige Zielsysteme, auch ohne UI-Contracts; nicht zur Implementierung einer Komponentenbibliothek.
---

# Komponenten im Handbuch erklären

Kläre Zielsystem, Komponente und Quellen. Lies die vorhandene Seite und gezielt ihre Grundlagen. Unterscheide belegte Regeln, delegierte Entwurfsentscheidungen und offene Fragen. Keine Inhalte aus dem Referenzsystem kopieren. Eine einzelne bekannte Variante reicht; keine zusätzlichen Grössen oder Zustände erfinden.

## Inhalt erarbeiten

Beantworte am konkreten Element:

- **Einsatz:** Welche Aufgabe erfüllt es? Wann passt eine andere Komponente besser?
- **Beispiel:** Wie sieht ein realistischer, beschrifteter Anwendungsfall aus?
- **Aufbau:** Welche Teile sind erforderlich, welche ergänzend?
- **Varianten:** Was ändert sich bewusst, und wann wird welche Variante verwendet?
- **Zustände:** Was zeigt Verfügbarkeit, Fokus, Fehler und gegebenenfalls Auswahl oder Verarbeitung?
- **Beschriftung:** Was steht in Label, Hilfe und Rückmeldung?
- **Bedienung:** Welche Eingaben, Tastaturhandlungen und Fokuswechsel sind vorgesehen?
- **Touch-Bedienung** – Wie erledigt die Person dieselbe Aufgabe mit dem Finger? Welche Entscheidung muss der Entwurf dafür treffen?
- **Semantik:** Welche Rolle und welcher zugängliche Name sind erforderlich?
- **Quellen:** Worauf beruhen die Aussagen, was ist noch nicht nachgewiesen?

In Arve diese Fragen mit den bestehenden Abschnittsschlüsseln `usage`, `example`, `anatomy`, `variants`, `states`, `labels`, `keyboard`, `semantics`, `sources` verbinden. Die Schlüssel strukturieren die Seite; nicht zu jeder Frage lange Texte schreiben. Unbekanntes offen lassen.

Schreibe die konkrete Gestaltungsregel zuerst: Was soll die Person einsetzen, sehen oder tun? Erkläre danach nur die nötige Begründung. Ein Abschnitt ohne eigene Aussage darf leer bleiben; die Vorlage ist kein Auftrag, denselben Hinweis neunmal umzuformulieren. Herkunft und Prüfgrenzen einmal passend einordnen, statt jeden Absatz mit „die Referenz“, „belegt“ oder „keine allgemeine Freigabe“ zu beginnen.

## Touch-Bedienung der Komponente

Berücksichtige Touch bei jeder Komponentenseite, auch ohne eingebettetes Beispiel. Beschreibe den konkreten Weg durch die Aufgabe im Handbuchtext. Ein Bildschirm kann gleichzeitig Touch, Maus und Tastatur unterstützen. Eine schmale Ansicht allein sagt nichts über die Eingabemethode aus.

- Was lässt sich antippen, wie weit reicht das Ziel und welche Nachbaraktion könnte versehentlich ausgelöst werden? Unterscheide sichtbares Zeichen, aktive Fläche und Zwischenraum.
- Welche Rückmeldung folgt auf Berührung, wann gilt die Auswahl und wie kann man abbrechen oder korrigieren? Bei einem Auswahlfeld etwa klären, ob das Öffnen, das Scrollen der Optionen oder erst das Antippen eines Eintrags den Wert ändert.
- Wie erreicht man Informationen und Aktionen ohne Hover? Bei einem Diagramm etwa erklären, wie man einen Wert liest und den Hinweis wieder schliesst.
- Wenn Wischen, Ziehen oder langes Drücken vorkommt, kläre den Konflikt mit Scrollen und einen alternativen Weg. Bei Eingabefeldern berücksichtige, was die Bildschirmtastatur verdeckt.

Wähle nur die relevanten Punkte aus. Ordne Trefferflächen dem Aufbau, Rückmeldungen und Gesten den Zuständen und Entscheidungsgrenzen dem Einsatz zu. Benenne Touch bei Bedarf direkt im passenden Abschnitt. Bei rein statischen Inhalten keine Bedienung erfinden. Belege das Verhalten am Zielsystem und trenne es von Gestaltungsempfehlungen. Übernimm keine pauschalen Mindestmasse aus anderen Systemen.

## Zeigen statt wiederholen

Für Arve die [Komponentenproben im CMS](references/cms-component-specimens.md) nutzen. Werte und Inhalte gehören dem Zielsystem. Varianten bei gleichem Zustand, Zustände derselben Variante vergleichen. Relevante Kombinationen wie Fehler mit Fokus sichtbar machen. Aussagen neben der Probe auf die Entscheidung begrenzen; dargestellte Werte nicht nochmals als Fliesstext wiederholen.

Bei anderen Komponenten ein geeignetes vorhandenes Darstellungsformat wählen oder die Lücke benennen. Keine Eingabefeldprobe als Ersatz für beliebige komplexe Widgets verwenden. UI-Contracts sind optional: Nur ausdrücklich gewählte, vorhandene Bindungen lesen und Implementierungsnachweise von Gestaltungsvorgaben trennen.

## Prüfen

Gleiche konkrete Zusagen einzeln mit Bibliotheksversion und Beispiel ab: Öffnen/Schliessen, Escape, Fokuswechsel, Deaktivierung und automatische Abläufe. Trenne eingebautes Verhalten, Konfigurationsoption und zusätzliche Anwendungslogik. Eine erwartbare UX-Regel ist noch keine vorhandene Bibliotheksfunktion. Native `disabled`-Elemente und bloss mit `aria-disabled` gekennzeichnete Elemente nicht gleich behandeln. Reduzierte Übergänge belegen weder gestoppte Automatik noch einen ruhigen Spinner.

Zeige alle zu vergleichenden Ansichten direkt nebeneinander oder bei wenig Platz untereinander. Verwende in eingebetteten Beispielen keine Tabs, Schalter, Auswahlmenüs oder ähnliche Bedienelemente zum Wechseln der Ansicht. Bedienelemente gehören nur dann in die Probe, wenn ihre Bedienung selbst Gegenstand des Beispiels ist.

Eine Variante wird am gleichen Zustand verglichen; eine Zustandsprobe behält die Variante bei. Die Textalternative beschreibt die tatsächlich gezeigte Entscheidung und deren Ergebnis, statt nur „Beispiel für …“ anzukündigen. Bedienelemente der Probe reagieren nachvollziehbar; ein lokaler Erfolg darf keine echte Speicherung behaupten. Fehlende Funktion oder Prüfung konkret benennen, keine redaktionelle Arbeitsnotiz als veröffentlichten Fachinhalt ausgeben.

Bei einer Einbettung den geöffneten Zustand im Portal prüfen, nicht nur die eigenständige Demo: Menüenden, schwebende Hinweise und Fokusmarkierungen müssen erreichbar bleiben. Ein korrekter geschlossener Zustand belegt keine vollständige Überlagerung.

Ist eine Komponentenübersicht Teil des Auftrags, Katalogzuordnung, Suchbegriffe und Kurzbeschreibung mitpflegen. An einer konkreten Aufgabe prüfen, ob man ohne bekannten Komponentennamen zum passenden Eintrag gelangt. Kategorien aus dem Systembestand verwenden oder begründet klären; keine universelle Gruppierung vorgeben.

Desktop und schmale Ansicht prüfen: Beschriftungen, lange Inhalte, Rückmeldungen und Fokusdarstellung bleiben lesbar, ohne dass die Seite seitlich scrollt. Statische Proben sind keine interaktiven Tests. Keine Bibliothekskonformität aus nativen HTML-Proben ableiten. Portabler Export und MCP müssen die Werte und Zustände einschliesslich eingeklappter Proben vollständig liefern.
