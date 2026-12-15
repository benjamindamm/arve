---
title: Storybook mit Arve verbinden
summary: Prüfe im Storybook-Index, welche Seiten und Beispiele verfügbar sind und wie Arve sie zuordnet.
pageScope: global
pageType: guide
authoringSkillMode: detached
order: 312
parent: operations.md
keywords: Composition Referenz Story-ID index.json
---

## Ein Handbuch einbinden

1. Öffne das Storybook deines Teams direkt. Prüfe, ob die gewünschte Dokumentation und ihre Stories dort funktionieren.
2. Öffne die Datei `index.json` unter der Basisadresse dieses Storybooks. Liegt es unter einem Unterpfad, behalte ihn bei.
3. Trage die Bibliothek für die passende Umgebung in `storybook/host/references.mjs` ein. Wähle eine stabile Referenzkennung, einen Anzeigenamen und die Basisadresse. Für die Startseite des Hosts kannst du zusätzlich die lokale Docs-ID angeben.
4. Baue den Host und das Portal neu. Prüfe, ob der Browser den Index von der Portaladresse aus lesen und die Vorschau einbetten darf.

## Eine Story wiederfinden

Der folgende Ausschnitt zeigt eine fiktive Story. Der Titel gliedert die Navigation, der Name bezeichnet das Beispiel. Die ID identifiziert es innerhalb der Bibliothek.

```json
{
  "id": "komponenten-button--speichern",
  "type": "story",
  "title": "Komponenten/Button",
  "name": "Speichern"
}
```

Zwei Bibliotheken können dieselbe Story-ID verwenden. Öffne das Beispiel in beiden Systemen. Kontrolliere Systemname, Inhalt und Adresse. Lade den Direktlink neu und öffne danach die native Ansicht über **⋯ → In Storybook öffnen**.

## Was liest ein Agent?

Für die Seitenstruktur genügt der Index. Für eine Regel braucht der Agent die zugehörige Dokumentation. Gib ihm bei Repository-Zugriff die Markdown-Datei und die zu prüfende Git-Revision. Halte bei externen Bibliotheken die tatsächlich erreichbare Quelle fest.

Eine angezeigte Story belegt noch keine geprüfte Paketversion. Vergleiche die [Quellen und Revisionen](referenz-pflegen.md) und benenne fehlende Nachweise.
