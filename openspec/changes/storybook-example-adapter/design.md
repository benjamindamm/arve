# Bestehende Storybooks als konforme Beispielpakete

## Context

Die Basis-OpenSpec (`add-design-system-modules`) definiert externe Beispielpakete: deklaratives Manifest (Formatversion 1) mit gepinnten `renderUrl`s, Begrenzungen für Props, isolierter Browser-Host auf getrennter Origin und das Nachrichtenprotokoll `arve-extension` (`ready` ohne `instanceId`, `init` mit Props, `height`, beidseitige Ziel-Origin-Regel). Fall C der Basis nennt den Storybook-Pfad bereits als Werkzeuging-Idee.

Beobachtung aus dem Zielumfeld: Angular-Komponenten werden als npm-Pakete released; Storybook wird gebaut und statisch bereitgestellt. Storybook spricht ein eigenes PostMessage-Protokoll und bietet keine stabile Fremd-Einbettungsschnittstelle über Hauptversionen hinweg.

## Goals / Non-Goals

Ziel: Ein bestehendes Storybook wird ohne Arve-Build und ohne eigene Beispiel-App zur Beispiel-Origin; kuratierte Stories werden zu Manifest-Einträgen; Autoren sehen echte Komponenten mit begrenzten Props.

Nicht Ziel: Storybook forken oder ersetzen, die Arve-Laufzeit erweitern, beliebige Storybook-Seiten einbetten, automatische Deployments oder CMS-Uploads, eine zweite Protokollwelt.

## Decisions

### 1. Das Addon ist ein Generator, kein Runtime-Bestandteil

Das Addon erzeugt zwei Artefakte im statischen Storybook-Build: eine Protokoll-Adapter-Seite und ein Manifest (bzw. Manifest-Fragment). Es läuft nicht in Arve und schreibt nicht ins CMS. Die Intake- und Bindungswege der Basis bleiben unverändert.

### 2. Protokoll-Adapter-Seite derselben Origin

Die Adapter-Seite liegt im selben statischen Build wie die Stories (gleiche Origin, versionierter Pfad). Sie bettet die gewählte Story als verschachtelten iframe ein, misst die Höhe same-origin (ResizeObserver) und spricht gegenüber Arve `arve-extension` konform: `ready`, `init` mit Props, `height`, beidseitige Ziel-Origin-Regel. Die Story-iframe-Adresse je Storybook-Hauptversion ist der einzige gekoppelte Bestandteil und wird zentral im Adapter gepflegt.

### 3. Kuratierung und Args→Props

Eine Curation-Konfiguration im Monorepo benennt die zu veröffentlichenden Stories, stabile Eintrags-IDs, Titel, Beschreibungen und optional ein begrenztes Props-Schema aus ausgewählten Story-Args (String, Zahl, Boolean, Enum, begrenzte Objekte/Listen gemäss Basis). Kuratierte Varianten ohne Props sind der Standard; freie Props nur, wo sie dokumentationsgerecht sind. Args ausserhalb des Schemas werden nicht angeboten.

### 4. Manifest-Generierung

Ein CI-fähiger Befehl erzeugt `manifest.json` nach Basis-Formatversion 1: Einträge mit `renderUrl` auf die Adapter-Seite der gepinnten Storybook-Version, `library {name, version}` der gezeigten Bibliothek, `framework` der Storybook-/Framework-Version. Die Paketversion wird an die Bibliotheks- bzw. Storybook-Release-Version gekoppelt; Verzeichnisstruktur und unveränderliche Hosting-Pfade folgen der Basis.

### 5. Versionsmatrix und Fehlerverhalten

Der Adapter deklariert unterstützte Storybook-Hauptversionen in einer Versionsmatrix (vor Umsetzung festzulegen). Fehlt eine kompatible Adapterversion, ist eine Story-ID instabil oder fehlt die Story selbst, zeigt Arve die gespeicherte Alternative; kein stiller Fallback auf eine andere Version. Die Adapterversion ist in Manifest bzw. Paketversion nachvollziehbar.

### 6. Sicherheitsgrenzen bleiben die der Basis

Die Adapter-Seite ist mit den Stories same-origin und damit deren Vertrauensdomäne; sie bleibt von CMS und Portal getrennt. Es gelten unverändert: getrennte Origin, Sandbox `allow-scripts allow-same-origin`, ohne Popups, Top-Level-Navigation und Downloads, `frame-ancestors`, keine CMS-Credentials, keine beliebigen URLs aus Autorendaten, `referrerpolicy="origin"` für die Ziel-Origin-Erkennung.

## Risks / Trade-offs

| Risiko | Gegenmassnahme / Grenze |
| --- | --- |
| Storybook-Interna driften zwischen Hauptversionen | Versionsmatrix, gepflegter Adapter je Hauptversion, fehlende Version zeigt die Alternative |
| Verschachtelter iframe kostet Performance | Nur kuratierte Stories, Lazy Loading der Story im Adapter |
| Args-Semantik unterscheidet sich je Framework/Story | Curation prüft die Abbildung; unbekannte Args werden nicht angeboten |
| Story-IDs ändern sich im Monorepo | Stabile Eintrags-IDs im Manifest; Curation prüft Auflösbarkeit, sonst Ablehnung |
| Storybook-Deployment wird ohne Arve-Bezug ersetzt | Aufbewahrungsregeln der Basis: referenzierte Versionen bleiben verfügbar |

## Migration Plan

Keine Arve-Migration. Pilot in einem Monorepo mit Angular-Bibliothek und Storybook: Curation definieren, Adapter bauen, Manifest erzeugen, statisch hosten, über die Basis-Intake aufnehmen und ein Beispiel binden. Danach Versionsmatrix und Autoren-Anleitung der Basis ergänzen.

## Open Questions

- Unterstützte Storybook-Hauptversionen (Versionsmatrix).
- Ablageformat der Curation-Konfiguration und Umgang mit Story-ID-Änderungen.
- Wie die Adapter-Seite in den Build kommt (Preset, `staticDirs` oder Copy-Schritt) je Storybook- und Builder-Version.
- Höhenmessung bei Stories mit eigenen Overlays oder Scrollcontainern.
- Ob das Manifest zusätzlich zur Bibliothek die Storybook-Version führen soll.
