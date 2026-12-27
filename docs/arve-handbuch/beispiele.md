---
title: Beispiele in Storybook prüfen
icon: example
summary: Vergleiche die dokumentierte Regel mit dem Verhalten einer interaktiven Story.
pageScope: global
pageType: guide
order: 20
keywords: Canvas Controls Actions Toolbar Eigenschaften Varianten Code kopieren JSX Show code ZIP
---

## Eine konkrete Frage prüfen

Soll eine Aktion während des Speicherns gesperrt sein? Öffne die Seite der Komponente und wähle darunter eine Story mit dem passenden Zustand.

1. Löse die Aktion einmal aus. Achte darauf, ob die Oberfläche den laufenden Vorgang anzeigt.
2. Versuche die Aktion erneut. Beobachte, ob eine zweite Ausführung möglich ist.
3. Prüfe mit der Tastatur, wohin der Fokus nach Abschluss wechselt.

## Ein Beispiel übernehmen

Wähle unter der passenden Variante **Code anzeigen**. Mit **Kopieren** erhältst du die React-Datei mit Imports und Bedienlogik. Öffnest du die Story einzeln, findest du den Quelltext im Reiter **Code**.

Die mitgelieferte Referenz bietet zusätzlich **Projekt (ZIP)**. Das Projekt enthält die Komponenten und Stile der Vorschau. Entpacke es, öffne den Ordner mit der `package.json` im Terminal und starte es mit `npm install` und `npm run dev`. Die Datei `src/Example.jsx` enthält das Beispiel.

Prüfe vor dem Einbau, ob die Komponenten und Importpfade zu deinem Projekt passen. Andere Storybooks bestimmen selbst, welchen Quelltext sie bereitstellen.

## Varianten vergleichen

Unter **Controls** kannst du Eigenschaften ändern, die das Team für diese Story freigegeben hat. Manche Beispiele lassen sich direkt im Inhalt bedienen.

In einer Story sind die Storybook-Werkzeuge sichtbar. Auf einer Dokumentationsseite erscheint die Leiste über dem Inhalt, wenn du **⋯ → Werkzeugleiste zeigen** wählst. Im selben Menü kannst du sie wieder ausblenden. Arve merkt sich die Wahl für diesen Tab.

**⋯ → In Storybook öffnen** zeigt die aktuelle Seite mit der Navigation aller verbundenen Bibliotheken. Fehlen dir Eigenschaften, ein Theme-Schalter oder andere Werkzeuge? **⋯ → Original öffnen** führt zur selben Seite im Storybook des Teams. Dort siehst du die Werkzeuge, die das Team für seine Bibliothek eingerichtet hat.

[Beobachtungen für die Überarbeitung festhalten](agenten.md)
