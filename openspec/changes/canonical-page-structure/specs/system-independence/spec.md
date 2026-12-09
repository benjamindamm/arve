## ADDED Requirements

### Requirement: Keine Systemkennung im Laufzeitcode

Der Laufzeitcode unter `src/` DARF (SHALL) dokumentierte Design-Systeme nicht anhand ihrer Kennung verzweigen. Insbesondere DÜRFEN keine Vergleiche wie `system === 'shadcn'`, keine festen `/systems/shadcn/...`-Pfade, keine slug-basierten Auswahlhilfen und keine Arrays fester Systempfade für die Darstellung, Navigation oder Skill-Zuordnung existieren. Verhalten MUSS aus Seitentyp, Darstellungsbindung, Hierarchie, Katalogkategorie, Systemversion, Modulkonfiguration, Autoren-Skill und Navigation folgen. Die Regel gilt nicht für Arves eigene Produktschicht: shadcn/ui-Imports (Radix, Tailwind, `src/components/ui/**`) sind als UI-Bibliothek zulässig, solange sie keine Systemkennung einführen.

#### Scenario: Gleiche Struktur in zwei Systemen

- **WHEN** shadcn und Bootstrap Seiten desselben Seitentyps veröffentlichen
- **THEN** durchlaufen beide denselben Renderer und dieselbe Validierung mit denselben Seitentypen und Feldern, ohne dass der Code einen Systemnamen prüft; die Skill-Bindungen dürfen sich unterscheiden

#### Scenario: Neues drittes System

- **WHEN** ein drittes Design-System mit eigenen Seiten, Kategorien, Darstellungen, Datenbank-Skills und Versionen angelegt wird
- **THEN** erhält es dieselben Seitentypen, Felder, Kapitelrollen, Skill-Familien und denselben Fuss ohne Änderung am Anwendungscode

#### Scenario: Kein «erstes System»

- **WHEN** eine Darstellung, ein Katalog oder eine Skill-Zuordnung ohne Systembindung auf ein «erstes System» zurückfallen soll
- **THEN** lehnt die Prüfung den Fallback ab und verlangt eine explizite Datenbindung; die Regel gilt symmetrisch für alle Systeme

#### Scenario: shadcn/ui in der Produktschicht

- **WHEN** Arves Produktschicht `@radix-ui/*`, Tailwind oder `src/components/ui/**` verwendet
- **THEN** ist das als UI-Bibliothek zulässig; der Guard prüft weiterhin, dass daraus keine Systemkennung oder Systemnavigation wird

### Requirement: Datengetriebene Systemunterschiede

Systembezogene Entscheidungen MÜSSEN (SHALL) in der Datenbank liegen: Seiteninhalte, Abschnittswerte, `notes`, Katalogkategorien, Katalogmetadaten, Darstellungsbindungen, Systemversion, Modulkonfiguration, Navigation, Seitenhierarchie sowie die optionale Skill-Bindung (`authoringSkillMode`, Kapitel-Standard, Seiten-Override). Das Struktur-Schema (welche Seitentypen, Felder, Kapitelrollen und Skill-Familien es gibt) DARF als Produktvertrag im Code liegen. Contract-/Bibliothekskennungen wie `shadcn` DÜRFEN als Daten existieren, DÜRFEN aber nicht als Systemkennung behandelt werden. Systemspezifische Felder, Renderer, Elternstrukturen oder Pflichtfelder sind unzulässig.

#### Scenario: Darstellung wechseln

- **WHEN** ein Redakteur die Darstellungsbindung einer Seite ändert
- **THEN** ändert sich die Darstellung aus der Datenbank, ohne dass Code den Systemnamen oder den Slug auswertet

#### Scenario: Katalogkategorie ändern

- **WHEN** ein Redakteur eine Katalogkategorie oder ein Seitenfeld ändert
- **THEN** ändert sich der Katalog aus CMS-Daten, ohne Codeänderung

#### Scenario: Contract-Bibliothek

- **WHEN** ein Contract die Bibliothek `shadcn` nennt
- **THEN** wird dies als Bibliothekskennung behandelt und nicht als Design-System-Verzweigung; der Guard unterscheidet `library`/`contract.library` von `system`/`designSystem`

#### Scenario: Unterschiedliche Skill-Bindungen

- **WHEN** zwei Systeme denselben Seitentyp verwenden, aber das eine die Skill-Bindung erbt und das andere sie bewusst löst
- **THEN** sind beide gültig; die unterschiedliche Bindung ist Datenentscheidung, keine Systemverzweigung

### Requirement: Gleiche Seitenhierarchie ohne Systemkennung

Jedes System MUSS (SHALL) dieselbe kanonische Hierarchie verwenden: genau eine Startseite als Wurzel, darunter dieselben Kapitelrollen, darunter die Seiten; Unterkapitel nur für Layouts; leere Kapitel sind gültig. Navigation, Breadcrumbs und Elternauswahl MÜSSEN aus dem Seitenbaum und den Rollen entstehen, nicht aus Systemnamen, Slug-Präfixen oder festen Pfadlisten. Keine systemspezifischen Elternstrukturen oder zusätzlichen Roots.

#### Scenario: Dieselbe Hierarchie in zwei Systemen

- **WHEN** shadcn und Bootstrap veröffentlicht werden
- **THEN** hat jedes System genau eine Wurzel und dieselben Kapitelrollen; Seiten hängen unter dem zu ihrem Seitentyp passenden Kapitel

#### Scenario: Drittes System mit leerem Kapitel

- **WHEN** ein drittes System nur leere Kapitel und leere Inhaltsseiten besitzt
- **THEN** ist die Hierarchie gültig, die Navigation entsteht aus den Rollen und es ist keine Codeänderung nötig

#### Scenario: Keine Systemnavigation

- **WHEN** die Navigation oder ein Breadcrumb gerendert wird
- **THEN** entsteht sie aus dem Seitenbaum und den `structureRole`/`chapterRole`-Daten, nicht aus einem Systemnamen oder einer shadcn-Pfadliste

#### Scenario: Drittes System nur mit Entwürfen

- **WHEN** ein drittes System angelegt wird, aber ausschliesslich Entwürfe und keine veröffentlichte Startseite hat
- **THEN** ist es öffentlich nicht als leere Hülle erreichbar; die Entwürfe bleiben im Admin sichtbar, und es ist keine Codeänderung nötig

#### Scenario: System ohne Kapitel

- **WHEN** ein System nur eine Startseite und keine Kapitel besitzt
- **THEN** ist es importierbar und gültig; leere Kapitel oder fehlende Kapitel blockieren nicht

#### Scenario: Globale Leitfäden neben Systemen

- **WHEN** globale Arve-Leitfäden und mehrere Design-Systeme existieren
- **THEN** bleiben globale Leitfäden bei Systemwechsel/neuem System unverändert; `pageScope` ist ein Datenfeld und keine Systemkennung

### Requirement: Katalog ohne shadcn

Der Komponentenkatalog MUSS (SHALL) ohne shadcn funktionieren. Er DARF keine kuratierte Code-Map und keine Pfadprüfung `/systems/shadcn/` enthalten. Kategorien und Katalogmetadaten MÜSSEN aus CMS-Daten stammen. Eine fehlende Kategorie ist gültig und führt zu „Weitere Komponenten“, nicht zu einem Fehler.

#### Scenario: Katalog nur mit Bootstrap

- **WHEN** nur Bootstrap-Komponenten mit optionalen Katalogfeldern veröffentlicht sind
- **THEN** zeigt der Katalog diese Einträge nach denselben Kategorien, ohne shadcn-Daten oder shadcn-Pfade

#### Scenario: Katalog mit beiden Systemen

- **WHEN** shadcn und Bootstrap Komponenten mit Kategorien veröffentlichen
- **THEN** filtert derselbe Katalog beide Systeme und zeigt keine systemabhängigen Auswahlhilfen

#### Scenario: Fehlende Kategorie

- **WHEN** eine Komponentenseite ohne Kategorie veröffentlicht wird
- **THEN** erscheint sie unter „Weitere Komponenten“; es gibt keinen Fehler und keine Blockade

### Requirement: Automatischer Guard gegen System-Slug-Verzweigungen

Ein automatischer Check MUSS (SHALL) neue System-Slug-Verzweigungen im Laufzeitcode verhindern. Er MUSS Vergleiche von `system`/`designSystem`/`systemSlug` mit Literalen, feste `/systems/<slug>`-Pfade, slug-basierte Auswahlarrays, feste Page-Rework-Slug-Maps und eine Skill-Zuordnung über Systemkennung erkennen. Ausnahmen sind nur Migrations-/Seed-Skripte und Tests; `library`/`contract.library` sind per Definition keine Systemkennung.

#### Scenario: Neue Systemverzweigung

- **WHEN** ein Pull Request `system === 'shadcn'` im Laufzeitcode einführt
- **THEN** schlägt der Guard fehl und nennt Datei und Stelle

#### Scenario: Neuer fester Pfad

- **WHEN** ein Pull Request einen festen `/systems/shadcn/...`-Pfad in einer Laufzeit-UI-Datei einführt
- **THEN** schlägt der Guard fehl, auch wenn der Pfad nur in einem Array oder einer Filterliste steht

#### Scenario: Skill über Systemkennung

- **WHEN** eine Skill-Zuordnung von einem Systemnamen abhängt
- **THEN** schlägt der Guard fehl; die Zuordnung muss über Seitentyp und installierte Skills erfolgen

#### Scenario: Erlaubte Ausnahme

- **WHEN** ein Migrationsskript oder Test eine Systemkennung verwendet
- **THEN** ist die Ausnahme auf `scripts/**` bzw. `**/*.test.ts` beschränkt und wird nicht in den Laufzeitcode übernommen

### Requirement: Exportierbare Seeds im Format 3

Der Mehrsystem-Snapshot MUSS (SHALL) um Kategorien, Katalogfelder, Abschnittswerte (auch leer), `notes`, Seitentyp, Datenbank-Skills, Skill-Bindungszustand (`authoringSkillMode`, Kapitel-Standard, Seiten-Override), Hierarchie/Rollen inklusive `pathMode`, `system.guidance`-Verweise auf die globale Code-Registry, Darstellungsbindungen, Systemversion und Modulkonfiguration erweitert werden. Die neue Schreibform ist Format 3; Format 1 und 2 MÜSSEN weiter lesbar bleiben. Ein Normalisierer MUSS fehlende Felder ergänzen und den Import ohne Datenverlust ermöglichen. `ARVE_REFERENCE_SYSTEMS` (`none|shadcn|bootstrap|both`) MUSS gültig bleiben; Seeds MÜSSEN auch ohne eines der Systeme importierbar sein.

#### Scenario: Export beider Systeme

- **WHEN** beide Systeme mit Kategorien, Katalogfeldern, Hierarchie und Skills exportiert werden
- **THEN** enthält der Format-3-Snapshot alle diese Daten und der Import in eine leere Datenbank stellt sie wieder her

#### Scenario: Import ohne ein System

- **WHEN** nur Bootstrap oder nur shadcn ausgewählt ist
- **THEN** importiert der Seed das gewählte System samt Kategorien und Skills, ohne das andere System vorauszusetzen

#### Scenario: Import ohne Bindung

- **WHEN** ein Seed eine Seite mit `authoringSkillMode: detached` oder ohne Skill enthält
- **THEN** bleibt der Import möglich und gültig; der Bindungszustand wird erhalten und im Admin als „nicht gebunden“ angezeigt

#### Scenario: Format 2 bleibt lesbar

- **WHEN** ein bestehender Format-2-Snapshot ohne Kategorien, Skills und Hierarchierollen importiert wird
- **THEN** ergänzt der Normalisierer leere Werte, meldet fehlende Strukturfelder und bricht den Import nicht ab; eine fehlende Skill-Bindung ist kein Fehler

#### Scenario: Format 1 bleibt lesbar

- **WHEN** ein historischer Format-1-Snapshot importiert wird
- **THEN** wird er wie bisher als einzelnes System behandelt und um die neuen optionalen Felder ergänzt

### Requirement: Idempotenter Import und Bestandserhalt

Der Import MUSS (SHALL) bestehende Inhalte erhalten und DARF nichts überschreiben. Vorhandene Systeme, Seiten, Kategorien, Hierarchien, Skills und Katalogfelder MÜSSEN verglichen und als Konflikt gemeldet werden, statt still ersetzt zu werden. Ein wiederholter Import DESSELBEN Seeds MUSS denselben Zustand ergeben. Der Erstimport-Schutz `arve_bootstrap_imports` MUSS erhalten bleiben.

#### Scenario: Wiederholter Import

- **WHEN** derselbe Format-3-Seed zweimal importiert wird
- **THEN** bleibt der Datenbestand unverändert und der zweite Lauf meldet „unverändert“ statt Duplikate anzulegen

#### Scenario: Abweichende Kategorie

- **WHEN** eine Kategorie mit gleichem Slug, aber abweichendem Titel, Hinweis oder Reihenfolge bereits existiert
- **THEN** meldet der Import einen Konflikt und überschreibt die bestehende Kategorie nicht

#### Scenario: Bestehende Freigabe

- **WHEN** ein Seed eine bereits veröffentlichte Seite berührt
- **THEN** bleiben Veröffentlichungsstatus, Freigabe-Hash und bestehende Fassung erhalten; der Import erzeugt keine neue Veröffentlichung

### Requirement: Redaktionelle Reworks als Daten

Redaktionelle Texte und Layouts aus `src/docs/page-reworks/` MÜSSEN (SHALL) in die Datenbank bzw. in exportierbare Seeds überführt werden. Im Laufzeitcode DÜRFEN nur generische Renderer und versionierte Darstellungsdeskriptoren bleiben. Feste shadcn-Pfade in Reworks und Beispielrouten MÜSSEN entfernt oder als redaktioneller Seed-Inhalt ausserhalb des generischen Laufzeitcodes geführt werden. Fehlende Konzepte bleiben leer; es werden keine shadcn-Texte übernommen.

#### Scenario: Rework-Inhalt wird Seed

- **WHEN** ein Page-Rework ausschliesslich redaktionelle Texte und Tabellen enthält
- **THEN** wird sein Inhalt in kanonische Abschnitte überführt und im Format-3-Seed exportiert; der Renderer bleibt generisch

#### Scenario: Rework wird Darstellung

- **WHEN** ein Page-Rework eine eigene visuelle Darstellung benötigt
- **THEN** wird er ein versionierter Darstellungsdeskriptor und in der Datenbank gebunden, nicht über den Systemnamen ausgewählt

#### Scenario: Fester shadcn-Pfad

- **WHEN** ein Rework oder eine Beispielroute einen festen `/systems/shadcn/...`-Pfad enthält
- **THEN** wird der Pfad durch ein Datenziel ersetzt oder der Inhalt als Referenz-Seed ausserhalb des generischen Laufzeitcodes geführt

### Requirement: Bootstrap ist bis zur Neuarbeitung Entwurf

Die 50 Bootstrap-Seiten (30 Komponenten) sind ohne Skill-Bindung und mit eigenen Annahmen entstanden. Sie MÜSSEN (SHALL) bis zur Neuarbeitung als Entwurf geführt werden: nicht veröffentlicht, nicht in Portal, Suche, MCP oder statischer Ausgabe, aber im Admin sichtbar. Der veröffentlichte Referenz-Seed/Statik DARF sie nicht als veröffentlicht enthalten. Sie DÜRFEN nicht als Referenzmuster für weitere Systeme dienen. Die technische Strukturmigration DARF sie nicht mit erfundenen Inhalten auffüllen und DARF keine shadcn-Texte übernehmen.

#### Scenario: Bootstrap-Seite vor der Neuarbeitung

- **WHEN** eine Bootstrap-Seite vor der Skill-Welle existiert
- **THEN** ist sie Entwurf, im Admin sichtbar und öffentlich nicht erreichbar; sie gilt nicht als Referenz

#### Scenario: System ohne veröffentlichte Startseite

- **WHEN** alle Bootstrap-Seiten Entwurf sind
- **THEN** liefert `/systems/bootstrap` 404 oder das System wird ausgeblendet; eine leere Systemhülle wird nicht gerendert

#### Scenario: Bootstrap-Seite nach der Neuarbeitung

- **WHEN** eine Bootstrap-Seite über ihren Seitentyp und die optionale Skill-Bindung neu erarbeitet und geprüft wurde
- **THEN** folgt sie der kanonischen Struktur und kann als reguläre Seite veröffentlicht werden

#### Scenario: Keine shadcn-Übernahme

- **WHEN** eine Bootstrap-Seite neu erarbeitet wird
- **THEN** werden Quellen und Entscheidungen für Bootstrap geprüft; shadcn-Texte werden nicht übernommen
