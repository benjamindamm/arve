---
name: arve-typography-handbook
description: Konzipiere, überarbeite oder prüfe die Typografieseite eines Design-System-Handbuchs. Erkläre die Wahl von Schrift, Textrolle und Grösse für konkrete Gestaltungsaufgaben und prüfe, welche Entscheidungen die Seite ermöglicht.
---

# Typografiekapitel erarbeiten

Das Kapitel soll Designer bei der Wahl und Anwendung von Textrollen unterstützen und Entwicklung die zugehörigen Definitionen auffindbar machen. Ein vollständiges Kapitel zeigt alle Schriften, Schnitte und Grössen der dokumentierten Systemvariante sowie ihre Verwendung. Bei einem begrenzten Auftrag benenne den geprüften Ausschnitt und die noch fehlenden Belege.

## Seitenaufbau in Arve

Lege die Typografieseite als `foundation` direkt unter dem Kapitel „Grundlagen“ an. Verwende die Standarddarstellung mit den Abschnitten Zweck, Rollen, Quelle und Barrierefreiheit. Soll das Kapitel ein Kartenraster zeigen, wähle an der Kapitelübersicht (`overview`) die Darstellung „Grundlagenübersicht“ und ergänze eine Darstellungskarte mit der URL-Kennung der Themenseite. Die Karte wird öffentlich sichtbar, sobald Übersicht und Zielseite veröffentlicht sind. [Felder und Darstellungsversion](../../../docs/contracts/canonical-page-structure.md#grundlagenübersicht-und-themenseiten)

## Auftrag und Quellen

Kläre System, Aufgabe und Umfang anhand der bereits vorhandenen Angaben. **Bestand dokumentieren/prüfen:** tatsächliche Definitionen erfassen, Widersprüche benennen und fehlende Festlegungen offen lassen. **Gestaltung delegiert:** ein zusammenhängendes Typografiekonzept für den beauftragten Kontext entwickeln, Entscheidungen begründen und als eigenen Entwurf kennzeichnen. Nachfragen sind für wirklich offene Entscheidungen nötig, nicht erneut für bereits delegierte Gestaltung.

Inventarisiere die relevanten Quellen: Designstile/-variablen, Token-Exports, Plattformdefinitionen, vorhandenes CSS, Schriftdateien/-pakete und dokumentierte Entscheidungen. Lies sie schrittweise, nicht pauschal das ganze Repository. Trenne geplante Gestaltung, tatsächlich beobachtete Umsetzung und fachliche Zustimmung. Bei Widersprüchen keine automatische Rangfolge Code/Design annehmen. Bibliothek, Quelle und Stand ausdrücklich wählen; shadcn oder ein Framework ist keine vorausgesetzte Grundlage.

Nutze den [Fragenkatalog TYP-01–15](references/typography-questions.md), um vorhandene Antworten zuzuordnen und nötige Klärungen abzuleiten. Lies die [Quellen- und Prüfhilfe](references/evidence-and-checks.md) gezielt, wenn Standards, Beispielwerte oder Prüfungen eingeordnet werden müssen.

## Inhalt vor der Ausarbeitung festlegen

Lies bei einer Überarbeitung die bestehende Seite und prüfe einige typische Anwendungen im Zielsystem. Skizziere je Abschnitt die Entscheidung des Lesers, die belegte Empfehlung und die Probe, die sie sichtbar macht. Bei einem Konzeptauftrag lege diese Gliederung mit offenen Punkten vor. Vergleiche bei beauftragter Recherche, wie andere Systeme ähnliche Entscheidungen erklären. Übernimm belegte Methoden für die Darstellung. Leite Werte und Regeln für das Zielsystem aus dessen eigenen Quellen und Entscheidungen ab. [Vergleichsquellen und Prüfhilfe](references/evidence-and-checks.md#vergleichsquellen-für-die-gliederung)

Bei einer gezielten Ergänzung einer abgestimmten Seite füge die Wahlregel direkt beim vorhandenen Rezept ein. Übernimm Gliederung, Werte und Proben der abgestimmten Fassung. Ein kurzer Satz mit einem unterscheidbaren Anwendungsfall genügt, wenn er die Wahl erklärt. Prüfe danach, ob jemand mit genau dieser Ergänzung zwischen den beiden Rollen entscheiden kann.

## Textrollen und Wahlregeln erklären

Gliedere eine allgemeine Typografie-Referenz nach Schriftfamilien und Schnitten, Grössenskala und Textrollen sowie den für das System relevanten Anwendungsregeln. Gib bei jeder wichtigen Rolle direkt an, **wann sie passt, wie sie gesetzt wird und wann eine benachbarte Rolle besser passt**. Halte Schriftfamilie, Gewicht, Grösse und Zeilenhöhe bei der Wahlregel auffindbar. Kennzeichne lokale Werte als beobachtete Beispiele und offene Standardisierungen als Designentscheidungen. Nutze Komponenten als interne Belege für die Rezepte. Halte die sichtbaren Proben einer allgemeinen Referenz auf die typografische Entscheidung begrenzt.

Wähle die für das Zielsystem relevanten Fragen. Die Beispiele geben Prüffälle für die Anleitung vor. Die konkreten Regeln ergeben sich aus den Entscheidungen und Quellen des Zielsystems.

| Aufgabe | Welche Wahl die Seite erklären soll |
| --- | --- |
| Überschriften und Einleitungen setzen | Wann braucht der ganze Inhalt eine Einleitung? Wann gehört die Erklärung zum Lesetext eines Abschnitts? Zeige den sichtbaren Rang im Zusammenhang und erkläre die Überschriftenebene aus der Dokumentstruktur. |
| Beschriftungen und Details gewichten | Benenne, welche Information einen Wert erklärt und welche ihn ergänzt. Zeige, wann ein Detail wie eine Zeitangabe für die Interpretation wichtig genug ist, um denselben sichtbaren Rang wie die Beschriftung zu erhalten. |
| Lesetext setzen | Erkläre Zeilenlänge, Zeilenhöhe und Absatzabstand anhand des Leseflusses. Zeige bei Bedarf denselben kurzen Absatz in zwei Breiten. |
| Zahlen im Satz, in einer Spalte und als Kennzahl setzen | Erkläre je nach Leseaufgabe Schriftwahl, Gewicht und Ausrichtung. Zeige bei vergleichbaren Beträgen, wie Vorzeichen, Einheit und Ziffernbreite wirken. Erläutere, welche Werte gleichrangig sind und wann ein Wert mehr Gewicht erhält. Prüfe gleich breite Ziffern am verwendeten Schriftschnitt. Halte fest, welche Wahl in der Anwendung gilt und welche technisch geprüfte Option offensteht. |
| Text bei wenig Platz anpassen | Erkläre die Reihenfolge bei einem echten Platzkonflikt und was erhalten bleiben soll. Prüfe zum Beispiel, welcher Titel umbricht, welche Textgrösse beibehalten wird und wohin Begleitangaben rücken, damit ein Betrag mit Vorzeichen und Einheit lesbar bleibt. |

Setze die Probe direkt nach die Empfehlung. Vergleiche denselben Inhalt bei geänderter Hierarchie, Breite oder Zustand, wenn die Entscheidung dadurch sichtbar wird. Beschrifte den sichtbaren Unterschied und halte den Ausschnitt auf die Textaufgabe begrenzt. Relevante Varianten sollen beim Lesen erkennbar sein. Nutze Interaktion dort, wo sie Verhalten wie Tastaturfokus zeigt. Bei einer einzelnen klaren Anwendung genügt eine annotierte Probe.

Nutze „Quelle und technische Referenz“ für Herkunft, Stand und technische Definitionen. Unter „Barrierefreiheit und Prüfkriterien“ stehen konkrete Fälle wie lange Texte, schmale Ansichten, Vergrösserung, Ersatzschrift und angepasste Textabstände. Benenne pro Fall das erwartete Verhalten und den Prüfstand.

## Gestaltung aus der Aufgabe herleiten

Beginne bei den tatsächlichen Textaufgaben: Was soll zuerst auffallen, was muss schnell erfassbar sein, was wird länger gelesen und was unterstützt eine Handlung? Leite daraus die relevanten Gestaltungsziele ab, etwa ruhige Lektüre, schnelles Scannen, Informationsdichte oder eine gewünschte Markenwirkung. Nicht jeder Auftrag braucht alle diese Ziele. Nutze bekannte Vorgaben; im delegierten Entwurf dürfen eigene, ausdrücklich benannte Entwurfsannahmen die Wahl begründen. Im Bestandsmodus unbekannte historische Absichten nicht nachträglich erfinden.

Erkläre die Auswahl und das Zusammenspiel der benötigten Rollen. Welche Texte sind gleichrangig, welche sollen Vorrang erhalten und welche unterstützen sie? Zeige, wie Schriftwahl, Grösse, Gewicht, Zeilenrhythmus, Breite und Abstände diesen Zusammenhang tragen. Nicht jeder Unterschied braucht eine neue Schriftgrösse oder eine neue Rolle. Erläutere die Wahl zwischen ähnlichen Rollen und den Anlass, bei anderem Inhalt oder Platz eine andere Kombination zu verwenden.

Im **Entwurfsmodus** führe von diesen Zielen zu zusammenhängenden Rezepten und Kombinationen. Berücksichtige vorhandene Schriften und ihre verfügbaren Schnitte. Vergleiche Alternativen oder benenne Zielkonflikte dort, wo sie die Entscheidung beeinflussen, etwa kompakte Übersicht gegenüber längerer Lektüre. Begründe die gewählte Lösung konkret; ein vollständiges Parameterset mit allgemeinen Aussagen wie „wirkt konsistent“ genügt nicht. Eine sachlich erklärte Entscheidung braucht aber keinen künstlichen Variantenvergleich.

Im **Bestandsmodus** dokumentiere vorhandene Kombinationen und ihre belegten Anwendungsregeln. Sind nur einzelne Stile bekannt, benenne genau die fehlende Anwendungsvorgabe. Unbekannte Beziehungen bleiben offen; einzelne Komponentenwerte werden dadurch nicht zu einer Systemskala.

## Schriften und Textrollen zum Nachschlagen dokumentieren

Nutze die [Inventar- und Probenanleitung](references/inventory-and-specimens.md). Zeige bei einer vollständigen Seite alle im Geltungsbereich verwendeten Familien, bereitgestellten Schnitte und belegten Grössen. Vergleiche Schnitte am gleichen Text bei gleicher Grösse. Zeige bei variablen Schriften den verfügbaren Bereich und die verwendeten Einstellungen, bei fluiden Grössen die Grenzen und die Anwendung. Verweise von den Rollen auf die passenden technischen Definitionen.

Gleiche die Referenz vor Abschluss mit dem Inventar ab. Vermerke fehlende Originalschriften, ungeklärte Rollenzuordnung und offene Nachweise an der betroffenen Stelle. Wenn Anwendung, Tokens und Beispielcontainer unterschiedliche Familien oder Schnitte setzen, prüfe die gerenderte Schrift an repräsentativen Textstellen der Zielanwendung. Kennzeichne Abweichungen im Beispiel und synthetische Schnitte in der Probe.

## Fachlich sauber ableiten

- Leite eine systemweite Skala nicht aus einer einzelnen Komponente, einer Portalüberschrift oder einem Prosa-Preset ab. Ein Input mit einer bestimmten Grösse definiert noch keinen Lesetext.
- Unterscheide **Textrolle**, **typografisches Rezept** und **semantischen Rang**. Ein Stilname wie „Title“ legt weder `h1` noch einen nativen Accessibility-Trait fest. Derselbe visuelle Stil kann nach Kontext unterschiedliche semantische Aufgaben haben.
- Halte zu einem Rezept Schriftfamilie, tatsächlich verfügbaren Schnitt/Gewicht, Grösse samt Einheit, Zeilenhöhe und relevante weitere Eigenschaften zusammen fest. Ein vorhandener Fontname oder numerischer Gewichtswert beweist weder geladene Schrift noch verfügbaren Schnitt. Unbekannte Werte sichtbar lassen; keine Vollständigkeit erfinden.
- Fallback ist eine mögliche tatsächliche Darstellung mit eigenen Metriken und Zeichen. Ein Beispielsatz in der Primärschrift belegt weder Ersatzschrift noch weitere Schriftsysteme. Eine geladene Datei allein belegt nicht die Schrift jedes Zeichens.
- Unterscheide Komponentenwerte, Lesetext und lokale Verdichtung. Übertrage `px`, `rem`, `pt` oder andere Plattformgrössen nicht stillschweigend ineinander. Eine Basisgrösse und nutzerseitige Skalierung sind verschiedene Angaben.
- Verwende normative Zahlen nur mit passender Quelle, Version, Geltung und Ausnahmen. Werte für nutzerseitig erhöhte Textabstände sind keine pauschale Vorgabe für das normale Design. Ein CSS-Schalter „200 %“ ersetzt keinen Nachweis für Browserzoom, Reflow oder native Skalierung.

## Dialog und Ausarbeitung

Beginne mit den Fragen, die andere Entscheidungen freischalten: Geltung, führende Quelle, Textaufgaben, relevante Gestaltungsziele und verfügbare Schrift. Frage in kleinen zusammenhängenden Bündeln; bereits bekannte Angaben nicht wiederholen. Erkläre Begriffe in der Frage, wenn der Nutzer ohne Fachvokabular entscheiden soll.

Biete bei Bedarf begründete Optionen, ohne eine davon als angenommen zu behandeln. „Noch nicht entschieden“ ist zulässig. Trenne Quellkonflikte, fehlende Designentscheidungen und fehlende Prüfungen. Eine spätere zusätzliche Sprache oder native App ist ein möglicher Reviewauslöser, kein automatisch aktueller Mangel. Fasse folgenreiche neue Entscheidungen kurz zur Korrektur zusammen; präzise Angaben dürfen unmittelbar dokumentiert werden. Keine Nutzerantworten, Verantwortlichen oder Freigaben simulieren.

Grundfragen geben dem beauftragten Thema Orientierung. Bedingte Fragen werden aus tatsächlichen oder geplanten Anwendungen aktiviert; unbekannter Bedarf bleibt unbekannt. Vertiefungen erklären Entscheidungen, Alternativen und Grenzfälle dort, wo sie gebraucht werden. Umfangreiche Systeme dürfen ausführlich dokumentiert sein. Es gibt weder eine feste Seitenlänge noch eine vorgeschriebene Anzahl von Rollen, Beispielen oder Unterseiten.

## Ergebnis für Leser und Autoren

Bei einer Ausarbeitung in Arve nutze die allgemeine [Typografieprobe im CMS](references/cms-typography.md) für die Werte des Zielsystems. Zeige Varianten, die eine geladene Schrift, echte Inline-Formatierung oder responsives Verhalten brauchen, in einem geeigneten Live-Beispiel oder einer entsprechend belegten Abbildung. Die Vorlagenfelder erklären die Auswahl, die Proben zeigen die Anwendung.

Die folgenden fachlichen Teile sollen auffindbar sein; sie sind keine Pflichtreihenfolge sichtbarer Abschnitte:

- Geltung, Quellen und Stand (TYP-01/02).
- Schriften, verfügbare Ressourcen und zugehörige Grenzen (TYP-03).
- Textrollen, konkrete Rezepte, ihre begründete Auswahl und Kombination nach Aufgabe (TYP-04/05).
- Visueller Vorrang, semantische Hierarchie, Rhythmus und Anpassung im Zusammenhang (TYP-06–08).
- Anforderungen, tatsächliche Prüfungen und offene Nachweise (TYP-09).
- Relevante lokale Kontexte: knapper Platz, Zahlen, Sprachen, Schriftladung und Plattform-/Markenvarianten (TYP-10–14).
- Offene Entscheidungen, Änderungsfolgen und bekannte Verantwortung (TYP-15).

Stelle die verwendbare Rolle und ihre Einsatzgrenze zuerst verständlich dar. Eine Rollenübersicht, ein annotierter Textzusammenhang, ein Vergleich oder eine ausführliche Herleitung sind mögliche Formen. Beispiele sollen eine Entscheidung erklären; keine dekorative Mustersammlung oder erfundene Produktgeschichte zur Längenfüllung. Screenshots brauchen eine gleichwertige Textaussage. HTML-Beispiele dürfen keine Schriftverfügbarkeit behaupten, die im Beispiel nicht besteht.

Benachbarte Themen besitzen die führenden Definitionen; das Typografiekapitel erklärt trotzdem ihre für Textwahl und Leseführung nötigen Beziehungen. Verknüpfe etwa Schrift, Textbreite und Abstand mit ihren gültigen Definitionen. Ein Verweis vermeidet doppelte Pflege, ersetzt aber nicht die Erklärung, wie diese Werte gemeinsam wirken. Fehlende Regeln bleiben im Bestand offen oder werden bei delegierter Gestaltung als Vorschlag ausgearbeitet.

Herkunft, Erklärungen und Nachweise dürfen ausführlich im Kapitel, in Vertiefungen oder als konkrete Verweise vorliegen. Vermeide gleiche Vorbehalte an jeder Tabellenzeile. Lokale Grenzen gehören direkt zum betroffenen Einsatz. Zeige, welche vorhandenen Anwendungen noch keine Gestaltungsvorgabe haben und was erst bei einer Erweiterung relevant wird.

Halte für die Autorenprüfung pro TYP-ID Antwort/Fundstelle oder explizite Lücke, Anwendbarkeit, Herkunft und fachlichen Stand fest. Benenne Prüfungen gesondert. Die Übersicht muss nicht vollständig im sichtbaren Kapitel stehen; vorhandene Antworten werden verlinkt statt erneut erzählt. Eine Zeile pro ID ist keine fachliche Abnahme.

## Fachlichen Nutzen und Darstellung prüfen

Beginne einen UX-Review mit einem konkreten Gestaltungsauftrag. Spiele ihn allein anhand der Seite durch. Setze zum Beispiel eine schmale Ansicht mit Haupttitel, zwei gleichrangigen Werten, ihrem Stichtag und einer kurzen Reihe vergleichbarer Beträge. Wähle einen anderen Fall, wenn er für das Zielsystem relevanter ist. Gehe die Entscheidungen für Rolle, Rezept, Zusammenspiel und Anpassung durch. Bei einem begrenzten Auftrag reicht die betroffene Aufgabe. Bei umfangreichen Systemen wähle Fälle mit unterschiedlichen Entscheidungsmustern.

Halte pro Aufgabe fest, welche konkrete Entscheidung die Seite trägt und wo der Designer raten müsste. Ist eine Regel im Zielsystem belegt, ergänze bei der Ausarbeitung die fehlende Wahlhilfe. Gibt es erst beobachtete Werte oder eine technisch mögliche Option, benenne die offene Designentscheidung. Priorisiere Reviewbefunde danach, welche Gestaltungsaufgabe sie erschweren und welche Entscheidung eine Ergänzung ermöglicht.

Prüfe anschliessend die Darstellung, wenn sie zum Auftrag gehört. Prüfe Auffindbarkeit, Originalschriften, konsistente Werte, Semantik und lesbare Proben. Halte Darstellungsbefunde und fehlende fachliche Regeln im Review auseinander.

Bei Grössenproben feste Endwerte und tatsächlich adaptive Anwendung unterscheiden. Wenn eine responsive Regel zum gewählten System gehört, ihren Effekt am selben Textaufbau sichtbar prüfen; ein Zahlenwert belegt sie nicht. Lange Wörter in der Zielsprache auf schmaler Fläche prüfen: Sinnvolle Trennung und erhaltene Hierarchie zählen, nicht bloss das Ausbleiben von Überlauf. Konkrete Grössen und Umbruchregeln stammen weiterhin aus dem Zielsystem.

Dieser redaktionelle Anwendungsgang prüft die Brauchbarkeit der Anleitung. Er muss nicht als eigener Abschnitt erscheinen und ersetzt keine Beobachtung echter Nutzung oder eine technische Prüfung. Ein begründet offener Punkt darf das Ergebnis sein; die TYP-Abdeckungsübersicht allein genügt nicht als Anwendungsgang.

Berichte nur ausgeführte Prüfungen mit Artefakt, Umgebung, Einstellungen und beobachtetem Ergebnis. Eine Stichprobe, ein vorhandenes Token oder ein lokal funktionierender Schalter ist keine allgemeine Lesbarkeits-, Plattform- oder Zugänglichkeitsfreigabe. Die gewählte externe Anforderung und eine lokale Designentscheidung bleiben unterscheidbar.

Der Skill funktioniert ohne bestimmtes CMS, Framework oder MCP. Erstelle keine neuen Contracts, ersetze keine Schriftdateien und veröffentliche keine Inhalte nebenbei. Für eine ausdrücklich beauftragte Übernahme gelten Zielsystem, Umfang und vorhandene Autorisierung.
