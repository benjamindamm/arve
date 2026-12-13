---
name: arve-shape-layers-handbook
description: Erarbeite oder prüfe das Kapitel Form und Ebenen eines Design-System-Handbuchs aus Quellen, Rückfragen und delegierten Gestaltungsentscheidungen. Erklärt Formenwahl, Konturen, Flächen, Schatten und Überlagerung; nicht die Implementierung von Overlays oder eine allgemeine Markenentwicklung.
---

# Form und Ebenen erarbeiten

Das Kapitel hilft Designern zu entscheiden, wie Inhalte gefasst, Flächen voneinander unterschieden und Überlagerungen verständlich gestaltet werden. Ein Radiusinventar und einige Schattenproben allein beantworten diese Entscheidungen nicht. Fachliche Fragen sind wiederverwendbar; Werte, Gestaltung und Seitenaufbau folgen dem jeweiligen System.

## Seitenaufbau in Arve

Lege die Seite zu Form und Ebenen als `foundation` direkt unter dem Kapitel „Grundlagen“ an. Verwende die Standarddarstellung mit den Abschnitten Zweck, Rollen, Quelle und Barrierefreiheit. Soll das Kapitel ein Kartenraster zeigen, wähle an der Kapitelübersicht (`overview`) die Darstellung „Grundlagenübersicht“ und ergänze eine Darstellungskarte mit der URL-Kennung der Themenseite. Die Karte wird öffentlich sichtbar, sobald Übersicht und Zielseite veröffentlicht sind. [Felder und Darstellungsversion](../../../docs/contracts/canonical-page-structure.md#grundlagenübersicht-und-themenseiten)

## Auftrag und Quellen

Kläre aus dem Auftrag, welches System, welche Plattformen und Aufgaben gelten. Im **Bestandsmodus** erfasse vorhandene Definitionen und tatsächliche Anwendungen. Fehlende Auswahlregeln bleiben offen; historische Absichten nicht erfinden. Im **delegierten Entwurf** entwickle begründete Vorschläge aus Aufgaben und gewünschter Gestaltungswirkung. Neue Rollen, Werte und Regeln als lokale Entwurfsentscheidungen kennzeichnen. Bereits delegierte Entscheidungen nicht erneut zur Erlaubnis vorlegen.

Lies gezielt Designvariablen, Komponentenrezepte, bestehende Flächen-/Overlayregeln und gegebenenfalls Plattformvorgaben. Trenne Quelle, beobachtete Umsetzung, angenommene Regel und Vorschlag. Einzelne Komponentenradien ergeben noch keine globale Skala; ein vorhandener Fokus-Schatten ist keine Höhenstufe. Bei widersprüchlichen Quellen die Entscheidung klären, keine automatische Vorrangfolge Design/Code erfinden.

Nutze die [Fachfragen FLE-01–15](references/shape-layers-questions.md) zur Zuordnung. Bei Quellenauswertung, Ebenenkonflikten und Nachweisen lies gezielt die [Quellen- und Prüfhilfe](references/evidence-and-checks.md).

## Gestalterische Entscheidungen

Beginne bei dem, was die Fläche leisten soll: Informationen zusammenhalten, einen eigenständigen Bereich abgrenzen, eine Aktion anbieten oder zeitweise über anderem Inhalt liegen. Welche Aufgabe löst bereits Abstand? Wann hilft eine Kontur, eine andere Füllung oder eine Überlagerung? Im Entwurf auch begründen, wann eine zusätzliche Card oder ein Schatten unnötig ist. Form muss keine Interaktivität bedeuten; gleiche Rundung kann an mehreren unterschiedlichen Komponenten auftreten.

Nutze den [Themenkatalog für den Seitenaufbau](references/content-structure.md). Für die Leseseite stehen drei Einstiege zur Wahl: **Aktionen und Ecken**, **Inhalte abgrenzen**, **Überlagerungen wählen und verlassen**. Beginne mit der wichtigsten Leserfrage. Wähle aus dem Katalog die Themen, die aktuelle oder geplante Aufgaben des Systems betreffen. Die kanonischen Arve-Felder bleiben der gemeinsame Rahmen.

Erkläre die Kombination an einem relevanten Zusammenhang. Etwa eine Gruppe in einer Fläche, verbundene Felder oder eine überlagerte Auswahlliste. Wähle, was der Umfang tatsächlich benötigt. Für einen Entwurf Auswahlkriterien und sinnvolle Alternativen zeigen; bei einem Bestand fehlende Regeln nicht mit unverbindlichem „je nach Kontext“ verdecken. Es gibt keine vorgeschriebene Anzahl Rollen, Radien, Ebenen oder Beispiele.

Nenne für jede behandelte Rolle die belegte oder als Entwurf gekennzeichnete Standardwahl und ihre Einsatzgrenze. Kläre bei gemeinsam genutzten Formen, woran Aktionen, Auswahl und Status erkennbar bleiben. Erkläre bei verschachtelten Flächen, wann Gruppierung innerhalb der vorhandenen Fläche genügt und welche Aufgabe eine weitere Grenze erfüllt.

Halte bei relevanten Überlagerungen die Folge vom Auslöser bis zur Rückkehr fest. Benenne bei konkurrierenden Ebenen, welche Eingabe welche Ebene schliesst, welche Aufgabe offen bleibt und welches Element den Fokus übernimmt. Wenn der ursprüngliche Auslöser verschwindet, nenne das passende verbleibende Ziel. Prüfe bei verankerten Flächen mit wenig Platz, ob die Fläche ihre Lage ändern kann oder die Aufgabe eine andere Darstellung braucht. Verweise für die vollständige Bedienung auf den zuständigen Baustein oder das Pattern.

## Anschaulich darstellen

Baue für jede Leserfrage einen kompakten Abschnitt: kurze Auswahlregel, direkt sichtbare Probe und bei Bedarf die konkrete Einsatzgrenze. Stelle sie unmittelbar zusammen. Gemeinsame Quellen und Referenzwerte dürfen am Ende zum Nachschlagen stehen, wenn man sie von der Regel aus findet.

Halte beim Radiusvergleich Inhalt, Grösse und übrige Gestaltung gleich. Vergleiche Kontur und Schatten einzeln am selben Untergrund. Zeige die Abdunklung am modalen Fall und benenne dort die Folge für den Hintergrund. Eine gemeinsame Anwendung kann anschliessend das Zusammenspiel zeigen.

Schreibe Auswahlregeln, Werte, Ausnahmen und Prüfpunkte als Handbuchtext direkt neben die Probe. Das Beispiel zeigt die zugehörige Oberfläche mit den für die Darstellung nötigen Beschriftungen und Bedienelementen. Die Aussagen bleiben auch bei ausgeblendeter Probe verständlich.

Zeige alle für die Entscheidung nötigen Zustände im Lesefluss ohne Klick, Theme-Wechsel oder Umschalter. Nutze flache Ausschnitte nebeneinander oder eine kurze Bildfolge. Staple die Ausschnitte bei wenig Platz in ihrer Lesereihenfolge. Eine interaktive Probe kommt ergänzend hinzu, wenn die Bedienung selbst erklärt werden soll.

Kennzeichne statische Überlagerungen erkennbar als Illustration. Ein gezeichneter Menüeintrag ist kein funktionierendes Menü und kein Nachweis für Fokus, Schliessen oder Hintergrundsperre. Wenn eine reale Interaktion beauftragt ist, deren Verhalten aus der führenden Komponente oder dem Pattern übernehmen und tatsächlich prüfen.

## Dialog und fachliche Grenzen

Quellen vor Rückfragen lesen. Frage in kleinen zusammenhängenden Bündeln nach Entscheidungen, die weitere Antworten ermöglichen: gewünschte Wirkung, reale Flächenaufgaben, bekannte Formenfamilie und konkurrierende Überlagerungen. Bei unklarer Wirkung können begrenzte visuelle Alternativen die Rücksprache erleichtern. Kein willkürliches „rund oder eckig?“ ohne Anwendungskontext. Nutzerantworten, Zuständigkeiten und Freigaben nicht simulieren; offene Entscheidungen bleiben gültige Ergebnisse.

Grundfragen sichern die Orientierung; bedingte Themen nur bei tatsächlichem oder geplantem Bedarf vertiefen. Unbekannte Nutzung ist weder bestätigt noch ausgeschlossen. Ein einfaches System ohne Überlagerungen benötigt keinen erfundenen Dialogstapel. Ausführlichkeit richtet sich nach Entscheidungen und Zielkonflikten, nicht nach einer festen Seitenlänge.

Benachbarte Kapitel führen ihre jeweiligen Regeln: Farbe die Farbrollen und zulässigen Paarungen, Abstände räumliche Gruppierung, Komponenten lokale Geometrie und Verhalten, Patterns den Arbeitsablauf, Layouts Regionen und feste Bereiche, Bewegung Übergänge, Plattformen native Konventionen. Die zur Formen-/Ebenenwahl nötigen Beziehungen trotzdem hier erklären. Keine Konturfarbe losgelöst vom Untergrund, keine Fokusreihenfolge aus einem Schatten und keine native Umsetzung aus CSS-Zahlen ableiten.

## Ergebnis und Gegencheck

Auffindbar sind Umfang/Quellen, vorhandene Formen und Flächen, Auswahl- und Kombinationsregeln sowie relevante Grenzen und offene Entscheidungen. Für Überlagerungen müssen Reihenfolge oder verbleibende Konfliktfragen nachvollziehbar sein. Die Autorenprüfung ordnet FLE-IDs zu Anwendbarkeit, Antwort/Fundstelle, Herkunft, fachlichem Stand und tatsächlichen Nachweisen. Diese Matrix darf ausserhalb der Leseseite liegen; sie ist kein obligatorischer sichtbarer Abschnitt je Frage.

Vollziehe mit der fertigen Anleitung eine Gestaltungsentscheidung aus dem Auftragsumfang nach: Welche Fläche oder Form wählst du, wie kombinierst du sie mit dem Umfeld, und was passiert bei einer relevanten Änderung? Bei vorhandenen Überlagerungen eine konkrete Konkurrenz durchgehen. Bei fehlender Regel die Lücke benennen; nicht allein für den Gegencheck einen kompletten Screen erfinden. Eine redaktionelle Anwendung ist kein Nutzertest.

Berichte Prüfobjekt, Methode, Umgebung und tatsächliches Ergebnis. Tokenwerte, Screenshot, echte Bedienung und Nutzung sind unterschiedliche Nachweise. Aussagen zu Barrierefreiheit benötigen die passende Anforderungsquelle und ihren Geltungsbereich; dekorative Konturen oder Schatten nicht pauschal nach denselben Kriterien wie notwendige Bedienelementgrenzen behandeln.

Der Skill setzt kein Framework, CMS oder MCP voraus. Eine neue Inhaltsstruktur autorisiert keine Änderung an Contracts, technischer Bibliothek oder Veröffentlichung. Eine ausdrücklich beauftragte Übernahme folgt dem Zielsystem und der bestehenden Autorisierung.
