---
title: Von der Quelle zum Release
summary: Übernimm eine neue Contractrevision und prüfe die betroffene Komponentenseite.
pageScope: global
pageType: guide
authoringSkillMode: detached
order: 313
parent: operations.md
keywords: UI Contracts Export Import Bibliothek
---

## Den Lieferumfang prüfen

Wenn euer System [UI Contracts](../ui-contracts.md) verwendet, besorge den vollständigen Export zur gewünschten Revision. Prüfe in der Paketbeschreibung `manifest.json`, welche Bibliothek, Komponenten und Dateien dazugehören. Vergleiche die Prüfsummen mit dem gelieferten Stand.

## Erst ansehen, dann installieren

Die folgenden Befehle gelten für das Arve-Repository mit dem Importwerkzeug. Führe sie im Projektstamm aus und ersetze den Beispielpfad. Der erste Aufruf zeigt die geplante Änderung.

```sh
npm run contracts:import -- /pfad/zum/export
```

Kontrolliere die Kennungen und Änderungen. Erst der folgende Aufruf installiert das Paket und aktualisiert die Registrierung.

```sh
npm run contracts:import -- /pfad/zum/export --apply
```

## Die Seite bewusst umstellen

Im mitgelieferten Projekt liegen die versionierten Dateien unter `src/contracts/libraries/<bibliothek>/<revision>/`. Der Import allein verändert keine Handbuchseite.

1. Vergleiche die bisherige und die neue Regel. Bewahre die ältere Revision für bestehende Verweise auf.
2. Prüfe im Markdown-Kopf der betroffenen Seite die Angaben unter `contract`. Wähle Bibliothek, Komponente und die genaue Revision aus dem Paket.
3. Belasse bei jeder Implementierung die tatsächlich geprüfte Revision. Teste die Änderung mit der richtigen Paketversion, bevor du den Nachweis erneuerst.
4. Baue die Vorschau und öffne die Seite. Prüfe die verfügbaren Quelldateien und das Beispiel.

[Seitenfassung und Paketversion vergleichen](release-stand.md)
