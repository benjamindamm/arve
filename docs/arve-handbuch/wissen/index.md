---
title: Betrieb und Zusammenarbeit
icon: design
summary: Arve im Projekt einrichten, Storybook anbinden und Versionen prüfen.
pageScope: global
pageType: overview
parent: ../index.md
order: 200
authoringSkillMode: detached
---

## Das Portal starten

Für ein eigenes Projekt braucht ihr Node.js ab 22.18 und eine `package.json`. Startet die Einrichtung im Projektordner. Wählt ein Handbuch, ein vorhandenes Storybook oder beides.

```sh
npx arve-cli init
npx arve dev
```

Ist Arve schon eingerichtet, genügt der zweite Befehl. Die öffentliche Website ist eine Leseansicht. Im eigenen Projekt könnt ihr die Markdown-Dateien direkt bearbeiten. Für den Vergleich und die Freigabe im Browser könnt ihr [Studio](../freigabe.md) einrichten.

## Ein Handbuch einbinden

1. Öffnet die Bibliothek direkt im Browser. Prüft, ob die gewünschte Story und der Index unter `index.json` erreichbar sind.
2. Gebt im Assistenten die Storybook-Adresse einschliesslich Unterpfad an. Verwendet je Bibliothek eine eigene Kennung.
3. Öffnet dieselbe Story im Portal und über **In Storybook öffnen**. Prüft System, Variante und Direktlink. Fehlt die Vorschau, kontrolliert die Freigaben für Indexzugriff und Einbettung.

## Eigenes Logo verwenden

Tragt in `arve.config.ts` unter `brandFile` den Pfad zur Datei mit Firmenname und Logo ein. Portal und Studio verwenden dieselben Angaben. Ein kurzer Schriftzug für kleine Bildschirme und ein eigenes Browser-Icon sind optional. Die [Anleitung mit Beispieldatei](https://github.com/benjamindamm/arve/blob/main/storybook/README.md#firmenlogo-und-schriftzug-ersetzen) erklärt das Format.

## Plattformen und Versionen prüfen

| Was prüft ihr? | Was haltet ihr fest? |
| --- | --- |
| Regel | Geltungsbereich und freigegebene Seitenfassung |
| Beispiel | Bibliothek, Story-ID und getesteter Stand |
| Umsetzung | Paketversion und Plattform |
| Bedienung | Im Web etwa Tastatur und Fokus, in Apps Touch und Hilfsmittel |

Eine Textänderung aktualisiert keine Komponente. Prüft nach einer Migration die betroffenen Varianten erneut und bewahrt frühere Nachweise auf.

## UI Contracts

Optional beschreibt ein UI Contract das erwartete Verhalten maschinenlesbar. Eine Prüfung der Revision A gilt nur für diese Revision. Vergleicht bei Revision B die Anforderungen mit der tatsächlich verwendeten Paketversion.

### Eine Revision übernehmen

Prüft Bibliothek, Revision und Prüfsummen im gelieferten Paket. Im Arve-Repository zeigt der erste Befehl die Änderungen, der zweite übernimmt sie.

```sh
npm run contracts:import -- /pfad/zum/export
npm run contracts:import -- /pfad/zum/export --apply
```

Wählt danach im Markdown-Kopf unter `contract` die passende Bibliothek, Komponente und Revision. Bewahrt ältere Revisionen auf. Aktualisiert den Nachweis erst nach einem Test mit der betroffenen Paketversion.
