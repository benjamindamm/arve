# Befunde

Stand: 15. Dezember 2026. Grundlage sind gezielte Codestellen, nicht das gesamte Projekt. Beobachtungen sind belegt; Vorschläge und Annahmen sind als solche markiert.

## 1. Gelesene Quellen

| Datei | Was belegt wurde |
| --- | --- |
| `src/docs/documentation-search.ts` | Deterministische lexikalische Suche mit kuratiertem Aufgaben-Vokabular, Stoppwörtern, exakten Pattern-IDs und gewichteter Bewertung über Titel, Metadaten, Aliase und Abschnitte. |
| `src/docs/search-metadata.ts` | `searchScopes = ['task','example','rule']`; Guidance-Einträge mit `section`, `synonyms`, `why`, `scope`; Patterns mit `patternId`; Relationen mit `target`, `section`, `why`, `scope`; harte Grenzen (20/40/20, Begründung ≤ 500 Zeichen). |
| `docs/contracts/search-metadata.md` | Suchmetadaten sind veröffentlichter Inhalt, Teil des Freigabehashes und der Projektion; sie erzeugen keine fachliche Freigabe; „Ein umfangreicher Volltextindex oder eine neue Suchmaschine ist nicht Teil des Modells." |
| `src/collections/Pages.ts` | Block `guideline` („Do / Don't") mit `recommendation`, Pflichtfeld `explanation` und optionalem Bild; weitere Blöcke wie `text` und Meldungsvergleich; Felder `pageType`, `structureRole`, `chapterRole`, `searchMetadata`, `catalogue`. |
| `src/mcp/server.ts` | Lesende Werkzeuge (`list_design_systems`, `list_documentation_tree`, `search_documentation`, `get_documentation_page`, `get_component_page`, `get_component_domain`, `list_library_skills`, …), `view: compact|full`, Snapshot-Pins, `instructions` mit „compact responses are excerpts, not complete rules". |
| `src/agent-ui/register.ts`, `src/agent-ui/color-discussion.ts` | MCP-App-Werkzeug `compare_color_roles` mit strukturiertem Ergebnis, Snapshot-Hash, Text-Fallback, ausdrücklich ohne CMS-Schreibzugriff; `inkOn()` als deterministische Luminanzrechnung. |
| `packages/arve-mcp/src/static-provider.ts` | Statisches Manifest `arve-static-mcp/v1` mit SHA-256 pro Datei; statische Suche nutzt dieselbe Projektion wie live. |
| Suche nach `pgvector`, `tsvector`, `embedding` | Kein Treffer in `src`, `scripts`, `docker`. Es gibt heute keinen Vektor- oder Volltextindex. |

## 2. Ist-Zustand in fünf Punkten

1. **Die Suche ist Navigation, keine Prüfung.** Ein Treffer liefert Seite und Abschnitt plus einen Leseaufruf. Ob der Text eine Pflicht, eine Empfehlung oder ein Beispiel beschreibt, muss der Leser entscheiden.
2. **Klassifikation existiert, aber am falschen Objekt.** `scope: 'rule'` beschreibt, worauf ein Discovery-Hinweis zeigt — nicht, dass eine Aussage eine Regel ist. Zwei verschiedene Dinge teilen sich heute ein Wort.
3. **Do/Don't ist Prosa mit Typ.** Der `guideline`-Block kennt `do` und `dont` und verlangt eine Begründung. Das ist die halbe Regel: Modalität ja, Bedingungen, Ausnahmen, Alternative und Kennung nein.
4. **Kein Regelverzeichnis.** Regeln sind nicht einzeln adressierbar, nicht einzeln zitierbar und nicht gegen andere Regeln prüfbar. Ein „Regelstand" existiert nur als Seitenfreigabe.
5. **Ein Präzedenzfall für Ausführung existiert.** `compare_color_roles` zeigt das Muster: strukturiertes Ergebnis, Snapshot, Text-Fallback, keine Schreibzugriffe, eine deterministische Rechnung. Es beantwortet aber eine Auswahlfrage, keine Prüffrage.

## 3. Die Lücke in einer Tabelle

| Was ein Agent heute erhält | Was ein Review braucht |
| --- | --- |
| Seite oder Abschnitt mit Prosa | adressierbare Regel mit stabiler Kennung |
| `scope: rule` an einem Hinweis | Modalität: muss, sollte, darf, vermeiden |
| Seitenkontext als einzige Bedingung | Geltungsbedingungen über Anker (Komponente, Zustand, Kontext, Ort, Handlung) und Ausnahmen |
| mehrere ähnliche Textstellen | Vorrang und Konfliktauflösung |
| Teiltreffer mit Warnung | belastbares „dazu gibt es keine Regel" |
| keine Aussage über Prüfbarkeit | Prüfbarkeit pro Regel und Abdeckung pro Lauf |

## 4. Vorschlag: Regelobjekt (nicht entschieden)

Ein Regelobjekt als veröffentlichte Einheit mit: stabiler Kennung (`system:bereich-nn`), Modalität, einem prüfbaren Satz, Begründung, `appliesWhen` und `doesNotApplyWhen`, Alternative, Beleg (Contract-Referenz, Quelle, Revision), Status (aktiv, veraltet, ersetzt durch) und Suchhilfen. Klassifiziert wird beim Publizieren durch Redaktion, nicht zur Laufzeit durch ein Modell.

Offen ist die Trägerform: Blocktyp auf der Seite oder eigene Collection. Siehe [questions.md](questions.md), Q2.

## 5. Anker: wie eine Regel an die Anwendung gebunden wird

Kern der Formalisierung ist nicht die Regel allein, sondern ihre geschlossene Gültigkeitsbedingung: die Regel deklariert Anker, und das eingereichte Artefakt deklariert dieselben Anker. Ein Anker ist kein Freitext-Label, sondern ein Verweis auf etwas, das auf beiden Seiten existiert. Die Bedingung ist beidseitig oder sie ist nicht auswertbar.

Herkunft: Die Anforderung stammt aus der Nutzerklärung, dass Regeln an Anwendungsspekte gebunden werden müssen. Die Einteilung in fünf Ankerarten ist daraus abgeleitet und ein Vorschlag; die Angaben zu vorhandenen Vokabularen sind belegt.

| Ankerart | Beispiel | Im Artefakt erkennbar | Kann `fail` erzeugen? |
| --- | --- | --- | --- |
| Komponente | `button`, `input` | ja, aus DOM, Code oder Contract | ja, deterministisch |
| Zustand | Fehler angezeigt, Feld leer, Liste leer, Laden, deaktiviert | teilweise (`aria-invalid`, `disabled`, Skeleton) | ja, wenn deklariert |
| Kontext | Plattform touch, schmaler Viewport, Rolle, Datenlage | ja, wenn deklariert | ja |
| Ort | Seitentyp, Kapitel, Modul | ja, strukturell | ja, als Scope-Filter |
| Handlung | „Formular abschicken", „Fehler korrigieren", „Auswahl treffen" | nein, muss klassifiziert werden | **nein, nur assisted** |

Die letzte Zeile ist die Vertrauensgrenze: Komponente, Zustand, Kontext und Ort sind Zuordnung, Handlung ist Interpretation. Eine Handlungszuordnung darf Kandidaten auswählen, aber keinen Verstoss behaupten.

**Bereits vorhandene Vokabulare (belegt):**

- Ort: `pageType`, `structureRole`, `chapterRole`, `catalogue.category` und Modulkonfiguration sind publizierte Felder.
- Handlung: der Pattern-Katalog aus `workflowStudy`-Blöcken mit `UX-###`-Kennung, Titel, Aufgabe, Kategorie, Tags und Schritten (`src/docs/pattern-catalog.ts`). Die Projektion markiert sie als `candidate` mit „Observed UI pattern candidate; not an approved rule" (`src/docs/published-documentation.ts`). Die Form ist brauchbar; die Verdrahtung als Gültigkeitsanker fehlt.
- Komponente und Zustand: Komponentenkatalog und UI-Contract-Domänen, darunter `platform`, `contract` und Quell-Domänen wie das Zustandsmodell (`src/docs/mcp-model.ts`).
- Verdrahtungsvorbild: `searchMetadata.relations` verlangt beim Speichern, dass das Ziel im selben System veröffentlicht ist (`docs/contracts/search-metadata.md`). Dasselbe Prinzip lässt sich auf Anker übertragen.

**Drei Fallen:**

1. „Immer" ist nicht „leer". Eine globale Regel gilt überall; eine Regel ohne Anker gilt nirgends und wird nie ausgewertet. Beides braucht getrennte Werte.
2. Ein nicht auflösbarer Anker ergibt `unverified`, nicht `pass`. Deklariert das Artefakt seine Komponenten nicht, ist die Regel nicht geprüft — und das gehört in den Bericht.
3. Komponentenidentität darf nicht am Namen hängen. Die Identität kommt aus Katalog oder Contract-Referenz; ein String im Laufzeitcode wäre die verbotene Systemverzweigung.

**Folge für die Architektur:** zwei Indizes über dieselben veröffentlichten Daten — nach Seiten für das Lesen, nach Ankern für das Anwenden. Keine Graph-Datenbank, keine zweite Inhaltsquelle; die Projektionsparität bleibt.

**Preis:** Die Verdrahtung ist Redaktionsarbeit. Jede bestehende Do/Don't-Zeile muss entschieden werden: komponenten-, zustands-, kontext-, orts- oder handlungsgebunden — oder keine Regel. Dieser Aufwand fällt unabhängig von der Retrieval-Technik an.

## 6. Vorschlag: Prüfbarkeit als Daten

Statt einer Prüfung pro Regel eine kleine Menge generischer Auswertearten, datengetrieben und ohne Systemverzweigung:

| Art | Bedeutung | Urteil |
| --- | --- | --- |
| `measure` | Kontrast, Zielgröße, Abstand, Schriftgröße, Zustandsabdeckung | Server, deterministisch |
| `presence` | Beschriftung, Fehlerzuordnung, Fokusindikator | Server, bei strukturierter Eingabe |
| `token` | nur definierte Tokens, keine Rohwerte | Server, deterministisch |
| `contract` | Komponentenvertrag erfüllt | Server, gegen Vertragsdomäne |
| `assisted` | Regeltext gegen Artefakt interpretiert | Modell, als Vorschlag markiert |
| `manual` | nur Mensch | niemand automatisch |

Die Grenze zwischen `measure` und `assisted` ist der Kern des Vorhabens. Ein assisted-Befund, der wie ein gemessener aussieht, erzeugt unverdiente Autorität.

## 7. Vorschlag: Artefakttypen und ihre Reichweite

| Artefakt | Stärke | Grenze |
| --- | --- | --- |
| strukturierte UI-Beschreibung | viele Regeln prüfbar | muss vom Agenten geliefert werden |
| Code / DOM-Snapshot | gut für `presence` und `token` | blind für Gestaltung |
| Screenshot | niedrige Hürde | nur assisted, nicht reproduzierbar |
| Contract-Referenz | `contract`-Prüfungen | setzt gebundene Library voraus |

Ein Review muss deshalb pro Lauf ausweisen, wie viele Regeln geprüft, assisted bearbeitet und gar nicht erreichbar waren.

## 8. Vorschlag: Ergebnisformat

Ein Ergebnis nennt System, Regelstand, Artefakt, Befunde mit Regelkennung, Modalität, Status (`pass`, `fail`, `not-applicable`, `unverified`), Prüfart und Belegstelle sowie eine Abdeckungsangabe. Bewusst kein Gesamtwert und kein „bestanden" ohne Abdeckung. `not-applicable` und „keine Regel vorhanden" sind vollwertige Ergebnisse.

Ein Review bleibt lesend: es schreibt nichts ins CMS und veröffentlicht nichts. Ob Ergebnisse aufbewahrt werden, ist offen (Q4).

## 9. Rolle von Retrieval

Drei Aufgaben werden heute begrifflich vermischt; nur eine ist Retrieval im engeren Sinn:

1. Regeln für einen Scope finden — Facetten, Kennungen, exakte Treffer. Kein Vektorindex nötig.
2. Umschriebene Freitextfrage in Kandidaten übersetzen — hybrid, optional. Der heutige lexikalische Kern bleibt der Rückfall.
3. Redaktion unterstützen: Dubletten, widersprüchliche Regeln, Lücken, Regel ohne Beleg — Ähnlichkeitssuche offline beim Publizieren.

Der Review selbst ist Regelanwendung. Ein Vektorindex im Prüfpfad würde das Ergebnis nicht-deterministisch machen.

## 10. Grenzen und Risiken

- **Die Mehrheit der UX-Regeln ist nicht maschinell prüfbar.** Der Nutzen liegt in der prüfbaren Minderheit. Ohne offene Abdeckung wird der Harness zum Stimmungstest.
- **Ohne Golden-Set ist die Wirkung unbelegt.** Nötig sind Artefakte mit bekannten Befunden inklusive der Fälle, in denen „nicht anwendbar" richtig ist.
- **Regelqualität entscheidet.** Eine Regel ohne Geltungsbedingung ist nicht prüfbar; der Aufwand verlagert sich in die Redaktion.
- **Ankervokabular als Daten.** Komponenten- und Aufgabennamen unterscheiden sich je System. Ein gemeinsames Vokabular im Code wäre die verbotene Verzweigung, ein freies Textfeld nicht auswertbar. Katalog und Contract sind die Quelle, die Auflösung wird beim Publizieren geprüft.
- **Scope-Disziplin.** Ein Review über zwei Systeme ist schlechter als keines. Systembindung und Regelstand müssen im Ergebnis stehen.
- **Doppelte Wahrheit.** `searchMetadata.scope` und Regel-Felder würden auseinanderlaufen, wenn beide bleiben.
- **Abhängigkeit.** Embeddings oder ein Modellaufruf dürfen nicht zur Voraussetzung für einen Review werden, sonst verliert Arve den Betrieb ohne LLM-Endpoint.

## 11. Nicht geprüft

Nicht untersucht wurden: das Verhalten des Portals bei neuen Blocktypen, die Redaktionsoberfläche im Detail, die Größe bestehender Inhalte pro System, die Eignung konkreter Evaluatoren, Kosten und Laufzeit eines Golden-Sets sowie der tatsächliche Ankerbestand in den veröffentlichten Systemen. Diese Punkte sind Annahmen oder offene Arbeit, keine Befunde.
