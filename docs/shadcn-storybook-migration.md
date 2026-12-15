# shadcn in Storybook · Migrationsanalyse

Stand 15. Dezember 2026. Diese Analyse dokumentiert die Planung vor der Migration der veröffentlichten shadcn-Referenz. Der [Prüfbericht zur Umsetzung](../openspec/changes/migrate-shadcn-to-storybook/verification.md) beschreibt die 116 übernommenen Seiten und 144 Stories. Für den heutigen Einstieg siehe [Storybook](../storybook/README.md) und [Arve Studio](../storybook/studio/README.md).

## Entscheidungsvorschlag

**Die Handbuchseite ist das Ziel der Navigation. Die Story ist das ausführbare Beispiel innerhalb der Seite.** Texte und Regeln bleiben als Markdown im Git-Repository. Storybook Docs zeigt sie mit Arves Seitentemplates. Die vorhandenen ausführbaren Beispiele sichern zunächst den visuellen Vergleich. Neue native Stories ersetzen sie schrittweise und nur nach Prüfung.

Die fertige Ausgabe soll aus einem frischen Checkout ohne Payload, PostgreSQL, Next-Server, MCP und laufende Beispielcontainer funktionieren. Ein statischer Webserver genügt. Im ersten Schritt ist ein separates React/Vite-Storybook im Repository sinnvoll. Es lässt sich später als eigener Ordner ins Kunden-Monorepo übernehmen. Keine kundenspezifischen Abzweigungen in Arves Laufzeitcode.

## 1. Ausgangslage

Die laufende Datenbank wurde nur lesend ausgewertet. Alle 119 shadcn-Datensätze sind veröffentlicht. Der [eingecheckte Snapshot](../scripts/content/handbook-snapshot.json) enthält für shadcn dieselben Slugs, Titel, Seitentypen, Kurzbeschreibungen, Elternbeziehungen, geordneten Lexical-Textkörper und Paketverweise mit Versionen, Einträgen und Parametern. Fehlende Parameter und null wurden gleich behandelt. Das ist kein vollständiger Vergleich aller Felder. Vor der Übernahme erneut gegen den dann veröffentlichten Stand abgleichen.

| Seitentyp | Datensätze | Docs-Seiten | Paketbeispiele | Ziel |
|---|---:|---:|---:|---|
| Übersicht | 4 | 4 | 2 | Start, Kartenraster und Kataloge aus Seitenbeziehungen |
| Grundlagen | 9 | 9 | 26 | Regeln, echte Proben und visuelle Vergleiche |
| Layout | 26 | 23 | 19 | Inhaltslayouts, Seitenrahmen und Seitentypen mit interaktiven Ansichten |
| UX-Pattern | 5 | 5 | 8 | Aufgaben, Abläufe, Zustände und Entscheidungen |
| Komponente | 69 | 69 | 144 | Je eine Referenz mit ihren Szenarien und Nachweisen |
| Leitfaden | 6 | 6 | 9 | Fachliche Dokumentation mit Beispielen |
| **Gesamt** | **119** | **116** | **208** | **Zusätzlich drei Weiterleitungen und drei HTML-Einbettungen** |

Die drei Weiterleitungen betreffen Kartenraster, Erstellen und Bearbeiten sowie den einzelnen Inhaltsbereich. Die bisherigen Pfade und Abschnittsanker in einer Zuordnungstabelle erfassen, zusätzlich die Aliase aus [layout-legacy.json](../src/docs/layout-legacy.json). Unter alten öffentlichen Pfaden Weiterleitungsdateien ausliefern oder Regeln im Hosting einrichten. Storybook allein stellt bisherige Arve-Adressen nicht bereit.

**Weitere Inhalte** Die Datenbank enthält 958 Textblöcke, 41 Workflow-Studien, 14 Darstellungskarten, acht Studien, sechs Farbpaletten, fünf Kontrastvergleiche, sechs Layoutproben sowie Abstands- und Bewegungsproben. Sieben Datensätze haben eine explizite Seitendarstellung. Weitere Sonderdarstellungen werden im [Seitenrenderer](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/src/docs/section-page-view.tsx) anhand von Blocknamen wie `layout-guide`, `pilot-scope` und `data-viz-guide` ausgewählt. Diese Zuordnungen beim Import ausdrücklich festhalten.

## 2. Von den Quelldaten zur Seite

1. **Quelle einfrieren.** Nur das System mit Kennung `shadcn` und veröffentlichte Seiten auswählen. Für einen neuen Abzug [Systemexport mit Stand published](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/deployment/system-export.md) nutzen. Bei fehlenden Uploads oder Referenzen anhalten und Abhängigkeiten separat erfassen. Den Rohabzug ausschliesslich für die Übernahme nutzen.
2. **Öffentliche Felder auswählen.** Nur freigegebene Inhaltsfelder, Quellen, Module, Versionen, Kataloginformationen und Beziehungen übernehmen. Der [Exporter](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/scripts/lib/export-system.ts) kann auch interne Redaktionsfelder liefern. Fünf shadcn-Datensätze haben ein gesetztes Notizfeld. Rohdaten, Notizen und Kontoinformationen gehören weder in den Browser noch in den Suchindex.
3. **Sichtbaren Inhalt rekonstruieren.** Pro Seitentyp die heutige Auswahl und Reihenfolge nachvollziehen. Sichtbare Texte, zusätzlich benötigte Metadaten und nicht angezeigte Altinhalte getrennt protokollieren. Jede Quelle erhält einen Verwendungsnachweis oder eine begründete Ausnahme.
4. **Markdown schreiben.** Eine Datei je Inhaltsseite. Stabile Kennung, Kapitel, Elternseite, Reihenfolge, Darstellung mit Version, Skill-Verweis, Kategorie, Suchbegriffe und Quellen als kompakte Metadaten. Text als lesbares Markdown. Für Proben und Karten kurze Referenzen auf strukturierte Daten. Keine serialisierten Payload-Objekte, keine ausführbaren redaktionellen Inhalte.
5. **Docs erzeugen.** Beim Build Markdown in strukturierte Abschnitte einlesen. Je Seite eine dünne MDX-Datei mit statischem Navigationstitel und expliziten Imports für Template und Beispiele generieren. Nur Markdown und gepflegte Quelldaten bearbeiten. Generierte Dateien sind reproduzierbar und dürfen keine zweite Textfassung bilden.
6. **Navigation und Suche aufbauen.** Seitenbaum aus Rollen, Eltern und Reihenfolge generieren. Querverweise über stabile Kennungen auf die tatsächlichen Storybook-Ziele abbilden. Im Build alle Links einschliesslich Ankern prüfen. Globale Arve-Verweise gesondert als externe Ziele markieren und auf Erreichbarkeit prüfen.

### Besonders wichtig für die Textübernahme

Alle 69 Komponenten besitzen sowohl Template-Inhalte als auch ältere Textblöcke für die Verwendung. Der [Komponentenrenderer](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/src/docs/component-page-view.tsx) nutzt bei gefülltem Template die kanonischen Abschnitte und ordnet ihnen ausgewählte Zusatzblöcke zu. Das gilt auch für ergänzende Beispieltexte. Bei abweichenden älteren Texten einen Differenzbericht erstellen, bevor sie aus der Ausgabe entfallen.

Bei 848 der 958 Textblöcke und 39 der 208 Paketbeispiele fehlt ein Abschnittsschlüssel. Das ist kein Beleg für fehlende Zuordnung im sichtbaren Handbuch. Blockname, Reihenfolge und bisherige Darstellungslogik berücksichtigen. Unerklärte Fälle zur Einzelprüfung ausgeben. Beim Umwandeln von Lexical Listen, Überschriften, Hervorhebungen und verlinkte Textstellen erhalten.

### Beispiel für Button

| Quelle im Handbuch | Ziel in Storybook |
|---|---|
| Template-Felder | Verwendung, Beispiel, Aufbau, Varianten, Zustände, Beschriftung, Tastatur, Semantik und Quellen in der bisherigen Reihenfolge |
| Eintrag button mit part=task | Story „Aufgabe“ im Abschnitt Beispiel |
| Zusatztext decision-context | Erläuterung im Abschnitt Beispiel |
| Eintrag button mit part=states | Story „Zustände“ im Abschnitt Aufbau |
| Eintrag button mit part=compare | Story „Vergleich“ im Abschnitt Varianten |
| Komponentenrevision und Nachweise | Quellenbereich mit Links und Stand |

Die Einbettung folgt der bisherigen fachlichen Zuordnung. Der Name „Zustände“ allein entscheidet nicht über den Abschnitt. Ein zusätzlicher Playground kann später die tatsächliche Komponente mit veränderbaren Eigenschaften zeigen. Die drei dokumentierten Aufgaben behalten ihren eigenen Inhalt.

## 3. Beispiele und Templates

104 Seiten verwenden 208 Paketbeispiele. Für alle zehn referenzierten Paketversionen existiert lokal eine statische index.html. Im laufenden Container konnten alle shadcn-Referenzen einem Manifest-Eintrag mit passender Schema-Version zugeordnet werden. Ein Eintrag belegt noch keine funktionierende Interaktion.

| Paketgruppe | Versionen | Einbindungen |
|---|---|---:|
| shadcn-examples | 3.0.11, 3.0.12, 3.0.13, 3.0.14 | 191 |
| shadcn-icons | 1.0.2 | 5 |
| shadcn-interaction | 1.1.4 | 5 |
| shadcn-typography | 1.0.4 | 4 |
| shadcn-targets | 1.0.0, 1.1.0 | 2 |
| shadcn-review | 1.0.0 | 1 |

**Erste Stufe** Alle verwendeten Artefakte mit Schriften, Styles, Lizenzdateien und relativen Asset-Pfaden versioniert über Storybooks statische Verzeichnisse bereitstellen. Den [Beispielhost](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/src/docs/extension-example-host.tsx) von der Arve-Umgebung lösen. Parameterübertragung, Höhenanpassung, Fokus, Fehlerzustand und beschriftete Alternative beibehalten. Keine laufenden lokalen Dienste voraussetzen. Verschachtelte Frames insbesondere bei Overlays, Tastatur und schmalen Ansichten prüfen.

**Sonderfall Form und Ebenen** Die drei derzeit über einen lokalen Dienst geladenen HTML-Dateien für Formen, Flächen und Grenzen sind im [lokalen Beispielordner](../examples/shadcn-shape-layers/site) bytegleich vorhanden. Mit ihren Abhängigkeiten in die statische Ausgabe aufnehmen und die lokalen URLs ersetzen. Abhängige Assets sind noch nicht vollständig geprüft.

**Zweite Stufe** Die [Beispielanwendung](../examples/shadcn-examples/handbook/main.jsx) wählt bereits über Eintrag und Parameter ein React-Szenario aus. Diese Funktionen aus den Gruppen für Eingaben, Navigation, Tabellen, Diagramme, Ebenen und weitere Themen als CSF-Stories zugänglich machen. Den umgebenden Rahmen mit Schriften, Theme, Abständen und erforderlichen Providern als Decorator erhalten. URL-Auswertung, eigener React-Start und Frame-Protokoll verbleiben beim alten Host.

Der [Vorbereitungsschritt](../examples/shadcn-examples/registry/prepare.mjs) erzeugt gebundene Quellen aus einer versionierten Bibliothek. Für eine unabhängige Ausgabe die tatsächlich benötigten Quellen mit Revision und Lizenznachweisen paketieren. Alle 69 Komponentenseiten haben einen Contract-Verweis. Den Nachweisbereich aus portablen Daten erzeugen. Keine lokale Nachbarinstallation voraussetzen. Die aktuelle React-Quelle ist kein Nachweis für identisches Verhalten aller vier ausgelieferten Versionen.

**Templates** Die Inhalte von Startseite, Grundlagenübersicht, Farbdarstellung, Komponenten- und Pattern-Katalog, Layoutbeispielen und Datenvisualisierung als eigenständige React-Ansichten übernehmen. Navigation, Datenbankaufrufe, redaktionelle Aktionen und Next-spezifische Links aus diesen Ansichten heraushalten. CSS auf den Handbuchbereich begrenzen. Karten und Verzeichnisse aus dem gemeinsamen Seitenindex erzeugen.

## 4. Bedienung und Suche

Die erste Ebene enthält die Systemübersicht und die vorhandenen Kapitel. In der Sidebar sollen fachliche Seiten leicht erreichbar bleiben. Technische Szenarien nicht als zusätzliche Liste von 208 gleichrangigen Handbuchseiten zeigen. Varianten, die zum Vergleich dienen, direkt nebeneinander oder auf schmalen Geräten untereinander darstellen.

Die [bestehende Suchlogik](../src/docs/documentation-search.ts) unterstützt Synonyme, Fundstellen und Fachbegriffe. Den Index aus den sichtbaren Abschnitten, Katalogbegriffen, Beziehungen und Suchmetadaten generieren. Zunächst eine eigene Suchseite in Storybook Docs vorsehen. Die eingebaute Story-Suche bleibt zusätzlich verfügbar. Ein globales Suchfeld in der Storybook-Oberfläche wäre ein eigener Integrationsschritt. Testfragen sollen ohne Kenntnis technischer Komponentennamen zum passenden Abschnitt führen.

## 5. Reihenfolge und Abnahme

| Schritt | Umfang | Entscheidungskriterium |
|---|---|---|
| 1. Referenz festhalten | Veröffentlichte Seiten, Assets, Routen, Beispiele, Kategorien und Querverweise | Alle Datensätze klassifiziert. Abweichungen zwischen Export und Snapshot erklärt. |
| 2. Kleiner Durchstich | Grundlagenübersicht, Farben, Form und Ebenen, Button, Dialog, ein Formularlayout, ein UX-Pattern und ein Diagrammleitfaden | Direktvergleich mit Arve. Eine native Button-Story und ein isoliertes Beispiel funktionieren. Fokus, Popover, Touch, schmale Geräte und Suche geprüft. |
| 3. Gesamte Referenz | Alle Kapitel aus Markdown erzeugen, zunächst mit vorhandenen Beispielen | 116 Inhaltsseiten, drei Weiterleitungen, 208 Paketverwendungen und drei HTML-Einbettungen nachgewiesen. Keine doppelten Texte oder ungeklärten Verluste. |
| 4. Eigenständiger Build | Frischer Checkout, statische Auslieferung unter einem Unterpfad | Ohne lokale Serverabhängigkeiten. Keine internen Felder oder toten Links. Assets und Schriften laden. Direkteinstiege und Abschnittslinks funktionieren. |
| 5. Native Stories | Szenarien gruppenweise aus den React-Quellen übernehmen | Interaktionen, Zustände, Tastatur, Touch und Darstellung mit dem Referenzstand verglichen. Alte Artefakte erst nach gleichwertigem Ersatz entfernen. |

**Entscheidung nach Schritt 2** Storybook als alleiniges Portal weiterverfolgen, wenn Seitengestaltung, Auffindbarkeit und Interaktion überzeugen. Andernfalls können dieselben Markdown-Dateien und React-Templates ein separates Leseportal speisen. Dafür ist keine zweite Inhaltsmigration nötig.

## Prüfumfang und Quellen

Geprüft wurden der publizierte Datenbestand per schreibgeschützter Abfrage, ausgewählte Felder des Snapshots, Beispielmanifeste, statische Einstiegspunkte, die drei HTML-Dateien sowie die relevanten Quellpfade. Keine Konvertierung, kein Storybook-Build, keine Interaktions- oder Sichtprüfung. Die vorgeschlagenen Zielzahlen sind Abnahmekriterien.

Storybook dokumentiert [MDX-Seiten](https://storybook.js.org/docs/writing-docs/mdx), [eingebettete Stories](https://storybook.js.org/docs/api/doc-blocks/doc-block-story), [Navigationshierarchie](https://storybook.js.org/docs/writing-stories/naming-components-and-hierarchy) und [statische Assets](https://storybook.js.org/docs/configure/integration/images-and-assets). Diese Bausteine bilden die Grundlage für den vorgeschlagenen Durchstich.
