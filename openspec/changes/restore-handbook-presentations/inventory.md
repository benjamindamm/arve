# Historisches Inventar der Darstellungen

**Vergleichspunkt** ist der Git-Baum `0b5b6bb` unmittelbar vor `0ceeb2f`. Je Zeile ist die erste Spalte zugleich der Dateiname unter `src/docs/page-reworks/<Schlüssel>.tsx`. Nachvollziehbar mit `git show 0b5b6bb:src/docs/page-reworks/registry.ts` und dem jeweiligen Quelltext. Der alte Baum belegt eine Implementierung, keine flächendeckende Auslieferung. Alle 48 Schlüssel kommen genau einmal vor. Ergänzend wird der separat aufgerufene Layoutpilot untersucht.

**Lesart** – «Lücke» bezeichnet eine im heutigen Weg fehlende Funktion. «Teil» bedeutet, dass Teile anders abgedeckt sind. «Prüfen» verlangt einen Vergleich vor einer Entscheidung. «Erhalten» benennt einen vorhandenen Weg mit Regressionstest. Die Spalte Ziel nennt auch mögliche künftige Lösungen. Kein Schlüssel ist eine Vorgabe für die künftige Rendererwahl.

## Grundlagen, Kataloge, Patterns und Komponenten

| Alter Schlüssel | Was die alte Ansicht leistete | Heute und Entscheidung | Konkreter Nachweis für die Übernahme |
|---|---|---|---|
| interaktion | Zustandsvergleich, Fokusbewegung und Namensdialog | Lücke. Interaktive Übung | Hover und Tastaturfokus trennen, Name ändern, Escape und Fokus nach Rückkehr prüfen |
| abstaende | Skala, Dichte, lange Texte, Hilfslinien und verstellbares Padding | Lücke. Skala und bedienbare Probe | Bei gleicher Breite Innenabstand ändern und von Zwischenraum unterscheiden |
| bewegung | Phasen, Ablauf, Kurven und reduzierte Bewegung | Teil. Studie erhalten, Zeitvergleich ergänzen | Gleiche Aktion abspielen, anhalten und mit ruhiger Variante identifizieren |
| icons | Suchbare Motive, Strichvergleich, Beschriftung und Zielgrösse | Teil. Neue Proben im Entwurf sichern, Suche und aktive Fläche separat prüfen | Nach Aufgabe und Asset suchen, Original öffnen, Kontur, Box und Ziel trennen |
| icons-bewegung | Abschnittsanker und Verweise | Prüfen. Wegweiser genügt | Verweise auf getrennte Themen und bestehende Fragmente testen |
| themes-und-zustaende | Farbansicht im Modus `usage` | Lücke. Eigene Nutzungsperspektive mit Systemdaten | In Hell und Dunkel gleiche Rolle, Ebenen, Auswahl und Fokus vergleichen |
| form-und-ebenen | Flächen, Zustände und bedienbare Vergleiche | Teil. Neue Einbettungen mit Paketstand vergleichen | Gruppierung, Überlagerung und Schliessfolge gegen Original nachweisen |
| typografie | Schriftrollen, Text- und Eingabeproben | Teil. Neuere Proben bewahren | Rolle auswählen, reale Schrift und Umbruch prüfen, Verlust einer Eingabeprobe explizit bewerten |
| komponenten | Katalog und kuratierte Beispiele | Erhalten. Katalogbindung | Einträge suchen, Kategorie und Treffer über Tastatur wählen, Kuratierung separat prüfen |
| patterns | Filter, Ablaufvorschau und Detaildialog | Teil. Pattern-Katalog vorhanden | Aus gefilterter Trefferliste Ablauf öffnen und zum Suchstand zurückkehren |
| suchen-filtern | Suche, Statusfilter, Ergebnisse, Detail und Rückkehr | Lücke trotz Workflow- und Meldungsblöcken | Treffer eingrenzen, leere Menge, Detail, Rückkehr und Zurücksetzen |
| formulare-validierung | Prüfungen, Eingaben und unterschiedliche Antworten | Teil. Workflow ersetzt keine Ausführung | Eingaben bei Ablehnung erhalten, bestätigt und unbekannt unterscheiden |
| laden-leer-fehler | Gegenüberstellung von Lade-, Leer-, Null- und Fehlerzuständen | Lücke. Zustandsvergleich | Gleiche Aufgabe bei fehlenden Daten, Wert null und unbekanntem Ausgang unterscheiden |
| button | Aktionsgruppe, Gewichtung, Varianten, Zustände und Benennung | Teil. Früher explizite Ausnahme im Komponentenpfad | Live-Aktion und statischen Gewichtsvergleich getrennt nachweisen |
| input | Eigene Gliederung, Demo, Quellen | Prüfen. Standardroute hatte Vorrang | Eingabe, Hilfe und Fehlerrückmeldung gemeinsam zugänglich |
| checkbox | Auswahlbeispiel und Zusatzinformationen | Prüfen. Standardroute hatte Vorrang | Auswahl ändern, Fokus versetzen, Zustand weiter erkennen |
| switch | Umschalten und Erläuterung | Prüfen. Standardroute hatte Vorrang | Zustand, unmittelbare Wirkung und Name bleiben verständlich |

Bei den letzten drei Einträgen decken die neun historischen Blocknamen den gemeinsamen Komponentenstandard ab. Die alte Komponentenroute bevorzugte diesen Standard ausser bei Button. Eine vorhandene Datei allein begründet hier keinen Rückbau. Für alle vier gilt zusätzlich der Paketbefund im [Seitenbericht](pages.md).

## Layouts und Adresswechsel

Die Zuordnung folgt [layout-legacy.json](../../../src/docs/layout-legacy.json), dem Seitenbaum und den Blocknamen. Ein Alias oder ein vorgezogener Layoutleitfaden kann schon früher einen Registry-Aufruf verhindert haben. Ein vorhandenes Schema ist kein Beleg für die frühere Bedienfunktion.

| Alter Schlüssel | Frühere Fähigkeit | Heutiges Ziel und Entscheidung | Vergleich |
|---|---|---|---|
| seitenstruktur-und-navigation | Ansichtswechsel im Seitenrahmen | Teil → seitenrahmen | Orientierung bei wechselnder Navigation |
| content-layout-card-header | Kopf mit langen Titeln und Aktionen | Teil → section-header, gebunden | Aktion bleibt bei Umbruch auffindbar und Bedienumfang ist erklärt |
| content-layout-form-layout | Eingaben, Gruppen und Zustände | Teil → form-layout, gebunden | Fehlerkorrektur mit echter Eingabe gegenüber statischem Schema bewerten |
| content-layout-label-value | Zuordnung und Grenzfälle | Erhalten → label-value, gebunden | Fehlender und mehrzeiliger Wert bleiben eindeutig zugeordnet |
| content-layouts | Auswahl zwischen Inhaltsmustern | Prüfen → content-layouts | Muster aus Aufgabe wählen und passendes Beispiel erreichen |
| card-grid-3-columns | Breitenvergleich mit drei Spalten | Prüfen → card-grid, Altverweis | Bei enger Breite weniger Spalten ohne abgeschnittenen Inhalt |
| stacked-section-cards | Abschnitte und Vorschau | Teil → sections | Reihenfolge und Gruppierung bei langen Abschnitten |
| wide-single-card | Breite Einzelfläche | Prüfen → single-content, Altverweis | Breite Datenfläche und Lesespalte gezielt unterscheiden |
| narrow-single-card | Schmale, ausfüllbare Fläche | Teil → single-content | Lange Eingabe, Hilfetext und Aktionen in schmaler Spalte |
| card-grid-4x4 | Breiten und Rastergrenzen | Teil → card-grid | Verhalten bei vielen Elementen und unvollständiger letzter Reihe |
| main-sidebar | Breitenwechsel, lange Inhalte, ausblendbare und haftende Nebenfläche | Lücke → main-sidebar | Überlange Nebenfläche bis zum letzten Ziel bedienen, schmal umordnen |
| page-layouts | Auswahl eines Flächenrasters | Prüfen → page-layouts | Von Flächenbedarf zu den Alternativen gelangen |
| page-type-create | Erstellen mit Eingabebeispiel | Prüfen → create-edit, Altverweis | Beginn ohne Daten, Fehler und Abschluss |
| page-type-edit | Variantenwahl und Bearbeitung | Teil → create-edit | Eingabestand nach Abbruch und ungewissem Ausgang |
| detailseite | Detailaufbau, Regionen und Regeln | Teil → detail | Zusammenhang von Kopf, Hauptinhalt und Folgeschritt |
| page-type-overview | Variantenwahl und Tabelle | Teil → overview-search | Ergebnisliste und Arbeitsliste anhand derselben Aufgabe unterscheiden |
| page-types | Auswahlhilfe für Seitentypen | Prüfen → page-types | Ziel anhand der Aufgabe erreichen |
| layout | Einstieg und Entscheidungshilfe | Prüfen → layout | Seitentyp, Raster und Inhaltsmuster voneinander unterscheiden |

**Zusätzlicher Aufruf ausserhalb der 48 Schlüssel.** `src/docs/layout-pilot.tsx` verband Detail, Bearbeiten, Erstellen und Formular über eine Variantenwahl. Heute wird `pilot-scope` in der [Abschnittsansicht](../../../src/docs/section-page-view.tsx) erkannt, beeinflusst aber nur die Gliederung. Für «Projektpilot» fehlt der zusammenhängende Wechsel. Ein Test muss alle vier Varianten im selben fachlichen Kontext erreichen und ihre Unterschiede sichtbar machen.

## Ehemalige Systemseiten im globalen Handbuch

Die 13 folgenden Schlüssel gehören heute zu [globalen Leitfäden](../../../src/docs/global-guidance.json). Der [globale Ausgabepfad](../../../src/app/%28docs%29/handbuch/wissen/%5Bsection%5D/page.tsx) rendert Überschriften und Text. Die früheren Anschauungshilfen sind daher gesondert zu prüfen. Das Ziel bleibt jeweils `/handbuch/wissen/<Schlüssel>`. Keine Rückkopie in einen Systemseed.

| Alter Schlüssel | Früherer Nutzen | Wiederherstellung und Prüfung im globalen Kontext |
|---|---|---|
| frameworks | Strukturierte Framework-Referenzen | Kriterien und Verweise vergleichbar machen, keine Systemversion vorgeben |
| referenz-pflegen | Schritte, Ergebnisse und technische Details | An einer Änderung den nächsten Schritt und den Prüfnachweis finden |
| technische-anbindung | Drei Schritte, Dateien und Codebeispiel | Einstieg, technischen Ablauf und Vertiefung trennen |
| release-stand | Stände gegenüberstellen | Produkt-, Bibliotheks- und Dokumentationsstand auseinanderhalten |
| mitwirken | Nummerierter Prozess und Übergabe | Entscheidung und Übergabe je Schritt erkennen |
| barrierefreiheit | Vier konkrete Prüfaufgaben und Grenzen | Prüfung an einer Aufgabe durchführen und Prüfumfang erkennen |
| content-design | Vorher, nachher und Begründung | Wirkung einer geänderten Meldung vergleichen |
| komponenten-auswahl | Anschauliche Alternativen für Eingabe und Aktion | Handlung, Eingabe, Auswahl und Umschalten begründet wählen |
| tabellen-und-listen | Sortierung, Auswahl und Detailvorschau | Nach Umordnung bleibt der richtige Datensatz gewählt |
| systemzustaende | Aktuelle Regeln getrennt vom historischen Material | Historie nur bei Bedarf anzeigen |
| destruktive-aktionen | Sicherer Beispieldialog mit Abbruch und Bestätigung | Anfangsfokus auf Abbruch, Fokus zurück, nur lokale Simulation |
| auswahl-und-suche | Suche, Optionen und Übernahme | Filtern von Auswählen und Übernehmen unterscheiden |
| gestaltungs-pilot | Bebilderte Schrittfolge und Varianten | Von der Aufgabe zur Entscheidung und zurück gelangen |

**Vollständigkeit.** 17 + 18 + 13 = 48. Der vierzehnte global verschobene Eintrag `felder-und-fehlermeldungen` hatte keinen eigenen Registry-Schlüssel. Dort Text, frühere Beispiele und Verlinkung gesondert bewerten. Der separat aufgerufene Projektpilot erklärt keine rechnerische Identität mit der Zahl 49 im alten Migrationsbericht. Diese bezeichnete Seiten mit leeren Abschnitten. Gleichheit der Zahlen reicht als Zuordnung nicht aus.
