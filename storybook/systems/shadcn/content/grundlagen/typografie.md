---
id: shadcn-typografie
title: Typografie
type: foundation
role: page
parent: shadcn-grundlagen
order: 30
pathMode: ancestry
summary: Die passende Schrift für Titel, Lesetext, Zahlen und Kennungen wählen. Prüfe den Umbruch bei wenig Platz.
authoringSkillMode: override
authoringSkill: arve-typography-handbook
skill: arve-typography-handbook
skillSource: override
path: /systems/shadcn/grundlagen/typografie
---

<!-- section: purpose -->

## Zweck und Geltungsbereich

Wähle Schrift, Grösse und Gewicht für Überschriften, Lesetext, kurze Beschriftungen, Code und Zahlen.

<!-- section: roles -->

## Rollen und Verwendung

Beginne bei der Aufgabe des Texts. Die Referenz verbindet belegte Werte des lokalen Exports mit einer ergänzenden Skala für die Hierarchie im Arve-Handbuch.

<!-- text: schriftfamilien -->

### Schriftfamilien und Schnitte

Inter ist die Grundschrift dieser Referenz. Verwende 400 für laufenden Text und normale Werte, 500 für kompakte Beschriftungen und 600 für Titel. Inter 700 steht im Handbuch zur gezielten Hervorhebung bereit.

Geist Mono 500 eignet sich für Code und technische Kennungen, bei denen einzelne Zeichen wichtig sind.

<!-- block: schriftprobe-schriften -->

<!-- text: groessenskala -->

### Grössenskala und Textrollen

12 px mit 16 px Zeilenhöhe kommen für kurze Zusatzangaben vor. Der Export verwendet lokal auch 0,8 rem, etwa 12,8 px, für sehr kompakte Beschriftungen. Eine Beschriftung, die zum Verstehen eines Werts nötig ist, hat Vorrang vor ergänzenden Angaben.

Inter 400 bei 14 px mit 20 px Zeilenhöhe eignet sich für normalen Oberflächentext. 16 px sind im Export auch für Texteingaben auf schmalen Ansichten belegt. Für längere Absätze im Handbuch verwende 16 px mit 26 px Zeilenhöhe. Eine Einleitung erklärt den Zweck der ganzen Seite, ein Absatz führt ein einzelnes Thema aus.

Ein kompakter Titel einer Oberfläche kann bei 18 px stehen. Im Handbuch gliedern 32/40 px den Haupttitel, 24/32 px einen Abschnitt und 20/28 px einen Unterabschnitt, jeweils bei Gewicht 600. Die Überschriftenebene folgt der Dokumentstruktur.

Code und Kennungen stehen im lokalen Export in Geist Mono 500 bei 14 px mit 20 px Zeilenhöhe.

<!-- block: schriftprobe-skala -->

<!-- text: schriftbild -->

## Überschriften und Lesetext

Gib dem Haupttitel Vorrang und halte Abschnittstitel untereinander gleichrangig. Setze eine kurze Hervorhebung mit Gewicht. Unterstreiche einen Link im Absatz, damit er auch ohne Farbe erkennbar bleibt.

<!-- block: schriftprobe-hierarchie -->

<!-- text: decision-context -->

## Umbrechen oder kleiner setzen?

Lass den Titel zuerst bei 32 px mit 40 px Zeilenhöhe umbrechen. Beansprucht er zu viele Zeilen, prüfe die nächste Stufe mit 24 und 32 px. Die beiden engeren Proben nutzen dieselbe Breite bis maximal 280 px bei 16 px Grundschrift. Diese Breite ist kein allgemeiner Umschaltpunkt.

Der Haupttitel bleibt dabei die Überschrift der ersten Ebene. Der Abschnitt bleibt auf der zweiten Ebene. In der engeren Alternative steht er bei 20/28 px unter dem Haupttitel mit 24/32 px.

<!-- block: sample-foundations-titles -->

<!-- text: line-width -->

## Wie lang darf eine Zeile werden?

Beginne bei längeren Absätzen mit einer Breite um 60 ch. In einem schmalen Abschnitt können 34 ch genügen. Häufen sich Umbrüche mitten in Wortgruppen, gib dem Absatz mehr Platz. Verlierst du den Anfang der nächsten Zeile, begrenze die Spalte.

1 ch entspricht der Breite der Ziffer Null in der verwendeten Schrift. Wie viele Buchstaben in eine Zeile passen, hängt vom Text ab. Die Probe begrenzt beide Breiten zusätzlich auf den verfügbaren Platz.

<!-- block: sample-foundations-measure -->

<!-- text: zahlensatz -->

## Zahlen und Beträge

Im Satz übernimmt die Zahl den Textstil. Eine hervorgehobene Kennzahl darf Vorrang erhalten, wenn sie zuerst gelesen werden soll. Setze gleichrangige Werte in derselben Rolle.

Richte vergleichbare Beträge gleicher Einheit und Genauigkeit am Ende aus und halte Vorzeichen und Einheit beim Wert. Der Inter-Schnitt 400 aus dem lokalen Export stellt die Vergleichswerte mit tabular-nums gleich breit dar. Das ist im Handbuch eine Empfehlung für Zahlenspalten.

<!-- block: schriftprobe-zahlen -->

<!-- section: source -->

## Quelle und technische Referenz

Lokaler shadcn-Export 30c4964806cd, package/library/fonts.css und tokens.css, sowie die Arve-Handbuchskala. Die Proben verwenden die eingebundenen Originaldateien. Pixelwerte für rem beziehen sich auf 16 px Root-Grösse. 34 und 60 ch sind lokale Vergleichswerte.

<!-- section: accessibility -->

## Barrierefreiheit und Prüfkriterien

Vergrössere die Schrift und ändere den Zeilenabstand. Bleiben Titel, Text und Zahlen vollständig? Wiederhole die Prüfung mit der Ersatzschrift. Die Überschriftenfolge muss auch dann stimmen, wenn sich die Grössen ändern.

<!-- block: study-typography -->
