## ADDED Requirements

### Requirement: Gemeinsame kanonische Abschnittsfolge

Jeder Seitentyp MUSS (SHALL) eine geordnete, kanonische Abschnittsfolge besitzen. Die globale Struktur-Registry MUSS mindestens `foundation`, `component`, `pattern`, `layout`, `overview` und `guide` abdecken und je Abschnitt `key`, `label`, eine optionale Kurzhilfe und `required` liefern. `required` DARF nur für die Identitäts- und Strukturfelder `title`, `slug`, `designSystem` und `pageType` wahr sein. Alle Systeme MÜSSEN dieselben Seitentypen und Felder verwenden; systemspezifische Felder sind unzulässig. Ein universelles Freitextfeld `notes` („Weitere Hinweise“) MUSS für jede Seite verfügbar sein.

#### Scenario: Zwei Systeme mit demselben Seitentyp

- **WHEN** zwei Design-Systeme je eine Seite desselben Seitentyps veröffentlichen
- **THEN** verwenden beide dieselbe Abschnittsfolge und dieselben Feldnamen, unabhängig von Systemname, Slug und gewählter Darstellung

#### Scenario: Leere Abschnitte

- **WHEN** ein System ein Konzept nicht kennt und das zugehörige Feld leer lässt
- **THEN** ist die Seite gültig; der Abschnitt wird nicht gerendert und es entsteht kein Fehler

#### Scenario: Globale Seite mit derselben Struktur

- **WHEN** ein globaler Arve-Registry-Leitfaden und eine Systemseite denselben Seitentyp haben
- **THEN** verwenden beide dieselben Felder und dieselbe Reihenfolge; der globale Eintrag ist Code, hat kein `designSystem` und keine Systemversion

#### Scenario: Allgemeiner Freitext

- **WHEN** eine Seite eine Besonderheit hat, die in kein kanonisches Feld passt
- **THEN** wird sie in `notes`/„Weitere Hinweise“ beschrieben; es wird kein systemspezifisches Feld angelegt

#### Scenario: Fehlende Registry-Abdeckung

- **WHEN** eine Seite einen Seitentyp trägt, für den die Registry keine Abschnitte definiert
- **THEN** meldet die Strukturprüfung einen Fehler und veröffentlicht die Seite nicht

### Requirement: Optionale Inhalte und Strukturprüfung

Eine Seite MUSS (SHALL) nur dann als Strukturfehler abgelehnt werden, wenn der Seitentyp ungültig ist, unbekannte Abschnitte/Felder gespeichert werden oder ein `sectionKey` nicht zum Seitentyp gehört. Leere inhaltliche Abschnitte DÜRFEN die Veröffentlichung nicht blockieren. Fehlende Inhalte MÜSSEN im Admin beratend als „leer“ angezeigt werden, nicht als Fehler. Entwürfe MÜSSEN speicherbar bleiben; bestehende veröffentlichte Fassungen MÜSSEN lesbar bleiben. Ausnahme ist die ausdrücklich beschlossene Draft-Setzung der 50 vorläufigen Bootstrap-Seiten.

#### Scenario: Veröffentlichung mit leeren Abschnitten

- **WHEN** ein Herausgeber eine Seite mit gültigem Seitentyp, gültigen Identitätsfeldern und leeren inhaltlichen Abschnitten veröffentlichen will
- **THEN** ist die Veröffentlichung möglich; die leeren Abschnitte werden nicht gerendert

#### Scenario: Unbekanntes Feld

- **WHEN** eine Seite einen unbekannten Abschnitt, ein unbekanntes Feld oder einen fremden `sectionKey` enthält
- **THEN** lehnt die Strukturprüfung das Speichern mit einer Meldung ab, die das Feld nennt

#### Scenario: Fehlende Identitätsfelder

- **WHEN** Titel, Slug, Design-System oder Seitentyp fehlen
- **THEN** ist das ein Strukturfehler; die Seite kann nicht veröffentlicht werden

#### Scenario: Bestehende veröffentlichte Seite

- **WHEN** eine vor der Migration veröffentlichte Seite ohne kanonische Abschnitte gelesen wird
- **THEN** bleibt die bisherige Fassung lesbar; die Strukturprüfung greift erst bei der nächsten Veröffentlichung

### Requirement: Kanonische Seitenhierarchie

Jedes System MUSS (SHALL) genau eine Wurzel besitzen: die Startseite (`structureRole: home`, kein Parent, identisch mit `designSystem.home`). Darunter MÜSSEN die systembezogenen Kapitel als direkte Kinder der Startseite stehen (`structureRole: chapter`) mit einer festen `chapterRole` aus `foundation`, `component`, `pattern`, `layout`, `guide`, `other`. Inhaltsseiten MÜSSEN unter dem Kapitel hängen, dessen `chapterRole` zu ihrem `pageType` passt. Unterkapitel DÜRFEN nur unter dem Layout-Kapitel und nur eine Ebene tief vorkommen. Kapitel DÜRFEN leer bleiben. Zusätzliche Roots und systemspezifische Elternstrukturen sind unzulässig. Globale Arve-Leitfäden haben eine eigene Hierarchie (`global-guidance`).

#### Scenario: Eine Wurzel pro System

- **WHEN** ein System veröffentlichte Seiten besitzt
- **THEN** gibt es genau eine Seite ohne Parent, und diese ist die Startseite; jede andere Seite hat einen Parent im selben System

#### Scenario: Kapitelrollen

- **WHEN** ein System die Kapitel Grundlagen, Komponenten, UX-Patterns und Seitenlayouts besitzt
- **THEN** sind diese direkte Kinder der Startseite und tragen die Rollen `foundation`, `component`, `pattern` und `layout`; Titel und Sprache bleiben redaktionell

#### Scenario: Leeres Kapitel

- **WHEN** ein Kapitel keine Inhaltsseiten hat
- **THEN** bleibt es als Struktur gültig; es werden keine Inhalte erfunden

#### Scenario: Layout-Unterkapitel

- **WHEN** eine Layout-Seite unter einem Unterkapitel hängt
- **THEN** ist das Unterkapitel ein Kind des Layout-Kapitels, trägt `chapterRole: layout` und es gibt höchstens eine Unterkapitel-Ebene

#### Scenario: Unzulässiger Parent

- **WHEN** eine Seite unter einem fremden Kapitel, einem zusätzlichen Root oder einer nicht erlaubten Tiefe hängt
- **THEN** lehnt die Hierarchieprüfung die Veröffentlichung ab und nennt den unzulässigen Parent

#### Scenario: Bestehende URLs

- **WHEN** die Hierarchie migriert wird
- **THEN** bleiben bestehende Seiten-URLs stabil; eine unvermeidbare Änderung erhält eine Weiterleitung

### Requirement: Seitentyp und optionale Autoren-Skill-Bindung

Jede Seite MUSS (SHALL) einen gültigen Seitentyp besitzen; ohne Seitentyp entsteht keine neue Referenzseite. Die Skill-Bindung ist optional und datengetrieben. Die Auflösung erfolgt in dieser Reihenfolge: Seiten-Override, Kapitel-/Themen-Standard, Seitentyp-Standard aus der Registry, bewusst gelöst (`authoringSkillMode: inherit|override|detached`). Der Seitentyp-Standard gilt für `component`, `pattern` und `layout`; `foundation`/`guide` haben keinen generischen Standard und werden über Kapitel/Thema gebunden; `overview` hat keinen fachlichen Standard. Eine fehlende Bindung DARF die Veröffentlichung nicht blockieren. Nur ein gesetzter, aber nicht installierter oder für den Seitentyp unzulässiger Skill ist ein Fehler. Der Admin MUSS den Zustand geerbt/überschrieben/nicht gebunden anzeigen und die Aktionen „Skill ändern“, „Override entfernen“ und „Bindung lösen“ anbieten.

#### Scenario: Geerbte Bindung

- **WHEN** eine Komponentenseite unter dem Komponenten-Kapitel den Modus `inherit` hat und das Kapitel `arve-component-handbook` trägt
- **THEN** ist `arve-component-handbook` der effektive Skill; der Admin zeigt „geerbt von Komponenten“

#### Scenario: Seitentyp-Standard

- **WHEN** eine Komponentenseite weder Seiten-Override noch Kapitel-Standard hat
- **THEN** wird `arve-component-handbook` als Seitentyp-Standard verwendet; der Admin zeigt die Herkunft „Seitentyp-Standard“

#### Scenario: Foundation mit Themenskill

- **WHEN** eine Foundation-Seite das Thema Farbe behandelt und das Thema/Kapitel `arve-color-handbook` trägt
- **THEN** erbt die Seite `arve-color-handbook`; eine Typografie-Seite erbt `arve-typography-handbook`

#### Scenario: Seiten-Override

- **WHEN** eine Seite einen begründeten Override auf einen installierten, für den Seitentyp zulässigen Skill setzt
- **THEN** verwendet sie diesen Skill und der Admin zeigt „überschrieben“; „Override entfernen“ stellt die Vererbung wieder her

#### Scenario: Bewusst gelöste Bindung

- **WHEN** eine Seite den Modus `detached` hat oder der Override leer/null ist
- **THEN** ist die Seite ohne Skill-Bindung gültig, der Admin zeigt „nicht gebunden“, und die Veröffentlichung ist möglich

#### Scenario: Ungültiger oder nicht installierter Skill

- **WHEN** ein gesetzter Skill nicht installiert oder für den Seitentyp unzulässig ist
- **THEN** lehnt die Prüfung Speichern/Veröffentlichen mit einer Meldung ab; eine fehlende Bindung ist davon nicht betroffen

#### Scenario: Veröffentlichung ohne Seitentyp

- **WHEN** eine Seite ohne Seitentyp veröffentlicht werden soll
- **THEN** ist das ein Strukturfehler; eine Seite mit gültigem Seitentyp, aber ohne Skill-Bindung ist veröffentlichbar

#### Scenario: Gleiche Skill-Familie in zwei Systemen

- **WHEN** shadcn und Bootstrap je eine Komponentenseite mit geerbter Bindung veröffentlichen
- **THEN** verwenden beide dieselbe Skill-Familie `arve-component-handbook`, unabhängig vom Systemnamen; unterschiedliche Bindungen sind zulässig

#### Scenario: Overview ohne fachlichen Skill

- **WHEN** eine Startseite oder ein Kapitelhub veröffentlicht wird
- **THEN** ist keine Skill-Bindung erforderlich; die gemeinsame Startseitenvorlage bzw. Struktur genügt

### Requirement: Ein Inhaltsmodell

Inhalte MÜSSEN (SHALL) in der bestehenden Gruppe `page.template` liegen; `notes` liegt unter `page.template.notes`. Freie Blöcke DÜRFEN nur für Beispiele, Proben, Studien, Darstellungen und externe Embeds verwendet werden und MÜSSEN einen Abschnittsbezug (`sectionKey`) tragen. `blockName` DARF als redaktionelle Kennung und für Bestandsdaten erhalten bleiben, DARF aber nicht mehr die alleinige Strukturquelle sein. Es DARF keine zweite parallele Abschnittsstruktur über Blocknamen geben. Leere Felder DÜRFEN nicht als leere Überschriften gerendert werden.

#### Scenario: Block mit Abschnittsbezug

- **WHEN** ein Beispielblock einem Abschnitt zugeordnet wird
- **THEN** rendert der generische Renderer den Block innerhalb dieses Abschnitts und nicht anhand seiner Nachbarschaft oder seines `blockName`

#### Scenario: Bestehende Blocknamen

- **WHEN** eine Seite aus dem Bestand neun Komponentenblöcke mit den bisherigen `blockName`-Werten enthält
- **THEN** ordnet die Migration sie den kanonischen Abschnitten zu und berichtet nicht zuordenbare Blöcke, ohne sie zu löschen

#### Scenario: Leeres Feld

- **WHEN** ein Abschnitt keinen Text und keinen Block enthält
- **THEN** wird weder Überschrift noch Anker gerendert; die Struktur bleibt im Admin sichtbar

### Requirement: Generischer Renderer und gebundene Darstellungen

Die Abschnittsroute MUSS (SHALL) die kanonische Abschnittsfolge über einen generischen Renderer ausgeben und leere Abschnitte auslassen. Eine gebundene Darstellung DARF das Aussehen und den Inhalt einzelner Abschnitte bestimmen, MUSS aber dieselbe Struktur verwenden und DARF keine zusätzlichen systemspezifischen Abschnitte erfinden. Die Route DARF die Darstellung nicht anhand des Systemnamens, des Abschnitts-Slugs oder fester Pfade auswählen.

#### Scenario: Gebundener Komponentenkatalog

- **WHEN** eine Übersichtsseite an `arve.component-catalogue@1.0.0` gebunden ist
- **THEN** rendert der Katalog innerhalb der kanonischen Struktur und lässt leere Abschnitte aus

#### Scenario: Ungebundene Seite

- **WHEN** eine Seite keine gültige Darstellungsbindung hat
- **THEN** verwendet der generische Renderer die kanonischen Abschnitte und verwirft keine Inhalte

#### Scenario: Darstellung mit Zusatzabschnitt

- **WHEN** eine gebundene Darstellung einen zusätzlichen systemspezifischen Abschnitt ausgeben will
- **THEN** schlägt der Strukturtest fehl; die Darstellung gilt nicht als konform

### Requirement: Fester Fuss „Quelle und Stand“

Der Header MUSS (SHALL) nur redaktionellen Stand, redaktionelle Notiz/Zuständigkeit und externe Quellen zeigen. System- und Bibliotheksversionen MÜSSEN in einem festen Abschnitt „Quelle und Stand“ am Seitenende erscheinen, für alle Systeme gleich, ohne Bibliotheksanzahl und ohne `<details>`. `componentRelease` ist optional; fehlt die Version, zeigt der Fuss an derselben Stelle „Stand nicht deklariert“. Eine fehlende Version DARF die Veröffentlichung nicht blockieren.

#### Scenario: Zwei Systeme mit Versionen

- **WHEN** zwei Systeme veröffentlichte Seiten und unterschiedliche Bibliotheksstände haben
- **THEN** zeigen beide Seiten denselben Fuss mit ihren jeweiligen System- und Bibliotheksversionen, aber keinen Versionsblock im Header

#### Scenario: Fuss ohne Version

- **WHEN** ein System keine Version deklariert
- **THEN** zeigt der Fuss „Stand nicht deklariert“ im selben Aufbau; die Seite bleibt veröffentlichbar

#### Scenario: Keine Bibliotheksanzahl

- **WHEN** ein System mehrere Bibliotheken deklariert
- **THEN** listet der Fuss die Bibliotheken kompakt auf, ohne eine Anzahl oder ein aufklappbares Detail

### Requirement: Datengetriebener Komponentenkatalog

Der Komponentenkatalog MUSS (SHALL) aus CMS-Daten entstehen: Kategorien als Sammlung, Kategorie, Katalogbeschreibung, Suchbegriffe und Miniaturform als optionale Seitenfelder. Die Katalogauswahl DARF nicht von einem Systemnamen oder einem Pfadpräfix abhängen. Ohne Kategorie MUSS die Komponente unter „Weitere Komponenten“ erscheinen; das ist kein Fehler und kein Veröffentlichungsblocker. Fehlt eine Beschreibung, wird die Seitenzusammenfassung verwendet; fehlt eine Miniaturform, greift die generische Form. Der Katalog MUSS über den vorhandenen Deskriptor gebunden werden.

#### Scenario: Katalog in zwei Systemen

- **WHEN** zwei Systeme veröffentlichte Komponenten mit optionalen Kategorien besitzen
- **THEN** filtert derselbe Katalog beide Systeme nach denselben CMS-Kategorien und zeigt die jeweiligen Seitenmetadaten

#### Scenario: Komponente ohne Kategorie

- **WHEN** eine Komponente ohne Kategorie veröffentlicht wird
- **THEN** erscheint sie unter „Weitere Komponenten“; es gibt keinen Fehler und keine Veröffentlichungsblockade

#### Scenario: Unbekanntes System

- **WHEN** ein drittes System Komponenten mit gültigen oder leeren Katalogfeldern veröffentlicht
- **THEN** erscheinen die Einträge im Katalog, ohne dass der Code das System kennt

#### Scenario: Gebundener Katalog

- **WHEN** eine Übersichtsseite an `arve.component-catalogue@1.0.0` gebunden ist
- **THEN** liest der Renderer Kategorien und Einträge aus CMS-Daten und nicht aus einer kuratierten Code-Map

### Requirement: Migration und Bestandsschutz

Die Migration MUSS (SHALL) alle 182 Seiten inventarisieren (shadcn 132, Bootstrap 50) und bestehende Blöcke, Page-Reworks, Seitentypen, Skills und Hierarchie auf die kanonischen Werte abbilden. Nicht zuordenbare Inhalte MÜSSEN als Bericht ausgegeben und DÜRFEN nicht gelöscht werden. Fehlende Konzepte MÜSSEN leer bleiben; es DÜRFEN keine Inhalte erfunden oder aus einem anderen System übernommen werden. Die Migration MUSS additiv sein, bestehende Felder, URLs, IDs und Freigaben erhalten und DARF keine Inhalte automatisch veröffentlichen. Ein Schema-Push auf bestehende Datenbanken ist unzulässig.

#### Scenario: Nicht zuordenbarer Block

- **WHEN** die Migration einen historischen oder doppelten Block keinem kanonischen Abschnitt zuordnen kann
- **THEN** erscheint er mit Seite, Blockname, Blocktyp und Textanfang im Bericht und bleibt im Bestand erhalten

#### Scenario: Fehlendes Konzept

- **WHEN** ein System ein Konzept nicht kennt
- **THEN** bleibt das Feld leer; es wird kein Text aus shadcn oder einem anderen System kopiert

#### Scenario: Bestehende Freigabe

- **WHEN** eine Seite vor der Migration veröffentlicht war
- **THEN** bleiben URL, Seite, Freigabe und veröffentlichte Fassung erhalten; die Migration erzeugt keine neue Veröffentlichung. Ausnahme ist die ausdrücklich beschlossene Draft-Setzung der 50 vorläufigen Bootstrap-Seiten.

#### Scenario: Additive Schemaänderung

- **WHEN** die neuen Felder, Rollen, Skills und Kategorien eingeführt werden
- **THEN** geschieht dies über additive Migrationen ohne Schema-Push und ohne Entfernen bestehender Felder

### Requirement: Statik, MCP und Suche

Die kanonischen Abschnitte MÜSSEN (SHALL) in der veröffentlichten Projektion für Statik, MCP und Suche enthalten sein. `templateSections` MUSS die gefüllten kanonischen Abschnitte mit `key`, `label` und Text liefern; leere Abschnitte werden nicht als Inhalt ausgegeben. Seitentyp, Skill-Bindungszustand (`authoringSkillMode`, Kapitel-Standard, optionaler Override) und Hierarchie MÜSSEN in der Projektion verfügbar sein. Entwürfe DÜRFEN nicht über öffentliche Endpunkte oder statische Exporte erscheinen. Die Abschnittsanker und Seiten-URLs MÜSSEN stabil bleiben.

#### Scenario: Statische Ausgabe

- **WHEN** eine Seite mit gefüllten und leeren kanonischen Abschnitten statisch exportiert wird
- **THEN** enthält die statische Ausgabe nur die gefüllten Abschnitte und dieselben Anker wie die Live-Ausgabe

#### Scenario: MCP-Abfrage

- **WHEN** ein MCP-Client die Seite abruft
- **THEN** liefert `templateSections` die gefüllten Abschnitte, und Seitentyp, Skill und Hierarchie sind verfügbar

#### Scenario: Entwurf

- **WHEN** eine Seite nur als Entwurf existiert
- **THEN** erscheint sie nicht in der statischen Ausgabe, im MCP oder in der öffentlichen Suche

### Requirement: System ohne veröffentlichte Startseite

Ein System ohne veröffentlichte Startseite MUSS (SHALL) öffentlich unsichtbar sein. Die Systemwurzel MUSS 404 liefern oder das System aus Navigation, Suche, Statik und MCP ausblenden; eine leere Systemhülle DARF nicht gerendert werden. Entwürfe DÜRFEN nicht in Portal, Suche, MCP oder statischer Ausgabe erscheinen; im Admin MÜSSEN sie sichtbar bleiben. Nach der Neuarbeitung wird die Startseite wieder veröffentlicht; bis dahin bleibt das System öffentlich unsichtbar.

#### Scenario: System nur mit Entwürfen

- **WHEN** ein System ausschliesslich Entwürfe und keine veröffentlichte Startseite hat
- **THEN** liefert die öffentliche Systemwurzel 404 oder das System wird aus Navigation/Suche/Statik/MCP ausgeblendet; eine leere Systemhülle wird nicht gerendert

#### Scenario: Admin-Sicht

- **WHEN** ein Administrator ein System mit ausschliesslich Entwürfen öffnet
- **THEN** sind die Entwürfe im Admin sichtbar und bearbeitbar

#### Scenario: Bootstrap-Vorlauf

- **WHEN** die 50 Bootstrap-Seiten als Entwurf geführt werden
- **THEN** sind sie nicht veröffentlicht; nach der Skill-Neuarbeitung wird die Startseite wieder veröffentlicht und das System erscheint erneut

### Requirement: Admin-Führung

Der Admin MUSS (SHALL) je Seite ein Strukturpanel mit Seitentyp, Skill-Bindungszustand (geerbt/überschrieben/nicht gebunden), beratendem Füllstand, Kurzhilfe und Sprunglink zu den Feldern zeigen. Die Elternauswahl MUSS nach Rolle, `chapterRole`, `pageType` und zulässiger Tiefe filtern. Kategorien MÜSSEN in einer CMS-Sammlung verwaltbar sein. Das Systemfeld für die Version MUSS als optional erklärt werden. Bestehende Rechte, Felder, URLs, IDs und Freigaben MÜSSEN erhalten bleiben; Admin-Ausblendung DARF keine Serverprüfung ersetzen.

#### Scenario: Autor öffnet eine Seite

- **WHEN** ein Autor eine Seite mit leeren Abschnitten öffnet
- **THEN** zeigt das Strukturpanel den Seitentyp, den Skill und den Füllstand als „leer“, nicht als Fehler

#### Scenario: Unzulässiger Parent im Admin

- **WHEN** ein Autor eine Seite in eine unzulässige Hierarchieebene verschieben will
- **THEN** bietet die Elternauswahl diese Ebene nicht an bzw. die Serverprüfung lehnt sie ab

#### Scenario: Kategorieverwaltung

- **WHEN** ein Herausgeber eine Katalogkategorie umbenennt oder neu sortiert
- **THEN** ändert sich die Katalogausgabe, ohne dass Anwendungscode angepasst wird

#### Scenario: Rechte

- **WHEN** ein Autor ohne Veröffentlichungsrecht eine Seite mit gültiger Struktur speichert
- **THEN** gelten weiterhin die bestehenden Rechte- und Freigaberegeln; das Strukturpanel gewährt keine zusätzliche Berechtigung
