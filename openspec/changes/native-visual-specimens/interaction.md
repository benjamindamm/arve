# Interaktion · Seite 70

Die veröffentlichte Fassung enthielt bei der Bestandsaufnahme elf Textblöcke. In `ead4c33` ergänzte `src/docs/page-reworks/interaktion.tsx` die Texte um acht Übungen. Der Entwurf bündelt sie in sechs Einträgen von `dev.arve.shadcn-interaction@1.1.0`.

| Früher | Eintrag | Prüffrage |
| --- | --- | --- |
| recognition | recognition | Sind Link, Eingabe und Aktion vor dem ersten Hover erkennbar? |
| states | states | Wie unterscheiden sich Ruhe, Hover, Fokus und Drücken bei Button und Link? |
| ring und flying | focus | Wie hebt sich der Ring auf Hell und Dunkel ab? Bleiben markierte Ordner beim Weitertabben erkennbar? Wie wirkt der zusätzliche bewegte Rahmen? |
| choice und focus | period | Führen beide Links zum selben Ziel? Bleibt der gewählte Zeitraum nach Tab erhalten? |
| availability | availability | Ist der Grund für die Sperre sichtbar und eine zweite Bestätigung ausgeschlossen? |
| close | rename | Was geschieht mit Eingabe und Fokus bei Abbruch und Übernahme? |

Die fachlichen Regeln, Tastaturhinweise, Alternativtexte und Quellen liegen in CMS-Feldern. Die Übungen verwenden die gebundene Registry und lokale Zustände im Beispielcontainer. Die vier eingefrorenen Zustände und die beiden Ringmuster zeigen die gleichen Elemente wie die Übungen und sind aus der Tabfolge genommen. Der zusätzliche Rahmen und die Kontur sind lokale Beispiele. Es entstand keine neue native Schablone. Eine allgemeine Gegenüberstellung von Zuständen bleibt im Katalog Z offen.

## Nachprüfung

Mit `npm --prefix examples/shadcn-examples run build:interaction` bauen. Im laufenden Beispielcontainer prüft `examples/shadcn-examples/registry/interaction/check.cjs` mit Playwright und Chromium die Breiten 290, 532 und 780 px. `EXAMPLE_ORIGIN` und `CHROMIUM_PATH` können den Beispielserver und Browser festlegen.

Alle drei Durchläufe bestanden. Geprüft wurden unter anderem horizontale Überbreite, Auswahl nach Tab, Zurücksetzen, reduzierte Bewegung, Eingabe und Fokus im Dialog, Escape, Abbrechen, Übernehmen und die Sperre nach Bestätigung. Die Prüfung umfasst keine Screenreader-Abnahme. Redaktionelle Abnahme und Veröffentlichung bleiben getrennte Schritte.

Für die erste Fassung mit Paket 1.0.0 galt folgender Prüfstand. In einer getrennten Arve-Instanz mit frischem shadcn-Seed liess sich der Entwurf speichern. Die Vergleichsansicht zeigte alle sechs Einbettungen mit 547 px Inhaltsbreite und jeweils passender Höhe im Ausgangszustand.

Version 1.1.0 zeigt Button und Textlink gleichzeitig in allen vier Zuständen. Die Fokusübung verwendet drei unabhängige Ordnermarkierungen. Der zusätzliche Rahmen folgt dem Tastaturfokus automatisch. Die Ansicht braucht keine Umschalter.
