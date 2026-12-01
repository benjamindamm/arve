# Leserfragen und Darstellungen

Diese Hilfe dient der Ausarbeitung und internen Prüfung. Wähle relevante Fragen; nicht jede Zeile muss ein eigener sichtbarer Abschnitt werden. Ein System mit mehreren Zielplattformen benennt gemeinsame Absicht und plattformspezifische Umsetzung getrennt.

## Ein möglicher Seitenaufbau

Für eine visuelle Grundlagenseite zuerst: **Bedienbarkeit erkennen → Zustände vergleichen → Fokus sehen und verfolgen**. Link-/Button-Wahl und Schliessfolgen können danach vertiefen. Eine Seite, die nur Semantik erklärt und auf gelegentliches Tabben verweist, ist kein ausreichendes Gestaltungshandbuch.

**Kompakter Vergleich:** Dasselbe Element in Ruhe, Hover, Tastaturfokus und während der Betätigung nebeneinander; auf schmalen Ansichten paarweise. Vergleichsart oder Komponente auswählbar machen, statt viele fast gleiche Tabellen zu stapeln. An jeder Probe das veränderte Signal und seine Bedeutung benennen. Simulierte Zustände als Gestaltungsmuster kennzeichnen, echte Tastaturbedienung separat anbieten.

**Fokusprobe:** Ring mit Abstand zur Kontur auf heller und dunkler Fläche zeigen. Beim Bedienen beobachten, ob Fokus auch bei gleichzeitigem Hover/ausgewähltem Zustand erhalten bleibt, an Kanten abgeschnitten wird oder mit einer Fehlerkontur verwechselt werden kann. Flying Focus nur bei relevantem Bedarf zeigen; der Endpunkt ist sofort markiert und ohne Animation genauso auffindbar.

1. **Passende Interaktion wählen:** Ziel aufrufen, Aktion ausführen, auswählen, ein-/ausblenden. Ein kurzer Vergleich führt zu einer Entscheidung.
2. **Orientiert bedienen:** Hover, Fokus und Auswahl am gleichen Zusammenhang sichtbar unterscheiden; Tastaturbewegung und Aktivierung erklären.
3. **Eingeben, schliessen und weiterarbeiten:** Einfügemarke, Texteingabe, Escape und Fokus-/Werterhalt in einem kleinen Ablauf zeigen.
4. **Vertiefung:** Relevante Grenzfälle, führende Quellen und offene Systementscheidungen. Spezifische Komponenten verlinken.

Zusammenlegen, umordnen oder auf Unterseiten verteilen, wenn es den Auftrag besser erfüllt. Eine eigene Seite „Links“ oder „Buttons“ bleibt eine konzeptionelle Hilfe und keine Kopie der gleichnamigen Komponentendokumentation.

## Aktionen, Ziele und Gewichtung

- Welche Aufgabe verfolgt die Person? Ist das Ergebnis ein erreichbares Ziel, eine Wirkung, eine Auswahl oder eine temporäre Ansicht?
- Welche Erwartungen sollen gelten: direkt aufrufen, Adresse teilen, neuer Tab, Browser-Zurück oder Wiederaufnahme? Im Web ein echtes Ziel mit passendem Linkverhalten verbinden; Zustandswechsel allein belegt keine vollständige Navigation.
- Welche Handlung verändert oder übermittelt etwas? Was geschieht bei wiederholter Eingabe, ausstehendem Ergebnis oder Abbruch? Nur die im System benötigten Folgen erklären.
- Welche Bedeutung hat die visuelle Priorität? Primär/sekundär beschreibt Gewichtung, nicht automatisch Link/Button. Benennung soll Ziel beziehungsweise Wirkung erklären.

**Vergleich:** „Zum Depot“ als Textlink und als gefüllte Schaltfläche mit identischem Ziel. Daneben „Filter zurücksetzen“ als Aktion. Markiere je Probe Bedeutung und Erscheinung. Eine ästhetische Präferenz entscheidet nicht allein über das Verhalten.

**Grenzfälle bei Bedarf:** „Zur Übersicht“ als benanntes Ziel gegenüber einer kontextabhängigen Rückwärtsaktion; Dokument abrufen gegenüber Exportauftrag starten; Dialog öffnen; Formular abschicken und danach weitergeleitet werden. Auswahl von Zeitraum oder Kategorie braucht ein passendes Auswahlmuster, keine erzwungene Link-/Button-Zuordnung.

Bei einer Linkseite zusätzlich: Ziel/Bezeichnung, Erkennbarkeit im Text und als Call-to-Action, aktuelles Ziel versus bereits besucht, Direktaufruf/Rückkehr. Bei einer Buttonseite zusätzlich: Aktion und Ergebnis, visuelle Gewichtung, Bestätigen/Abbrechen, verfügbare/ausstehende Aktion. Nicht vorkommende Zustände nicht zur Vollständigkeit erfinden.

## Fokus und Tastatur

- Wo befindet sich der Tastaturfokus und woran erkennt man ihn? Wie unterscheidet er sich von Auswahl, Hover oder einem gedrückten Zustand?
- Welche Reihenfolge folgt der Aufgabe? Welche Elemente sind erreichbar, wie überspringt man bei Bedarf wiederkehrende Bereiche?
- Welche Tasten bewegen Fokus zwischen Komponenten, welche innerhalb einer zusammengesetzten Komponente? Wann aktiviert Enter, wann Leertaste? Die gewählte Komponente und Plattform führen diese Regeln.
- Was geschieht bei Öffnen, Schliessen, Fehler, Löschen oder Entfernen des aktuell fokussierten Elements? Wo kann die Person sinnvoll weiterarbeiten? Kein automatisches Autofokus auf jede Meldung voraussetzen.
- Falls etwas nicht verfügbar ist: bleibt es auffindbar, weshalb ist es gesperrt, welche Alternative gibt es? Semantische Kennzeichnung, Fokusfähigkeit und tatsächliches Unterbinden der Aktion getrennt betrachten.

**Vergleich:** Derselbe ausgewählte Eintrag einmal mit und einmal ohne Tastaturfokus; Auswahl bleibt erhalten. Eine kurze markierte Fokusfolge mit sichtbarem Ziel erklärt mehr als eine vollständige Tastenkürzelliste. Ein statisches Bild belegt keine tatsächliche Reihenfolge.

## Escape, Bestätigung und Rückkehr

- Was ist gerade aktiv: Texteingabe, Auswahlfenster, Menü, Dialog oder Seitenprozess? Welche Ebene erhält Escape?
- Was schliesst sich, was wird bestätigt oder verworfen, welche Werte bleiben erhalten? Schliessen und fachliches Rückgängigmachen sind getrennte Entscheidungen.
- Wohin kehrt der Fokus zurück? Was passiert, wenn der Auslöser entfernt wurde? Bei Modalität auch Begrenzung des Fokus und eine erreichbare Schliessmöglichkeit klären.
- Bestehen Konflikte mit nativer Bedienung, Texteingabeverfahren oder Browser-/Hilfstechniktasten? Keine globale Taste zur Bequemlichkeit überschreiben.

**Ablaufprobe:** Auslöser → Overlay → lokale Änderung → Escape → sichtbarer Folgezustand und Fokusziel. Wenn im Auftrag relevant, zuerst ein inneres Auswahlfenster schliessen und danach den Dialog. Die konkreten Regeln aus der verwendeten Komponente übernehmen; kein selbst erfundenes Universalverhalten als Standard ausgeben.

## Zeiger, Einfügemarke und Bearbeitung

- Was zeigt der Mauszeiger über Text oder interaktiven Flächen? Ist Bedeutung auch ohne Hover sichtbar? Ein Handzeiger definiert keine Linksemantik.
- Wo wird Text eingefügt? Sind Tastaturfokus, Einfügemarke und Textmarkierung unterscheidbar, etwa bei aktivem Feld mit ausgewähltem Text?
- Welche nativen Verhaltensweisen bleiben erhalten? Braucht das System überhaupt eigene Cursorformen oder Blinkvorgaben? Unnötige eigene Gestaltung vermeiden.
- Wenn eigenes Blinken vorgesehen ist: Welche Bedeutung trägt es, was bleibt ohne Bewegung erkennbar und welche tatsächlichen Nutzer-/Systemeinstellungen werden berücksichtigt? Eine lokale Vorschaueinstellung belegt keine Betriebssystemanbindung.

**Probe:** Ein echtes editierbares Feld mit Label, sichtbarem Fokus und Einfügemarke. Kennzeichne eine schematische Zeichnung als solche. Ein blinkender Strich als Dekoration ersetzt keine Textbearbeitung; die native Einfügemarke ist auch kein automatisch zu standardisierendes Animationsrezept.

## Verständlichkeit und Umfang

Die Seite soll eine konkrete Entscheidung ermöglichen. Die Autorenprüfung kann pro Thema **beantwortet / offen / nicht relevant** mit Quelle festhalten. Auf der Leseseite nur die benötigte Regel, das erklärende Beispiel und konkrete offene Punkte zeigen. Dieselbe Erklärung nicht unter Auswahlhilfe, Prinzipien, Do/Don't und Fazit mehrfach wiederholen.
