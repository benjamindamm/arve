---
id: shadcn-icons
title: Icons
type: foundation
role: page
parent: shadcn-grundlagen
order: 60
pathMode: ancestry
summary: Ein Zeichen nach Bedeutung, Strich und Grösse wählen. Die Kante und die aktive Fläche lassen sich
  getrennt prüfen.
authoringSkillMode: override
authoringSkill: arve-icons-handbook
skill: arve-icons-handbook
skillSource: override
path: /systems/shadcn/grundlagen/icons
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Ein Icon hilft, eine Handlung, ein Ziel oder einen Zustand schnell zu erkennen. Entscheide zuerst, was jemand tun oder erfahren soll.

<!-- section: roles -->

## Rollen und Verwendung

Diese shadcn-Referenz verwendet Lucide. Wähle die Grösse nach der Aufgabe des Zeichens und die Trefferfläche nach der Art der Bedienung.

<!-- text: icon-start -->

### Iconbibliothek

Suche im [Lucide-Katalog](https://lucide.dev/icons/) nach der Aufgabe. Für eine Suche passt «search», für das Speichern einer Datei auf dem Gerät «download». In Figma findest du die Zeichen unter «lucide/» und dem jeweiligen Namen.

<!-- text: icon-style -->

### Formensprache

Verwende die Linienzeichen mit runden Enden und Ecken. Die Vorlage hat eine quadratische Zeichenfläche von 24 × 24 Einheiten. Ein Kreis und ein Pfeil füllen das Quadrat unterschiedlich aus. Vergleiche die sichtbaren Konturen nebeneinander in der Zielgrösse und behalte die Proportionen bei.

<!-- text: icon-sizes -->

## Grössen

Beginne bei 16 px, wenn das Zeichen eine Handlung bezeichnet. Bei knappen Zusatzangaben reichen oft 12 oder 14 px. Ein Zeichen, das einen ganzen Listeneintrag kennzeichnet, darf mit 20 px stärker hervortreten.

Die Lupe zeigt die vier Grössen der shadcn-Referenz. Die rechte Spalte gibt die rechnerische Strichbreite mit der Originalkontur an.

<!-- block: icons-groessen -->

<!-- text: icon-strokes -->

### Strichstärke

Verwende den mittleren Wert 2 im 24er-Raster. Skaliere beim Verkleinern in Figma die Kontur mit. Bei 16 px wird der Strich dadurch rund 1,33 px breit. Ein fester Strich von 2 px würde die Lupe deutlich schwerer wirken lassen.

Alle drei Lupen sind 24 px gross. Die Werte 1 und 3 zeigen zum Vergleich, wie sich das Gewicht verändert. Für die Referenz gilt die Originalkontur.

<!-- block: icons-strich -->

<!-- text: icon-alignment -->

### Ausrichtung und Abstände

Zentriere das Zeichen an der ersten Textzeile. Miss den Abstand vom Rand der Zeichenfläche bis zum Text. Bei einem Umbruch beginnt die Folgezeile direkt unter der ersten Textzeile.

<!-- block: icons-ausrichtung -->

<!-- text: icons-trefferflaeche -->

## Wie gross soll die Trefferfläche sein?

Lass das Zeichen bei 16 px und vergrössere die Taste darum. Beginne mit 32 × 32 px. Die kleinste Variante mit 24 × 24 px eignet sich für dichte Werkzeugleisten mit präziser Zeigerbedienung.

Für Touch empfehlen wir hier 44 × 44 px. Ein Tipp in den 8 px breiten Zwischenraum kann eine der beiden Tasten auslösen. Lass mehr Platz zwischen Aktionen, wenn eine Verwechslung schwer zu korrigieren wäre.

<!-- block: icons-bedienprobe -->

<!-- text: icon-status -->

### Farben und Zustände

Übernimm die Textfarbe der Aktion. Nutze die sekundäre Textfarbe für ergänzende Informationen. Eine zurückhaltende Aktion bleibt bedienbar. Bei «Deaktiviert» zeigt die Probe die Lupe mit 50 % Deckkraft. Die Beschriftung benennt den Zustand und bleibt gut lesbar. Erkläre ebenso deutlich, weshalb eine Aktion gesperrt ist.

Zeige den Tastaturfokus um die ganze Aktion. Benenne Erfolg und Warnung im Text, damit die Aussage auch ohne Farbe verständlich bleibt.

<!-- block: icons-farben -->

<!-- text: icon-meaning -->

## Das passende Zeichen finden

Wähle nach dem Ergebnis. Ein Pfeil führt zum nächsten Schritt. Der Pfeil über der Ablage kündigt einen Download an. Beim Status bestätigt der Haken ein Ergebnis. Das Warndreieck macht auf einen nötigen Prüfschritt aufmerksam.

<!-- block: icons-auswahl -->

<!-- text: icon-labels -->

### Mit oder ohne Beschriftung?

Eine Lupe kann an einem vertrauten Platz allein die Suche öffnen. Bei mehreren möglichen Zielen benenne die Handlung sichtbar, etwa «Rechnung herunterladen». Ein Tooltip hilft beim Nachschlagen, wenn das Zeichen schon verständlich ist.

<!-- text: icon-adaptation -->

### Bei wenig Platz

Lass längere Beschriftungen umbrechen. Entferne zuerst rein dekorative Zeichen. Bleibt die Bedeutung eines Symbols unklar oder fehlt das Motiv, verwende den Text allein.

<!-- text: icon-platforms -->

## Neue Zeichen ergänzen

Prüfe, wie dieselbe Handlung bisher heisst und welches Zeichen sie trägt. Dokumentiere für ein neues Motiv die Bedeutung, den Figma-Namen, die SVG-Datei und eine Probe in Zielgrösse. Prüfe vor einem Austausch alle bisherigen Verwendungen.

Unterstützt das Produkt eine zweite Leserichtung, folge ihr bei «Weiter» und «Zurück». Behalte bei einer festen Sachrichtung wie Norden die tatsächliche Richtung. Kläre mehrdeutige Pfeile mit der Beschriftung.

<!-- text: icon-links -->

### Weiter gestalten

[Abstände](abstaende.md), [Typografie](typografie.md), [Farbe](farben.md), [Interaktion](interaktion.md)

<!-- section: source -->

## Quelle und technische Referenz

Die sieben Zeichen der SVG-Studien stammen aus Lucide, Stand c26ce5515667. Plus und Minus verwenden lucide-react. Die Tasten mit 24 und 32 px entsprechen icon-xs und icon im shadcn-Export 30c4964806cd. Die Touch-Empfehlung und der Zwischenraum stammen aus der lokalen Abstandsprobe. Bewahre die Lizenzhinweise auf. Für Lucide gilt ISC, für die aufgeführten Feather-Ableitungen MIT.

<!-- text: icon-sources -->

### SVGs und Figma-Namen

Das Warndreieck heisst in Figma «lucide/triangle-alert» und im SVG-Bestand «triangle-exclamation-point». Die Namen sind zugeordnet. Die Geometrie beider Quellen wurde nicht miteinander verglichen.

[Suche](/handbook/icons/lucide/search.svg), [Download](/handbook/icons/lucide/download.svg), [Weiter](/handbook/icons/lucide/arrow-right.svg), [Hinweis](/handbook/icons/lucide/info.svg), [Erfolg](/handbook/icons/lucide/circle-check.svg), [Warnung](/handbook/icons/lucide/triangle-exclamation-point.svg), [Dekoration](/handbook/icons/lucide/sparkles.svg)

[Lizenztext](/handbook/icons/lucide/LICENSE.txt), [Herkunft und Prüfsummen](/handbook/icons/lucide/provenance.json), [Figma-Kennungen](/handbook/icons/lucide/figma-references.json)

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Benenne eine Aktion am Bedienelement, etwa «Suche öffnen». Blende Dekoration und Zeichen neben gleichbedeutendem Text für Screenreader aus. Beschreibt das Zeichen allein einen Zustand, ergänze eine Textalternative wie «Gespeichert».

<!-- text: icon-checks -->

### Ansage und Fokus prüfen

Tabbe von Minus zu Plus. Der Fokusrahmen soll die ganze Taste umfassen. Prüfe, ob der Screenreader «Anzahl verringern» und «Anzahl erhöhen» jeweils einmal ansagt. Teste auf dem Touchgerät, ob du beide Tasten sicher triffst.

Tippe auch gezielt zwischen die Tasten. Wenn du leicht die falsche Aktion triffst, vergrössere die Lücke oder trenne schwer umkehrbare Aktionen räumlich.

<!-- block: study-icons -->

<!-- text: filter-context -->

## Wie bleibt ein aktiver Filter erkennbar?

[Icons, Bewegung und Ebenen](icons-bewegung.md) zeigt, wie das Filterzeichen, die geöffnete Auswahl und die Trefferliste zusammenspielen.
