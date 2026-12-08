# Redaktion und Betrieb

## Inhalte pflegen

- **Seiten bearbeiten:** Texte und Beispiele im CMS unter **Seiten** ändern. Seitentyp, übergeordnete Seite und Sortierung bestimmen die Gliederung.
- **Quellen verlinken:** Figma, Storybook und weitere Links unter **Externe Quellen** ergänzen. Sie erscheinen im Seitenkopf.
- **Stand festhalten:** Redaktionellen Status je Seite pflegen; den dokumentierten Komponentenrelease zentral unter **Design-Systeme** eintragen.
- **Farben zeigen:** Unter **Inhalt** die Bausteine **Farbproben** und **Kontrastvergleich** wählen. Eigene Hexwerte und Verwendungen eintragen; Kontraste werden berechnet. Ohne gewähltes Ziel bleibt die Bewertung offen. [Autorenhinweise](../.agents/skills/arve-color-handbook/references/cms-color-blocks.md)
- **Schrift und Abstände zeigen:** **Typografieprobe**, **Abstandsskala** und **Abstandsanwendung** mit eigenen Rezepten und Texten befüllen. Die Proben zeigen relative Masse, keine automatisch installierten Schriften oder bedienbaren Komponenten.
- **Layouts zeigen:** **Layoutprobe** mit eigenen Bereichen, Breiten und Umbruchregeln befüllen. Breite und schmale Anordnung sind beschriftete Schemata; optionale Bereiche können entfallen. [Autorenhinweise](../.agents/skills/arve-page-layouts-handbook/references/cms-layout-probes.md)
- **Veröffentlichen:** Entwurf speichern, prüfen und freigeben. Portal und MCP zeigen weiterhin die veröffentlichte Fassung, bis die neue veröffentlicht ist.

## Module und Strukturprofile

**Module pro Design-System:** Unter **Modulkonfigurationen** eine Konfiguration für das System anlegen, die gewünschten Module als Bindungen aktivieren und als Herausgeber veröffentlichen. Solange kein veröffentlichter Stand existiert, gilt der Legacy-Modus mit bisherigem Verhalten. Deaktivieren stoppt neue Verwendungen; bestehende Inhalte bleiben lesbar. Löschen und Zurückziehen der Konfiguration sind gesperrt – eine neue Veröffentlichung ersetzt den Stand. UI Contracts ist als Modul optional; deaktiviert liefert der Connector keine neuen Optionen, bestehende Verknüpfungen bleiben lesbar.

**Strukturprofile:** In der Systemansicht unter **Strukturprofil** ein versioniertes Profil wählen, die Vorschau prüfen (bestehende, neue und konfliktäre Kapitel sowie deaktivierte Module) und erst dann anwenden. Die Anwendung legt nur fehlende Kapitel als Entwürfe mit Autorenfragen an; bestehende Titel, URLs, Freigaben und Fachtexte bleiben unverändert. Erneutes Anwenden erzeugt keine Duplikate; neue Profilversionen ergänzen nur neue Kapitel.

[Schema für bestehende Installationen aktualisieren](deployment/database-upgrades.md) · [Arve-Handbuch](https://benjamindamm.github.io/arve/handbuch/)

## Gemeinsame Startseitenvorlage

Alle Design-Systeme verwenden dieselbe Startseitenvorlage: **Seite aufbauen**, **Ablauf gestalten**, **Komponenten auswählen**, anschliessend Grundlagen, Zusammenarbeit und alle Themen. Der Aufbau liegt im Anwendungscode; die Inhalte und Zielseiten lassen sich pro System ändern.

Im CMS die unter **Design-Systeme → Startseite** gewählte Übersichtsseite öffnen. Unter **Systemstartseite · gemeinsame Vorlage** können Titel, Einleitung, Einstiegstexte und Zielseiten angepasst werden. Leere Felder verwenden die allgemeinen Vorgaben; ein optionales Beispiel erscheint erst nach Auswahl einer veröffentlichten Zielseite. Nicht verfügbare Einstiege bleiben erkennbar, ohne ins Leere oder zu einem anderen System zu führen.

Für eine andere Ausarbeitung die Übersichtsseite duplizieren, Texte und Ziele ändern und nach Prüfung veröffentlichen. Anschliessend diese Seite als Startseite des Systems auswählen. Anpassungen werden mit der Seite versioniert und freigegeben. Beim Referenzimport werden Startseitenverknüpfungen auf die kopierten Seiten umgebogen. Weitere Seitentypen verwenden bereits die gemeinsamen Inhaltsvorlagen für Grundlagen, Layouts, Patterns und Komponenten.

Bestehende Installationen vor dem Start aktualisieren; die Vorschau schreibt nichts:

```sh
npm run db:home-template
npm run db:home-template -- --apply
```

Die Erweiterung ergänzt ausschliesslich Felder für Seiten und Versionen. Neue Installationen erhalten sie beim Erstaufbau. `npm run check:home-template` prüft Vorgaben, eigene Ziele und portable Kopien; `npm run check:home-template:db` prüft das Datenbank-Upgrade isoliert.

## Rechte, Versionen und Veröffentlichung

Im CMS unter **Benutzer → Rechte pro Design-System** die Rolle zuweisen:

| Rolle | Rechte |
| --- | --- |
| Leser | Veröffentlichte Inhalte lesen |
| Autor | Entwürfe im eigenen System erstellen, bearbeiten und Versionen lesen |
| Herausgeber | Zusätzlich freigeben, veröffentlichen, zurückziehen und löschen |
| Administrator | Alle Systeme und die Benutzerverwaltung |

**Arbeitsweg:** Entwurf speichern → „Im Review“ → Herausgeber prüft und speichert „Geprüft“ als Entwurf → unverändert veröffentlichen. Jede Inhaltsänderung hebt die Freigabe auf. Ein Autor kann eine bestehende Veröffentlichung als Entwurf überarbeiten; öffentlich bleibt die bisherige Fassung sichtbar. Dieselbe Person darf prüfen und veröffentlichen; ein verpflichtendes Vier-Augen-Prinzip besteht nicht.

Seiten und Implementierungen behalten neue gespeicherte Versionen ohne automatische Begrenzung. Wiederherstellungen über das CMS und die REST-API werden immer als Entwurf angelegt und benötigen eine neue Freigabe. Der **Veröffentlichungsverlauf** speichert Person, Aktion, Version und Inhalts-Hash. Seine Einträge sind über CMS und APIs nicht veränderbar. Privilegierter Datenbank- und Serverzugriff bleibt vertrauenswürdig; dies ist keine externe revisionssichere Archivierung. Frühere, bereits bereinigte Versionen sind nicht wiederherstellbar.

Veröffentlichte Inhalte bleiben öffentlich. Systemrechte begrenzen die Redaktion, sie richten keine vertraulichen Mandanten ein. Eine CMS-Freigabe löst keinen GitHub-Pages-Deploy aus; dafür muss der veröffentlichte Snapshot aktualisiert und ausgeliefert werden.

### Bestehende Datenbank aktualisieren

Vorher eine Datenbanksicherung erstellen. Bei älteren Ständen zuerst `npm run db:editorial` ausführen, danach die Erweiterung prüfen:

```sh
npm run db:publishing
```

Die Vorschau wird vollständig zurückgerollt. Mit `--apply` die zusätzlichen Rechte-, Freigabe- und Protokollfelder anlegen:

```sh
npm run db:publishing -- --apply
```

Bei genau einem bestehenden Benutzer bleibt dieser als Administrator handlungsfähig. Gibt es mehrere Benutzer und noch keinen Administrator, verlangt das Skript ausdrücklich `--administrator=ID`. Bestehende Inhalte, Veröffentlichungen und redaktionelle Stände bleiben erhalten. Bestehende Freigaben bekommen keinen erfundenen historischen Nachweis; bei der nächsten Veröffentlichung muss die Fassung ausdrücklich freigegeben werden. Neue leere Datenbanken werden beim Erststart vollständig eingerichtet. Automatische Schemaänderungen durch Payload sind deaktiviert (`push: false`).

**Für Anwendungsentwickler:** Payloads Local API umgeht standardmässig die Zugriffskontrolle. Bei Aufrufen im Namen eines Benutzers `overrideAccess: false` und dessen authentifizierten Request übergeben. Für Wiederherstellungen `restoreAsDraft` aus `src/access/restore-draft.ts` verwenden; der installierte Local-API-Wrapper reicht die Entwurfsoption nicht weiter. Vertrauenswürdige lokale Bootstrap-/Importskripte sind bewusst davon getrennt und erzeugen keine vorgetäuschten Benutzerfreigaben.

Prüfen mit `npm run check:publishing:db` und `npm run check:publishing:migration`. Beide benötigen PostgreSQL und verwenden jeweils ein isoliertes, anschliessend entferntes Schema. Sie prüfen Systemgrenzen, Rollen, Entwürfe, Freigabe, Wiederherstellung und das Upgrade eines bestehenden Datenbestands. Diese Prüfungen laufen auch im eigenen CI-Workflow.

[Rechte und Freigabe im Arve-Handbuch](http://127.0.0.1:3010/handbuch/rechte-und-freigabe)


## API und Entwicklung

Die CMS-Felder stehen in `src/collections/Pages.ts`, die typabhängigen Vorlagen in `src/docs/page-templates.ts`. Änderungen im CMS liegen in PostgreSQL; `npm run reference:capture` übernimmt den veröffentlichten Referenzstand bewusst in den versionierten Export.

Payload bietet unter `/api/pages` und den weiteren Sammlungen eine REST-API. API-Schlüssel verwenden `Authorization: users API-Key <Schlüssel>`.

`npm run seed:system -- --slug mein-system --name "Mein Design-System"` legt über die REST-API acht leere Entwurfsseiten an und benötigt `PAYLOAD_API_KEY`. Für eine vollständige Inhaltsbasis stattdessen `reference:import` verwenden.

Mehrere Systeme in einer Instanz sind keine getrennten privaten Mandanten. Dafür sind zusätzliche Zugriffskontrollen oder getrennte Instanzen erforderlich.

## Weitere Anleitungen

- [Autoren-Skills](../.agents/skills/README.md)
- [MCP gezielt lesen](mcp/progressive-reading.md)
- [Optionale UI Contracts](contracts/connector-usage.md)
- [Statisch veröffentlichen](deployment/github-pages.md)
- [Interaktive Klärung im Chat](arve-handbook/color-dialog-pilot.md)

Komponentenproben (`componentSpecimen`) halten Varianten oder Zustände als CMS-Daten fest. Eigene Farben, Masse, Beschriftungen und Meldungen bleiben im JSON-Export und über MCP erhalten. Die native Gestaltungsprobe ersetzt keinen Framework-Test. [Autorenanleitung](../.agents/skills/arve-component-handbook/SKILL.md).

### Seiten im Admin bearbeiten

Unter **Inhalt** bleiben Text und Darstellungen in ihrer gemeinsamen Reihenfolge. Ergänzende Seitenangaben sind eingeklappt und erscheinen ebenfalls im Handbuch. **Quellen und Beispiele** enthält externe Links, optionale Contract-Zuordnungen und Live-Beispiele. **Einstellungen** enthält URL und Sortierung. Systemzugehörigkeit, Kapitel und redaktioneller Stand stehen seitlich. Die Freigaberegeln bleiben unverändert.

Bausteine sind nach Aufgabe gruppiert und tragen den Titel ihres Inhalts. Abschnittskennungen bleiben unter „Kennung“ zugänglich. Farbwerte lassen sich eingeben oder auswählen; der gespeicherte Wert bleibt ein Hexwert. Die Vorschaubilder in der Auswahl zeigen die Art des Bausteins, nicht den aktuellen Seiteninhalt. Diese Gliederung erfordert keine Datenbankmigration.

### Seitenbaum

Im Admin über **Seitenbaum**, die Seitenliste oder das jeweilige Design-System öffnen. System auswählen, nach Titel, URL-Kennung oder Seitentyp suchen und eine Seite zum Bearbeiten öffnen. Treffer zeigen ihre übergeordneten Seiten mit an. Autoren sehen den gespeicherten Stand inklusive Entwürfen; Leser sehen nur veröffentlichte Seiten.

**Unterseite** legt einen neuen Entwurf im gewählten Kapitel an. **Einordnen** setzt die übergeordnete Seite und positioniert die Seite am Anfang oder Ende des Bereichs. Nur die gewählte Seite wird geändert. Veröffentlichung und Freigabe erfolgen weiterhin im Editor. Bei hierarchischen URLs kann eine Veröffentlichung nach dem Verschieben auch die Adressen von Unterseiten verändern. Vorhandene Links deshalb prüfen.

Andere Systeme, Selbstbezüge und Kreise sind als Elternzuordnung ausgeschlossen. Die Prüfung gilt auch für normale Editor- und API-Änderungen. Übergeordnete Seiten zuerst veröffentlichen; auch der öffentliche Stand darf keinen Kreis enthalten. Veraltete Einordnungsaufträge werden abgewiesen; dann den Baum neu laden. Historische ungültige Zuordnungen werden sichtbar gemacht und nicht automatisch repariert. Keine neue Datenbankmigration erforderlich.

### Ausführbare Beispiele und Autoren-Einstieg

Das Dashboard führt direkt zum Seitenbaum. **Zum Seitenbaum** im Seiteneditor öffnet das zugehörige System und hebt die Seite hervor. Das [Arve-Handbuch](../src/docs/arve-guide.tsx) erklärt Seitenaufbau, Quellen, Proben und JSON-Export mit den aktuellen Feldnamen.

Ausführbare Beispiele sind unter `src/docs/demo-registry.ts` ausdrücklich einer Systemkennung zugeordnet. Neue Framework-Beispiele brauchen zusätzlich eine passende Implementierung im Projekt. Die Registry allein macht keinen Code ausführbar. Ohne Registrierung bleibt die Auswahl leer; CMS-Komponentenproben sind davon unabhängig. Bestehende abweichende Zuordnungen bleiben lesbar und werden nicht automatisch geändert.

Die Auswahl „Geprüft“ ist für Autoren deaktiviert. Die verbindliche Rechte- und Freigabeprüfung bleibt serverseitig. Die Originaldateien der Autoren-Skills werden in der Übersicht erst beim Öffnen geladen; ihre separaten Dateiseiten bleiben auch in statischen Veröffentlichungen verfügbar.
