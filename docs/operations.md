# Redaktion und Betrieb

[Agentenkonten einrichten, Payload-Updates prüfen und den vorherigen Stand wiederherstellen](deployment/editorial-updates.md)

## Inhalte pflegen

- **Seiten bearbeiten:** Texte und Beispiele im CMS unter **Seiten** ändern. Seitentyp, übergeordnete Seite und Sortierung bestimmen die Gliederung.
- **Quellen verlinken:** Figma, Storybook und weitere Links unter **Externe Quellen** ergänzen. Sie erscheinen im Seitenkopf.
- **Stand festhalten:** Redaktionellen Status je Seite pflegen; den dokumentierten Komponentenrelease zentral unter **Design-Systeme** eintragen.
- **Farben zeigen:** Unter **Inhalt** die Bausteine **Farbproben** und **Kontrastvergleich** wählen. Eigene Hexwerte und Verwendungen eintragen; Kontraste werden berechnet. Ohne gewähltes Ziel bleibt die Bewertung offen. [Autorenhinweise](../.agents/skills/arve-color-handbook/references/cms-color-blocks.md)
- **Schrift und Abstände zeigen:** **Typografieprobe**, **Abstandsskala** und **Abstandsanwendung** mit eigenen Rezepten und Texten befüllen. Die Proben zeigen relative Masse, keine automatisch installierten Schriften oder bedienbaren Komponenten.
- **Layouts zeigen:** **Layoutprobe** mit eigenen Bereichen, Breiten und Umbruchregeln befüllen. Breite und schmale Anordnung sind beschriftete Schemata; optionale Bereiche können entfallen. [Autorenhinweise](../.agents/skills/arve-page-layouts-handbook/references/cms-layout-probes.md)
- **Veröffentlichen:** Entwurf speichern, prüfen und freigeben. Portal und MCP zeigen weiterhin die veröffentlichte Fassung, bis die neue veröffentlicht ist.

Im Portal können Autoren für eigene oder zugewiesene Entwürfe, Herausgeber im jeweiligen System und Administratoren systemübergreifend über **Veröffentlicht** und **Entwurf** zwischen den gespeicherten Seitenfassungen wechseln. **Bearbeiten** öffnet die zugehörige Seite im CMS. Eine noch unveröffentlichte Seite lässt sich über **Entwurf im Portal ansehen** im CMS öffnen. Nach dem Speichern über die API führt `/redaktion/vorschau/<seiten-id>` zur Vorschau. Sie zeigt den zuletzt gespeicherten Entwurf. Der Quellenbereich bleibt direkt unter der Redaktionsleiste erreichbar.

Auf dem Admin-Dashboard sehen Herausgeber und Administratoren unter **Zur Freigabe** die neuesten Entwürfe der Systemseiten mit dem Status **Im Review**. Die Zahl in der Überschrift zählt die sichtbaren offenen Freigaben. Unter der Liste steht die Trefferzahl für das gewählte Design-System und die Titelsuche. **Vergleichen** öffnet die jeweilige Seite. Nach Freigabe, Veröffentlichung oder Rückgabe zur Klärung verschwindet der Eintrag bei der nächsten Aktualisierung. Die Liste lädt beim Öffnen, bei der Rückkehr zum Tab und einmal pro Minute im sichtbaren Tab.

Über **Änderungen prüfen** im Admin oder **Vergleichen** im Redaktionskopf gelangen berechtigte Redaktionskonten zu `/redaktion/aenderungen`. Die Liste startet mit offenen Fällen einschliesslich fehlender Beispielpakete. **Geändert** zeigt Veröffentlichungen mit abweichendem Entwurf auch nach der persönlichen Prüfung. **Alle Seiten** umfasst die erreichbaren Seiten der Systeme. Die Suche berücksichtigt Titel, Kapitel und Pfad.

In der Vorschau wechselt **Nebeneinander** zur geteilten Ansicht. **Feldrahmen anzeigen** markiert die geänderten Bereiche, die Pfeiltasten in der Leiste springen zwischen Änderungen. **Felder** zeigt frühere und neue Werte. **Beispiele** nennt Paket, aufgelöste Adresse und Zustand. Ein Paket mit «Bereit» hat den Start bestätigt. Die Aufgabe im Beispiel muss die Redaktion selbst ausprobieren.

Nach dem Veröffentlichen öffnet **Nächste Freigabe prüfen** den Vergleich des zuletzt geänderten offenen Entwurfs im selben Design-System. Sind dort alle Freigaben erledigt, schlägt Arve eine Seite aus einem anderen System mit Freigaberecht vor. Die Zahl umfasst alle offenen Freigaben des Kontos. **Erneut laden** aktualisiert bei einem Fehler nur diese Liste. Die Veröffentlichung wird dabei nicht wiederholt.

**Meine Prüfung** speichert Notiz und Verzeichnis der Ausgabe als persönliche Payload-Einstellung. Nur die jeweils letzte Entscheidung pro Seite und Konto bleibt erhalten. Eine veränderte Fassung, ein neuer Arve-Build oder ein geänderter aufgelöster Beispielverweis erfordert eine erneute Beurteilung. Die persönliche Notiz erteilt keine Freigabe. Bestätigte menschliche Herausgeber und Administratoren können im Vergleich und im CMS freigeben und veröffentlichen. Unter **Felder → Gemeinsames Gespräch** können berechtigte Personen und Agenten Rückfragen und Antworten pro Version festhalten. Nur menschliche Herausgeber und Administratoren können Aufgaben protokollieren oder Gespräche abschliessen. Ein Beitrag ändert weder Inhalt noch Freigabe. [Prüfumfang und Grenzen](handbook/editorial-review/change-review-concept.md#stand-der-umsetzung)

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

Menschliche Herausgeber und Administratoren können unter **Änderungen prüfen** direkt am Seitenvergleich entscheiden. **Entwurf übernehmen…** öffnet einen Dialog. **Nur freigeben** lässt den Entwurf unveröffentlicht. **Freigeben und veröffentlichen** übernimmt die gesamte Fassung in einer Transaktion. **Änderungen anfordern** ersetzt den redaktionellen Hinweis am Entwurf. Dieser kann später öffentlich sichtbar sein. Unter **Meine Notizen** bleiben Markierungen privat. Hat sich der verglichene Stand geändert, muss die Redaktion den Vergleich neu laden.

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

Auf einer privaten lokalen Entwicklungsinstanz verlängert `ARVE_LOCAL_LONG_SESSIONS=1` im Arve-Prozess neue und erneuerte Sitzungen auf 365 Tage. In Docker die Variable nur im lokalen Compose-Override unter `services.arve.environment` setzen. Ohne diese Einstellung gilt der Payload-Standard von zwei Stunden. Abmelden beendet die Sitzung weiterhin. Bereits ausgestellte Sitzungen behalten beim Abschalten der Option zunächst ihre Laufzeit.

Die CMS-Felder stehen in `src/collections/Pages.ts`, die typabhängigen Vorlagen in `src/docs/page-templates.ts`. Änderungen im CMS liegen in PostgreSQL; `npm run reference:capture` übernimmt den veröffentlichten Referenzstand bewusst in den versionierten Export.

Bei Updates bestehender Installationen zuerst die [Migration für Kontotyp und Prüfnachweis](deployment/editorial-updates.md#bestehende-installationen) einplanen. API-Clients lesen vor Änderungen mit `draft=true` die aktuelle Fassung und senden ihr `updatedAt` als `expectedRevision` mit. Bei HTTP 409 beide Stände vergleichen.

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

Die Live-Vorschauen für URL-Embeds stehen unter **Quellen und Beispiele** direkt zur Verfügung. URL, Titel und Textalternative bearbeitest du im jeweiligen Baustein unter **Inhalt**. Beide Ansichten lesen dieselben Formularwerte, auch vor dem Speichern.

Bausteine sind nach Aufgabe gruppiert und tragen den Titel ihres Inhalts. Abschnittskennungen bleiben unter „Kennung“ zugänglich. Farbwerte lassen sich eingeben oder auswählen; der gespeicherte Wert bleibt ein Hexwert. Die Vorschaubilder in der Auswahl zeigen die Art des Bausteins, nicht den aktuellen Seiteninhalt. Diese Gliederung erfordert keine Datenbankmigration.

### Seitenbaum

Im Admin über **Seitenbaum**, die Seitenliste oder das jeweilige Design-System öffnen. System auswählen, nach Titel, URL-Kennung oder Seitentyp suchen und eine Seite zum Bearbeiten öffnen. Treffer zeigen ihre übergeordneten Seiten mit an. Autoren sehen den gespeicherten Stand inklusive Entwürfen; Leser sehen nur veröffentlichte Seiten.

**Unterseite** legt einen neuen Entwurf im gewählten Kapitel an. **Einordnen** setzt die übergeordnete Seite und positioniert die Seite am Anfang oder Ende des Bereichs. Nur die gewählte Seite wird geändert. Veröffentlichung und Freigabe erfolgen weiterhin im Editor. Bei hierarchischen URLs kann eine Veröffentlichung nach dem Verschieben auch die Adressen von Unterseiten verändern. Vorhandene Links deshalb prüfen.

Andere Systeme, Selbstbezüge und Kreise sind als Elternzuordnung ausgeschlossen. Die Prüfung gilt auch für normale Editor- und API-Änderungen. Übergeordnete Seiten zuerst veröffentlichen; auch der öffentliche Stand darf keinen Kreis enthalten. Veraltete Einordnungsaufträge werden abgewiesen; dann den Baum neu laden. Historische ungültige Zuordnungen werden sichtbar gemacht und nicht automatisch repariert. Keine neue Datenbankmigration erforderlich.

### Ausführbare Beispiele und Autoren-Einstieg

Das Dashboard führt direkt zum Seitenbaum. **Zum Seitenbaum** im Seiteneditor öffnet das zugehörige System und hebt die Seite hervor. Das [Arve-Handbuch](../src/docs/arve-guide.tsx) erklärt Seitenaufbau, Quellen, Proben und JSON-Export mit den aktuellen Feldnamen.

Ausführbare Beispiele sind unter `src/docs/demo-registry.ts` ausdrücklich einer Systemkennung zugeordnet. Neue Framework-Beispiele brauchen zusätzlich eine passende Implementierung im Projekt. Die Registry allein macht keinen Code ausführbar. Ohne Registrierung bleibt die Auswahl leer; CMS-Komponentenproben sind davon unabhängig. Bestehende abweichende Zuordnungen bleiben lesbar und werden nicht automatisch geändert.

Die Auswahl „Geprüft“ ist für Autoren deaktiviert. Die verbindliche Rechte- und Freigabeprüfung bleibt serverseitig. Die Originaldateien der Autoren-Skills werden in der Übersicht erst beim Öffnen geladen; ihre separaten Dateiseiten bleiben auch in statischen Veröffentlichungen verfügbar.
