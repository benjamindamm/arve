# Installation und Betrieb mit Arve 0.9.0

## Context

Im [Nx-Versuch](analysis.md) war die Integration technisch möglich. Das Team musste dazu eine bestimmte Arve-Fassung beschaffen, ein zweites Projekt einrichten und die internen Funktionen für Portal, Host und Handbuch aufrufen. Diese Aufgaben übernimmt das installierte Werkzeug. Für die Einrichtung der umgesetzten Fassung gelten die [CLI-Anleitung](../../../docs/cli.md) und der [Abnahmebericht](implementation.md).

## Goals / Non-Goals

Ein Entwickler richtet Arve einmal im bestehenden Projekt ein. Redakteurinnen öffnen anschliessend das Portal oder Studio im Browser. Die Fachquellen bleiben mit dem Editor und den Agenten des Teams bearbeitbar. Ein vorhandenes Storybook funktioniert während und nach der Einrichtung eigenständig.

0.9 unterstützt ein einzelnes Projekt ebenso wie ein explizit ausgewähltes Verzeichnis im Monorepo. Der Assistent darf bekannte Dateien als Hinweise verwenden. Eine vollständige Analyse von Nx-Targets, Änderungen am Build der Anwendung, ein eigener Paketmanager und eine neue Freigabelogik gehören nicht dazu.

## Decisions

### 1. Ein öffentliches Paket mit einem Einstieg

Vorgeschlagener Ort im Arve-Repository ist `packages/arve-cli/`. Das [npm-Manifest](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) stellt über `bin` den Befehl `arve` bereit. Die bestehenden privaten Manifeste bleiben privat. `@arve/cli` ist der vorgeschlagene Name. Vor dem ersten öffentlichen Versand sind Namespace, Nutzungsbedingungen für den Code und Rechte an mitgelieferten Ressourcen zu klären.

| Bestandteil | Auslieferung |
| --- | --- |
| CLI und Projektmodell | Kompilierter Einstieg, Schema, Eingabeprüfung, Ressourcenverzeichnis mit Version und Prüfsummen |
| Kern und Portal | Parser, Seitentypen, Renderer, Host und benötigte Build-Werkzeuge. Wiederverwendbare Oberflächen vorbauen, Kundeninhalte und Referenzen erst projektbezogen einsetzen. |
| Studio | Node-Dienst, Oberfläche für den Vergleich und optional geladener Editor mit konsistenter Renderer-Version. Git erst bei gewähltem Adapter benötigen. |
| Dokumentation und Skills | Produktanleitung, Standardmarke, leere Struktur und überprüfte Markdown-Anleitungen mit ihren benötigten Verweisen |
| Bleibt bei der Entwicklung | Quelltests, Playwright, OpenSpec, Beispielsysteme, Website-Archiv, MCP-Paket, lokale Zustände und Kundendaten |

Eine gemeinsame Version hält Renderer, Freigabeprüfung und Quellenformat zusammen. Bei sechs separat veröffentlichten Paketen müssten Teams zusätzlich die Kompatibilität dieser Versionen prüfen. Die Modulgrenzen bleiben intern erhalten. Das Werkzeug startet ohne weiteren Checkout und ohne nachträgliche Installation. Erst `init` richtet das Projekt ein.

Arve löst seine eigenen Storybook-, React- und Vite-Werkzeuge relativ zum Paket auf und kapselt sie gegenüber der Kundenanwendung. Die **eigene** Bibliothek des Teams bleibt ein selbst gebautes oder bereits gehostetes Storybook. Das Paket braucht keine Peer-Abhängigkeit zu Angular, Nx oder der Storybook-Version der Bibliothek. Der Test mit einem echten `.tgz` entscheidet, ob diese Trennung bei der Installation und beim Build hält.

### 2. Installation als nachvollziehbare Änderung

`npx @arve/cli@latest init` dient dem ersten Aufruf. Das bewegliche Tag gilt nur für die Auswahl beim Einstieg. Die tatsächlich gestartete, im Plan angezeigte Version wird als exakte Entwicklungsabhängigkeit des ausgewählten Projekts eingetragen. Das Lockfile verwaltet der Paketmanager. Spätere Befehle verwenden die lokale Version. Erneutes `init` aktualisiert keine bestehende Installation.

Beispiel für den geplanten Einstieg in einem npm-Projekt. Nach der Einrichtung löst `npx` den Befehl `arve` aus der lokalen Abhängigkeit auf.

```sh
npx @arve/cli@latest init
npx arve dev
```

Die Redaktion und der statische Build haben eigene Voraussetzungen. Wer nur lesen möchte, kann nach dem zweiten Befehl die angezeigte Adresse öffnen.

Beispiel für einen interaktiven Durchlauf in einem Monorepo.

```text
Arve einrichten

Projekt             ./package.json
Vorhandenes System  Storybook unter libs/ui/.storybook gefunden
Vorschau            http://127.0.0.1:6006
System              Werkstatt   (werkstatt)
Handbuch            docs/werkstatt   · neu anlegen
Autoren-Skills      ins Projekt übernehmen
Redaktion           später einrichten

Änderungen prüfen
  Ergänzen   package.json, package-lock.json
  Anlegen    arve.config.ts, docs/werkstatt/, ausgewählte .agents/skills/
  Erhalten   libs/ui/.storybook/, nx.json, bestehende Stories

[Einrichten]  [Zurück]  [Abbrechen]
```

Die URL ist eine bestätigte Eingabe. Ein gefundener Konfigurationsordner garantiert weder einen Port noch einen laufenden Server. Die Vorschau ist aufklappbar bis zur einzelnen Datei. Die Bedienung funktioniert auch mit Nummerneingabe, ohne Farbe und ohne Maus. Nach Erfolg zeigt die CLI den nächsten passenden Startbefehl und gegebenenfalls den Hinweis, zuerst das eigene Storybook zu starten.

| Phase | Verhalten |
| --- | --- |
| Prüfen | Projektgrenze, Paketmanager, Lockfile, vorhandene Konfiguration und Schreibziele lesen. Keine fremden Skripte ausführen. Mehrdeutige Ziele auswählen lassen. |
| Auswählen | Bibliothek oder Handbuch oder beides, stabile Kennung, Titel, Quellen, Skills und optional Studio auswählen. Vorhandene Quellen zuerst validieren. |
| Planen | Normalisierte Eingaben und Quelldateistände festhalten. Neue, geänderte, unveränderte und blockierte Ziele getrennt anzeigen. |
| Bestätigen | `--dry-run` endet nach der Vorschau. Sonst ausdrücklich bestätigen. Vor dem Schreiben alle Zielstände erneut vergleichen. |
| Anwenden | Neue Dateien im Projektbereich vorbereiten, npm gezielt aufrufen und die fertige Konfiguration mit der lokalen CLI prüfen. Erfolgreiche Schritte vermerken. |
| Wiederanlauf | Bei einem Fehler nur eigene, seitdem unveränderte Änderungen zurücknehmen. Bei Unterbrechung einen unvollständigen Lauf erkennen. Bei konkurrierenden Änderungen stoppen und betroffene Pfade erklären. |

Ein Dateisystem und npm bieten keine gemeinsame Transaktion. Das Werkzeug hält vorübergehend geschützte Sicherungen der betroffenen Manifeste und Lockfiles getrennt vom Build. Es meldet verbleibende Änderungen an installierten Abhängigkeiten samt Wiederherstellungsweg. Kein Löschen eines fremden `node_modules`, kein Git-Reset. Ein abgelehnter Plan verändert keine Projektdateien. Ein Cache des aufrufenden `npx` liegt ausserhalb dieses Versprechens.

npm ist der erste automatisch verwaltete Weg. Bei eindeutigem npm-Workspace die Entwicklungsabhängigkeit im gewählten Paket und das richtige gemeinsame Lockfile berücksichtigen. Für andere Paketmanager bleibt die bewusste lokale Installation mit `init --no-install` möglich. Vorher die lokale Version prüfen. Keine konkurrierende Sperrdatei anlegen.

Zur Erkennung gehören das zuständige Manifest mit `packageManager`, Workspace-Grenzen, Lockfiles, `pnpm-workspace.yaml` und die Hinweise auf Yarn Plug’n’Play. Auch ein Projekt ohne `node_modules` kann vollständig eingerichtet sein. Für den manuellen Weg muss die CLI über den jeweiligen Paketmanager lokal ausführbar sein. Falls das scheitert, ist ein separates Arve-Projekt mit URL oder fertigem Storybook-Verzeichnis möglich. Keine stillen Änderungen an Registry, Auflösungsart, Altersgrenzen, Ausnahmen oder erlaubten Installationsskripten. Konfigurationsdateien mit Zugangsdaten bleiben aus der Ausgabe heraus.

### 3. Ein Projektmodell für Assistent und laufende Befehle

Die versionierte Datei `arve.config.ts` enthält einen statischen Standardexport. Für Version 1 genügt die Teilmenge aus Literalen, Objekten und Arrays. Ein Parser liest sie ohne Ausführung von Imports, Funktionen oder Ausdrücken. Der Verzicht auf beliebigen Konfigurationscode ermöglicht dieselbe sichere Vorschau beim Einrichten und in der CI.

```ts
export default {
  schemaVersion: 1,
  project: 'gestaltung',
  basePath: '/handbuch/',
  outDir: 'dist/arve',
  systems: [
    {
      id: 'werkstatt',
      title: 'Werkstatt',
      storybook: {
        id: 'ui',
        url: 'http://127.0.0.1:6006',
        start: 'aktionen-freigabe--docs',
      },
      content: 'docs/werkstatt',
      studio: 'off',
    },
  ],
}
```

- `--config <datei>` wählt die Konfiguration ausdrücklich. Sonst gilt ab dem Arbeitsordner die nächstgelegene `arve.config.ts` innerhalb der Projektgrenze. Für `init` ist der Arbeitsordner der Vorschlag. `--root <ordner>` legt das Projekt ausdrücklich fest. Mehrdeutige Manifeste erfordern eine Auswahl. Relative Projektpfade beziehen sich auf das Konfigurationsverzeichnis.
- `schemaVersion` ist unabhängig von der npm-Version. `project` bezeichnet den Arbeitsbereich. `systems` enthält mindestens ein System. Jedes braucht `id`, `title` und mindestens `content` oder `storybook`. Kennungen folgen den vorhandenen Regeln für System- und Referenznamen. Die Wahl von `studio` ist pro System `off`, `files` oder `git`. Voreinstellung ist `off`.
- `content` verweist auf den [Quellvertrag](../../../storybook/studio/format.md). Ein neues Handbuch beginnt mit Systemstart, fünf Kapitelrollen und `navigation.yaml` aus der vorhandenen Grundstruktur. Im bestehenden Handbuch bleiben Freigaben, IDs, Pfade, Kommentare, Medien und Skill-Bindungen erhalten.
- `storybook` hat eine stabile Referenzkennung und für die Entwicklung genau eine Quelle, `url` oder `dir` mit gebautem `index.json` und `iframe.html`. `start` bezeichnet optional einen echten Docs-Eintrag. Bei Ausfall einer Bibliothek bleiben die anderen Systeme erreichbar.
- Für Handbuch und Bibliothek desselben Systems entstehen zwei native Referenzen. Der Handbuch-Ref entspricht der System-ID, der Bibliotheks-Ref ist `storybook.id`. Alle tatsächlich verwendeten Ref-IDs sind projektweit eindeutig. Für eingebettete Beispiele bleibt `catalog.ref` die System-ID. Eine optionale `library`-Bindung definiert Index, geprüfte Version, erlaubte Parameter und bei Bedarf Bindungsdatei anhand des [bestehenden Katalogs](../../../storybook/scripts/catalog.mjs). Sie nutzt die zum jeweiligen Modus passende Bibliotheksadresse.
- `brandFile` bindet das vorhandene Markenformat für Portal und Studio ein. `basePath` hat als Standard `/`, `outDir` den Wert `dist/arve`. Unbekannte Schlüssel und überlappende Ein- und Ausgabeziele führen vor jeder Änderung zu einem Fehler. Auch aufgelöste Symlinks und noch nicht angelegte Ziele prüfen.

Die Kundendatei enthält keine Schlüssel, Konten oder absoluten Pfade der Redaktion. Produktressourcen bleiben schreibgeschützt im npm-Paket. Generierte Einstiege, temporäre Builds und Cache liegen projektbezogen ausserhalb von `node_modules`, Handbuch, Skill-Ordner und privatem Studio-Speicher. Der Build liest kein beiläufig gefundenes Nachbarprojekt.

### 4. Kleine Befehlsoberfläche

| Aufruf | Vertrag |
| --- | --- |
| `arve --help`, `arve <befehl> --help`, `arve --version` | Ohne Einrichtung nutzbar. Syntax, Voreinstellungen und Beispiele beziehungsweise genaue Paketversion. |
| `arve init` | Interaktive Einrichtung oder derselbe Plan aus Flags. Ein Durchlauf kann ein System hinzufügen. Bestehende Systeme erhalten. |
| `arve dev [--config <datei>] [--port <nr>]` | Lokales Portal mit nativer Composition, direktem Originalzugang und Aktualisierung lokaler Markdown- und YAML-Quellen. Ein bereits laufendes Storybook bleibt in der Verantwortung des Teams. |
| `arve studio [--config <datei>] [--settings <datei>]` | Private Dienstkonfiguration verwenden. Nur dafür ausgewählte, lokal zugeordnete Systeme laden. |
| `arve studio admin <aktion>` | Bestehende Verwaltungsfunktionen über den installierten Einstieg erreichen. `key`, `validate`, `init`, `check` und `export` behalten ihre bisherigen Argumente und Schutzregeln. |
| `arve build [--config <datei>] [--release <datei>]` | Freigegebene Eingaben prüfen und statische Leseansicht unter `outDir` erzeugen. Kein Upload und kein Start eines Redaktionsdienstes. |

`init` akzeptiert `--root`, `--system`, `--title`, `--content`, `--storybook-url` oder `--storybook-dir`, `--ref`, `--start`, `--studio off|files|git` und `--skills yes|no`. Ohne Dialog sind Systemkennung, Titel und mindestens eine Quelle Pflicht. Für die erste Projektkennung schlägt der Assistent die Systemkennung vor. Bei Erweiterungen bleibt die Projektkennung gleich. Skills und Studio sind standardmässig aus. Schreibende Redaktion erfordert eine zugeordnete Handbuchquelle.

`--ref` ist bei kombinierter Einrichtung eindeutig zu wählen. Bei einer alleinigen Bibliothek gilt die System-ID als Standard. Soll ein Handbuch später hinzukommen, braucht es eine weiterhin eindeutige Kennung. Bestehende Verweise werden nie still umbenannt.

```sh
# Vorschau für ein noch nicht eingerichtetes npm-Projekt
npx @arve/cli@0.9.0 init --non-interactive --dry-run \
  --system werkstatt --title Werkstatt --content docs/werkstatt \
  --ref ui --storybook-url http://127.0.0.1:6006 --start aktionen-freigabe--docs \
  --studio off --skills no
```

Für die Anwendung ersetzt `--yes` den Schalter `--dry-run`. Beide zusammen sind ungültig. Ohne Terminal gilt der nicht interaktive Modus. Er wartet nie auf eine Eingabe. Fehlende Pflichtwerte und Konflikte beenden den Aufruf. `--yes` ersetzt nur die letzte Bestätigung. `--no-install` setzt eine passende lokale Installation voraus. Ein Paketmanager kann vor dem ersten Aufruf von Arve selbst eine Bestätigung einholen.

Ergebnis und nächste Schritte stehen auf der Standardausgabe, Diagnosen auf der Fehlerausgabe. `0` bedeutet Erfolg einschliesslich leerem Plan, `2` fehlerhafte Eingaben oder fehlende Voraussetzungen, `1` einen gescheiterten Lauf und `130` einen bewussten Abbruch. Ein regulär beendeter Dienst gibt seine Ports und Sperren frei. Bei einem nicht verfügbaren Port den betroffenen Dienst nennen, ohne einen fremden Prozess zu beenden.

### 5. Dieselbe Bibliothek in drei Situationen

**Vorschau.** Für `dir` liefert Arve den geprüften Storybook-Ausgabeordner lokal unter einer eigenen Adresse aus. Bei `url` verwendet es die bestätigte Referenz. Für ein lokales Handbuch entsteht ein eigenständiges Docs-Storybook. Die ursprüngliche Bibliothek behält native Controls und Add-ons. Der Link zur Bibliothek führt direkt zur ausgewählten Story im Original und ist vom Zugang zum gemeinsamen Manager unterscheidbar. Ein gemeinsam nutzbares Theme wird nicht vorausgesetzt.

Die [Integrationsproben](compatibility.md) ergeben folgende Vorgaben für alle drei Betriebsarten.

- Für den Systemwechsel gilt die bestätigte Docs-ID `start`. Ohne Vorgabe zählt der erste nutzbare Eintrag, auch bei reinen Story-Katalogen. Ein bei der Einrichtung gegen einen vorhandenen Index geprüfter Start muss existieren. Entfällt er später, bleibt die laufende Ansicht mit Hinweis und erstem Eintrag benutzbar.
- Der Schlüssel für die Navigation besteht aus Referenz, Ansicht und lokaler ID. Ein gemeinsamer Server kann mehrere Bibliotheken unter eigenen Pfaden liefern. Benannte MDX-Seiten neben Autodocs bleiben einzeln auffindbar. Eine bereits komponierte Quelle liefert ihren eigenen Index. Zusätzliche Bibliotheken werden ausdrücklich gewählt.
- Die Indizes laden unabhängig. Das Portal priorisiert die angeforderte Bibliothek im Manager. Beim Wechsel zwischen bereits geladenen Vorschauen bleiben URL, Name, Sprungziel und Originalzugang synchron. Ein später eintreffendes Ergebnis darf die aktuelle Auswahl nicht ersetzen.
- Eine lesbare Indexdatei und die Einbettung der Vorschau sind getrennt zu prüfen. Bei blockierter Einbettung oder fehlenden Zusatzwerkzeugen ist der direkte Originalzugang wichtig. Für eine Story mit Parametern zählt der sichtbare Zustand des eingebetteten Beispiels nach Neuladen.

**Redaktion.** Der Assistent speichert nur die Wahl des Adapters. `arve studio` verwendet `--settings` oder `ARVE_STUDIO_CONFIG` für die private Dienstkonfiguration. Fehlt sie, erklärt die CLI die Einrichtung der Konten und Datenablage nach dem [bestehenden Verfahren](../../../storybook/studio/README.md). `arve studio admin key` gibt als bewusste Ausnahme den persönlichen Zugang einmalig im persönlichen Terminal aus. Ein Aufruf aus der CI, eine Umleitung oder eine Übernahme des Geheimnisses in Protokolle ist ausgeschlossen.

Zuordnung, Rollen und Verwaltungsart werden im Dienst geprüft. Die Projektdatei kann keine Dienstrechte erweitern. Ein gewöhnlicher Ordner erlaubt Vergleich, ein verwaltetes Ziel die geprüfte Übernahme, Git den konfigurierten Vorschlagsweg. Nur eine externe Referenz ergibt keinen Schreibzugriff. Die Einrichtung selbst erzeugt weder einen Branch noch einen Commit. Das Portal zeigt einen Einstieg in Studio nur bei passender Zuordnung und aktivierter privater Verbindung. Eingebettete Bibliotheken werden unter einem anderen Hostnamen als der Dienst bereitgestellt. Eine reine Porttrennung reicht dafür gemäss [Studio-Betrieb](../../../storybook/studio/README.md) nicht aus.

**Ausgabe.** Der Build erhält `--release` oder `ARVE_RELEASE_FILE` als getrennte, vom Betreiber kontrollierte Freigabeliste. Sie ordnet den System- und Referenzkennungen die zulässigen Eingaben zu. Sie kommt aus dem vertrauenswürdigen Freigabeprozess ausserhalb eines eingereichten Entwurfs. Dieser Vertrag bündelt die bisherigen getrennten Referenzen und Quellzuordnungen.

1. Für verbundene Bibliotheken nur explizit zugelassene, versionierte HTTPS-Ziele verwenden. Für generierte Handbücher die spätere freigegebene HTTPS-Adresse des jeweiligen Teilbaums angeben. Vorschauadressen werden nie als Ersatz übernommen.
2. Bei Studio verwaltet der bestehende [Export](../../../storybook/studio/betrieb.md) die Prüfung der Nachweise. Der Build erhält ausschliesslich den daraus erzeugten, eindeutig an System und Stand gebundenen Export. Für den eigenständigen Betrieb ohne Studio kann der Betreiber einen geprüften, unveränderlichen Bestand ohne Redaktionskopf bereitstellen. Ein aktiver Redaktionsstatus darf durch Umschalten der Betriebsart nicht umgangen werden.
3. Pfade und Prüfsummen gegen die erlaubten Stände prüfen. Ein im Quellordner selbst hinterlegter Freigabevermerk reicht nicht. Beim Bauen dieselbe geprüfte Kopie für Docs, Medien, Portal und Suchindex verwenden. Nur benötigte öffentliche Dateien ausgeben. Private Nachweise, Quellenarchive und der Dienst bleiben draussen.
4. Die Ausgabe in einem neuen Arbeitsverzeichnis unter Beachtung von `basePath` aufbauen. Erst nach vollständiger Prüfung das eigene Ziel ersetzen. Bei Fehlern bleibt die letzte funktionierende Ausgabe nutzbar. Fremde belegte Zielordner bleiben unverändert.

Die Freigabeliste enthält die Schemaversion, die Projektkennung und je freigegebenem System die Kennungen und Zieladressen seiner Referenzen. Bei eigenen Inhalten enthält sie zusätzlich die Art der Quelle (geprüfter Studio-Export oder zugelassener Ausgangsbestand), den Exportpfad und die Prüfsumme des vollständigen Quellbaums. Relative Exportpfade beziehen sich auf die Freigabeliste. Systeme ausserhalb der Liste werden nicht gebaut. Innerhalb eines gewählten Systems führen fehlende Zuordnungen oder Abweichungen zum Fehler. Die Liste ist eine Eingabe der vertrauenswürdigen Build-Umgebung. Eine Prüfsumme allein belegt keine fachliche Freigabe.

### 6. Release und Versionswechsel

- Die spätere Release-Vorbereitung gleicht die CLI-Version mit den vorhandenen Manifesten, Lockfiles und dem Changelog ab. Ein Manifest mit expliziter Dateiliste begrenzt das npm-Archiv. Tests installieren und prüfen genau die erzeugte Datei ausserhalb des Arve-Repositorys.
- Öffentliches Ziel ist die [npm-Registry für öffentliche Pakete](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/). Der manuell freigegebene Workflow verwendet für die CLI einen eigenen Schritt mit [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/). Erstregistrierung und Berechtigungen vorab klären. GitHub Release erhält Archiv und Prüfsumme. Veröffentlichung von MCP und Deployment der Website sind unabhängig davon.
- Ein Update ist ein bewusster Versionswechsel über den Paketmanager. Konfiguration, Fachtexte, Medien und kopierte Skills bleiben kundeneigene Dateien. Die CLI nennt inkompatible Schemaversionen und veränderte Skill-Fassungen. Für einen späteren Abgleich bleiben Herkunft und Version der übernommenen Skills nachvollziehbar. Automatische Migration und Update-Assistent folgen separat.

## Risks / Trade-offs

| Risiko | Gegenmassnahme |
| --- | --- |
| Paket funktioniert nur im Arve-Checkout | Archiv isoliert installieren, schreibgeschützte Paketdateien und zwei parallele Projekte testen. |
| Andere Versionen oder zusätzliches Nx-Plugin erzwingen Änderungen im Kundenprojekt | Bestehende Builder über URL oder Ausgabe nutzen. Vorher und nachher das eigenständige Storybook bauen und bedienen. |
| Zwei Bibliotheken liefern dieselben `services`-Pfade | Metadaten nur eindeutig zuordnen. Bei ungelöster Kollision die betroffene Erweiterung weglassen, beide Quellen nennen und das jeweilige Original verlinken. |
| Fehler bei Paketinstallation oder gleichzeitiges Speichern | Plan vor Übernahme prüfen, unveränderte eigene Schreibvorgänge zurücknehmen, verbleibende Arbeit offenlegen. |
| Update verändert den Renderer | Bestehende Nachweisprüfung und Sicherungswege aus Studio verwenden. Eine veraltete Freigabe niemals als aktuelle übernehmen. |

## Migration Plan

1. Die bestehenden Quellbefehle, das shadcn-Beispiel, die öffentliche Website und den getrennten MCP-Stand als Regressionstests erhalten. Das erste Paket in isolierten Testprojekten erproben.
2. Beim Wechsel aus der bisherigen Quellkopie dieselben IDs, Referenzen, URLs, Inhaltsordner und die vorhandene Marke übernehmen. Gegenüber dem alten Startweg einen getrennten Build vergleichen. Aufträge und Zugänge der Redaktion getrennt sichern.
3. Erst nach der [Abnahme](acceptance.md) eine öffentliche Version vorschlagen. Die Entscheidung zum Veröffentlichen gehört zum Release. Zur Rückkehr die letzte funktionierende Version und das passende Lockfile beziehungsweise den bisherigen Startweg verwenden. Eigene Inhalte, Skills und private Ablagen erhalten. Plain Storybook lässt sich jederzeit unabhängig starten.

## Entscheidungen für die Verteilung

- Am 28. Dezember 2026 hat der Auftraggeber den Namen `@arve/cli` und die MIT-Lizenz für eigenen Code, Handbuch und Anleitungen bestätigt. Eingebundene Drittinhalte behalten ihre Lizenztexte.
- Der lokale Stand wird auf `0.9.0` vorbereitet. Für die öffentliche Erstveröffentlichung sind die Rechte am npm-Scope und die [Zuordnung zum Herausgeber](../../../docs/releases.md#öffentliche-cli) beim Anbieter zu prüfen.

Commit, Push, Release und Veröffentlichung bleiben getrennte Schritte.
