## Why

Arve dokumentiert mehrere Design-Systeme, aber der Seitenaufbau ist nicht verbindlich. Die kanonische Struktur steht heute nur als optionales Feld in `src/docs/page-templates.ts`; alle 182 Seiten haben leere `template`-Gruppen. shadcn und Bootstrap verwenden unterschiedliche Blockfolgen, eigene Renderer und unterschiedliche Header. shadcn wird im Anwendungscode an vielen Stellen über `system === 'shadcn'` oder `/systems/shadcn/...` behandelt; der Komponentenkatalog ist mit 69 kuratierten Einträgen und einer Pfadprüfung fest auf shadcn zugeschnitten. Die Version eines Systems erscheint als Bibliotheksanzahl im Header, nicht als gemeinsamer Fuss. Dadurch kann ein drittes System nicht ohne Codeänderung dieselbe Struktur erhalten.

Die neue Leitentscheidung: **Die Struktur ist verbindlich, der Inhalt ist freiwillig.** Alle Systeme nutzen dieselben Seitentypen und Felder in derselben Reihenfolge. Ein Framework, das ein Konzept nicht kennt, lässt das Feld leer; leere Felder werden nicht gerendert und blockieren keine Veröffentlichung. Ein allgemeines Freitextfeld (`notes`/„Weitere Hinweise“) deckt Besonderheiten ab. Systemspezifische Felder sind unzulässig.

## What Changes

- Eine globale Struktur-Registry je `pageType` mit geordneten Abschnitten (`key`, `label`, optionale Kurzhilfe) für `foundation`, `component`, `pattern`, `layout`, `overview` und `guide` einführen. Die Registry ist für alle Systeme identisch; es gibt keine systemabhängigen Felder.
- Ein universelles Freitextfeld `notes`/„Weitere Hinweise“ pro Seite ergänzen. Es ist der einzige allgemeine Zusatzabschnitt; systemspezifische Zusatzfelder entfallen.
- Eine kanonische Seitenhierarchie für alle Systeme einführen: genau eine Wurzel (Startseite), darunter die Kapitelrollen Grundlagen, Komponenten, UX-Patterns, Seitenlayouts und optional Weitere Themen/Guides, darunter die Inhaltsseiten. Für Layouts ist eine Unterkapitel-Ebene erlaubt. Kapitel dürfen leer bleiben; es gibt keine systemspezifischen Elternstrukturen.
- Die Hierarchie datengetrieben über `structureRole` und `chapterRole` an Seiten führen; Rollen und Position sind verbindlich, Titel redaktionell. Keine Systemkennung und keine Slug-Präfixe für die Einordnung.
- Jede Seite verbindlich an einen Seitentyp binden und die Autoren-Skill-Bindung datengetrieben und frei gestalten: geerbt vom Kapitel/Thema, mit optionalem Seiten-Override oder bewusst gelöst (`authoringSkillMode: inherit|override|detached`). Die Matrix in [docs/handbook/authoring/page-types-and-skills.md](../../../docs/handbook/authoring/page-types-and-skills.md) ist massgeblich; ohne gültigen Seitentyp entsteht keine neue Referenzseite. Ein gesetzter Skill muss installiert und für den Seitentyp zulässig sein; eine fehlende Bindung blockiert nicht. Die 50 Bootstrap-Seiten werden als vorläufig gekennzeichnet und bis zur Neuarbeitung als Entwurf geführt.
- Ein System ohne veröffentlichte Startseite darf öffentlich nicht als leere Hülle erscheinen: Die Systemwurzel liefert 404 oder das System wird aus Navigation, Suche, Statik und MCP ausgeblendet; Entwürfe bleiben nur im Admin sichtbar. Der veröffentlichte Referenz-Seed/Statik enthält die vorläufigen Bootstrap-Inhalte nicht als veröffentlicht.
- Bootstrap folgt demselben Modell wie shadcn (gleiche Seitentypen, Kapitelrollen, optionale Skill-Bindung, Kataloglogik), nicht dessen Texten. Die vorläufigen Bootstrap-Inhalte bleiben bis zur Skill-Neuarbeitung Entwurf und werden nicht als Referenz veröffentlicht.
- Hybride Autoren-Skill-Quellen einführen: mitgelieferte Dateisystem-Skills (`builtin`), versionierte Skill-Pakete (`package`) und im CMS erstellte/kopierte Markdown-Skills (`database`). Ein Seitentyp verlinkt standardmässig einen Built-in-Skill; Kapitel/Seite können ihn überschreiben oder lösen. Datenbank-Skills sind versioniert, veröffentlichbar, exportierbar und über MCP/Statik lesbar; Built-in-IDs bleiben unveränderlich.
- Arves eigene Produktoberfläche (Admin, Portalrahmen, Navigation, Suche, Dialoge, Formulare) als neutrale Produktschicht von den dokumentierten Design-Systemen trennen. Die Produktschicht darf shadcn/ui (Radix + Tailwind) als interne Bibliothek nutzen; dokumentierte Systeme dürfen sie nicht stylen oder ersetzen. **Status: konzeptionelle Zielarchitektur, nicht beauftragt.** Es werden in diesem Auftrag keine Tailwind-/Radix-/shadcn-Abhängigkeiten eingeführt und keine UI migriert; eine Umsetzung braucht einen eigenen Auftrag.
- Allgemeine Arve-Leitfäden ausserhalb der dokumentierten Design-Systeme als mitgelieferte Code-Registry (`pageScope: global`) führen: eigene Arve-Handbuch-Wurzel, gleiche Seitentypen/Felder/Skill-Bindung, aber kein Design-System, keine Systemversion, keine Systemmodule und keine DB-Seiten/kein globaler Seed. Kandidaten wie Gestaltungs-Pilot, Barrierefreiheit, Content Design, Mitwirken, Auswahlmethodik und allgemeine UX-/Datenvisualisierungs-Leitfäden wandern dorthin; alte URLs bleiben per Redirect erhalten.
- Globale Leitfäden kuratiert in die Systemnavigation einbinden: `system.guidance` als geordnete Verweisliste, Sidebar mit primärem Systembereich und sekundärem Bereich „Arbeitshilfen aus Arve“, MCP-Bereich `guidance`/`shared` mit `scope: global`. Keine Kopie, keine zweite URL, keine automatische Volldarstellung.
- Inhalte in der bestehenden `page.template`-Gruppe speichern; freie Blöcke nur noch für Beispiele, Proben und Darstellungen verwenden und über `sectionKey` einem Abschnitt zuordnen. Die parallele Struktur über Blocknamen wird abgelöst.
- Nur Identitäts- und Strukturfelder als Pflicht behandeln: Titel, Slug, Design-System und Seitentyp. Inhaltliche Abschnitte sind optional; leere Felder werden nicht gerendert.
- Die Strukturprüfung prüft nur, dass der Seitentyp gültig ist und keine unbekannten Abschnitte/Felder gespeichert werden. Fehlende Inhalte werden im Admin beratend angezeigt, nicht als Fehler und nicht als Veröffentlichungsblocker.
- Einen generischen Renderer für die kanonische Abschnittsfolge einführen. Gebundene Darstellungen (`component-catalogue`, `pattern-catalog`, `foundations-overview`, `color-page`) dürfen das Aussehen bestimmen, müssen aber dieselbe Struktur verwenden und leere Felder auslassen.
- Alle System-Sonderfälle aus dem Laufzeitcode entfernen: keine `system === 'shadcn'`-Verzweigungen, keine festen `/systems/shadcn/...`-Pfade, keine slug-basierten Auswahlhilfen. Verhalten kommt aus Seitentyp, Darstellungsbindung, Katalogkategorie, Systemversion, Modulkonfiguration und Navigation. Ein automatischer Guard verhindert neue System-Slug-Verzweigungen in `src/`.
- Einen festen Abschnitt „Quelle und Stand“ am Seitenende einführen. Der Header zeigt nur redaktionellen Stand und externe Quellen; System- und Bibliotheksversionen stehen kompakt im Fuss. `componentRelease` ist optional; fehlt es, zeigt der Fuss konsistent „Stand nicht deklariert“.
- Den Komponentenkatalog datengetrieben machen: Kategorien als CMS-Sammlung, Kategorie, Katalogbeschreibung, Suchbegriffe und Miniaturform als optionale Seitenfelder. Ohne Kategorie erscheint eine Komponente unter „Weitere Komponenten“; das ist kein Fehler. Bindung über den vorhandenen Deskriptor `arve.component-catalogue`. Die shadcn-Sonderhilfen entfallen oder werden redaktionelle Blöcke.
- Redaktionelle Texte aus `src/docs/page-reworks/` und den shadcn-Beispielrouten in die Datenbank bzw. in exportierbare Seeds überführen; im Code bleiben nur generische Renderer.
- Den Mehrsystem-Snapshot auf Format 3 erweitern: Kategorien, Katalogfelder, Abschnittswerte (auch leer), Darstellungsbindungen, Systemversion und Modulkonfiguration. Format 1/2 bleiben lesbar; der Import ist idempotent und überschreibt keine bestehenden Inhalte. `ARVE_REFERENCE_SYSTEMS` (`none|shadcn|bootstrap|both`) bleibt gültig.
- Admin-Führung ergänzen: Strukturpanel je Seite mit beratendem Füllstand, Kategorienverwaltung, optionaler Versionshinweis und kurze Infoboxen. Rechte, bestehende Felder, URLs, IDs und Freigaben bleiben erhalten.

## Nicht-Ziele

- Keine inhaltlichen Pflichtfelder und keine Veröffentlichungsblockade wegen leerer Abschnitte.
- Keine systemspezifischen Felder, systemspezifischen Pflichtfelder oder systemspezifischen Elternstrukturen; keine neue Sonderrolle wie „erstes System“.
- Keine erfundenen Kapitel oder Kapitelinhalte. Ein Kapitel darf leer bleiben; nur die Rolle und Position sind verbindlich.
- Keine Skill-Datei im Laufzeitcode duplizieren; mitgelieferte und paketierte Skills bleiben Dateien/Pakete und werden über die bestehende Skill-Auflösung gelesen. Datenbank-Skills liegen als Markdown in der Datenbank.
- Keine ausführbaren Skill-Inhalte, keine Code-Uploads, keine Skripte/Frames und keine stillen Fallbacks. Built-in-/Paket-IDs werden nie überschrieben.
- Keine Einführung von Tailwind/Radix/shadcn/ui, keine UI-Migration und keine Änderung an Admin/Portal in diesem Auftrag. Die Produktschicht ist nur konzeptionell festgehalten; eine Umsetzung braucht einen eigenen Auftrag. Keine pauschale Migration aller bestehenden CSS-Seiten.
- Keine per-System-Themes für Arves Admin-/Portalchrome und keine Dokumentationsinhalte in der Produktschicht. shadcn/ui in Beispielpaketen ersetzt nicht die dokumentierten Systeme.
- Keine shadcn-/Radix-/Tailwind-Abhängigkeit der dokumentierten Systeminhalte; die Produktschicht bleibt unabhängig von deren Tokens und Renderern.
- Keine Arve-eigenen Texte, globalen Leitfäden oder Skills in Datenbank/Systemseed; die Datenbank enthält nur kundeneditierbare Design-System-Inhalte und deren Seeds. Arve-Texte bleiben Code/Dateisystem.
- Keine Inhaltsduplikate: globale Leitfäden werden nicht zusätzlich als Systemseiten geführt; Systemseiten verlinken auf sie.
- Keine Systemseite als global markieren, wenn sie Systemtokens, Systemversionen, Systemmodule oder systemgebundene Chart-Paletten/Beispiele als Inhalt braucht.
- Keine Systemkennung im Code für globale Leitfäden; `pageScope` ist ein Datenfeld.
- Keine automatische redaktionelle Neuarbeitung der Bootstrap-Seiten im Rahmen der Strukturmigration. Die 50 Bootstrap-Seiten sind vorläufig, bleiben bis zur Neuarbeitung Entwurf und werden in einer eigenen Welle über die Autoren-Skills neu erarbeitet; die Strukturmigration ersetzt diese nicht. Vorläufige Bootstrap-Inhalte dürfen nicht als veröffentlichter Referenzbestand erscheinen.
- Keine redaktionelle Umschreibung aller 182 Seiten und kein Auffüllen leerer Felder mit erfundenen Inhalten.
- Keine automatische Veröffentlichung migrierter Inhalte und keine rückwirkende Änderung bestehender veröffentlichter Fassungen. Ausnahme ist die ausdrücklich beschlossene Draft-Setzung der 50 vorläufigen Bootstrap-Seiten bis zur Neuarbeitung.
- Keine zweite Plugin- oder Darstellungsarchitektur neben der bestehenden Modulregistry.
- Keine neuen Seitentypen über die sechs bestehenden Schlüssel hinaus.
- Kein Schema-Push auf bestehende Datenbanken; nur additive Migrationen.
- Kein Entfernen bestehender Felder, URLs, IDs oder Freigaben. Bestehende Felder dürfen als Legacy erhalten bleiben.
- Keine Umbenennung der Contract-Bibliothek `shadcn`. Bibliotheks-/Contract-Kennungen sind Daten, keine Systemverzweigung.
- Keine Implementierung, kein Commit und keine Veröffentlichung im Rahmen dieses Entwurfs.

## Umsetzungsreihenfolge

Die Umsetzung erfolgt in den Etappen A–I aus [tasks.md](tasks.md): Fundament, Hierarchie/URLs, Renderer/Pilot, Inhaltsmigration, Katalog/globale Leitfäden, Skill-Quellen, Seeds/Statik, Bootstrap-Neuarbeit, Aufräumen/Abschluss. Jede Etappe endet mit Tests, einer eigenen Browser-Abnahme und einem möglichen Commit nur auf Auftrag. Keine Etappe setzt eine spätere voraus; der Legacy-Fallback bleibt bis Etappe I. Veröffentlichte shadcn-Inhalte werden nicht still umgebaut; Bootstrap bleibt bis Etappe H Entwurf. Die Produkt-UI bleibt „später / nicht beauftragt“.

## Capabilities

### New Capabilities

- `canonical-page-structure`: Verbindliche Abschnittsfolge je Seitentyp, optionale Inhalte, allgemeiner Freitext, Strukturprüfung, gemeinsamer Renderer, Fuss/Version, Katalog, Migration sowie Statik-/MCP-Parität.
- `system-independence`: Keine System-Slug-Verzweigungen im Laufzeitcode, datengetriebene Systemunterschiede, Guard und exportierbare Mehrsystem-Seeds (Format 3).
- `authoring-skill-sources`: Hybride Skill-Quellen (`builtin`, `package`, `database`), Auflösungsreihenfolge, Kopieren/Versionieren/Veröffentlichen im CMS, Löschschutz, MCP-/Statik-Export und idempotente Seeds.
- `arve-product-ui`: Neutrale Arve-Produktschicht mit optionaler shadcn/ui-Basis, getrennt von den dokumentierten Design-Systemen; gemeinsame UI-Bausteine und Guard-Abgrenzung. Zielarchitektur, nicht beauftragt.
- `global-guidance`: Allgemeine Arve-Leitfäden als mitgelieferte Code-Registry (`pageScope: global`, keine DB-Seiten/kein globaler Seed), eigene Arve-Handbuch-Hierarchie, URL-Namensraum, kuratierte System-Guidance in Sidebar/MCP, Suche/Statik, Migration/Redirects und systemunabhängige Seeds.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Das ist ein abgegrenzter Folgeentwurf zur noch nicht implementierten Basis-OpenSpec und baut auf der Darstellungsbindung aus `decouple-page-presentations` auf.

## Impact

Betroffen sind 182 Seiten (shadcn 132, Bootstrap 50), die globale Arve-Handbuch-Ebene, die Systemwurzel `src/app/(docs)/systems/[system]/page.tsx`, die globale Route `src/app/(docs)/handbuch/wissen/...` (neu), die Abschnittsroute und die Komponentenroute, `src/collections/Pages.ts`, `src/docs/page-templates.ts`, `src/docs/page-structure.ts` (neu), `src/docs/component-standard.ts`, `src/docs/component-catalogue*.tsx`, `src/docs/page-reworks/`, `src/docs/systems.ts` (`pagePath`), `src/docs/authoring-skills.ts`, `src/docs/skill-packages.ts`, `src/docs/component-catalogue.tsx`, die Produktschicht `src/components/ui` (neu, falls shadcn/ui eingeführt wird), `package.json` (Radix/Tailwind, falls beschlossen), die System-/Katalog-/Skill-Sammlungen (`authoring-skills`), der Mehrsystem-Snapshot, `scripts/bootstrap-handbook.ts`, `scripts/lib/system-template.ts`, `scripts/lib/export-system.ts`, `scripts/setup-reference.ts`, die statische Ausgabe und MCP. Die Änderung braucht eine additive Migration und eine neue Prüfung (`check:canonical-structure`, Guard). Details: [analysis.md](analysis.md), [design.md](design.md), [inventory.md](inventory.md), [specs/](specs/), [tasks.md](tasks.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe.
