# Einzelprüfung · Abstände und Grössen

Seite 4 · [Vergleich](http://127.0.0.1:3010/redaktion/aenderungen/4) · Stand 13. Dezember 2026. Der Entwurf wartet auf Abnahme. Veröffentlichung und Seed bleiben unverändert.

## Formularvergleich im aktuellen Entwurf

`4a47579:src/docs/page-reworks/abstaende.tsx` und `4a47579:src/docs/spacing-showcase.json` belegen den Vergleich vom 23. November. Das gleiche Formular erschien zweimal mit je zwei Abschnitten und je zwei Angaben. Am 24. November ersetzte `4b404a6` die Gegenüberstellung durch eine umschaltbare Ansicht. Die Massmarkierungen stammen aus dieser zweiten Fassung.

Die native Schablone `spacingRelations` zeigt alle Varianten gleichzeitig, bei wenig Platz untereinander. Der Entwurf nutzt die ursprünglichen Felder Name, Referenz, E-Mail-Adresse und Kontaktweg. Die drei beschrifteten Messzonen zeigen den Abstand innerhalb einer Angabe, zwischen Angaben und zwischen Abschnitten. Bei 16 px pro rem ergeben sich 8/16/32 px gegenüber 16/16/16 px. Die Feldformen sind statisch. `spacingInset` zeigt ebenfalls alle Varianten direkt. Zahlen, Texte und Varianten kommen aus der jeweiligen Seite. Das bestehende Schema bleibt unverändert.

## Erste Übertragung aus Git vor dem Formularvergleich

Quellen sind `ead4c33:src/docs/page-reworks/abstaende.tsx`, `ead4c33:src/docs/spacing-showcase.json` und der veröffentlichte Text. Die neun Stufen und ihre Anwendungen sind lokale Studienwerte. Zuordnungen für bisher unbeschriftete Skalenstufen sind Vorschläge.

| Frühere Aufgabe | Entwurf |
|---|---|
| Gleicher Inhalt mit erkennbaren Gruppen oder überall 16 px | `spacingRelations` mit 8/16/32 px, 16/16/16 px und kompakt 8/12/24 px, kurzer und langer Hilfe und einblendbaren Abständen |
| Weissraum und gemeinsame Kanten | Direkt in der ausgerichteten Gruppierung ohne innere Trennlinien. Die beiden früheren Miniaturen sind zusammengeführt, die zusätzliche Angabe zu Produktneuigkeiten entfällt. |
| Innenraum und Abstand zur Nachbarfläche | `spacingInset` mit 24, 8 und 48 px bei konstanten 32 px dazwischen. Alle Varianten zeigen dieselben zwei Texte. |
| Skala und technische Einordnung | Vorhandene `spacingScale` mit neun Stufen. Inhalt verdichtet, Ausnahme von 10 px am Input und Quellen beibehalten. |
| Zwei separate Zielaktionen | `dev.arve.shadcn-targets@1.0.0` zeigt zwei originale Buttons. Plus und Minus ändern eine Anzahl. Die frühere Studie zählte beide Aktivierungen zusammen. |

## Betrieb

Für bestehende Instanzen zuerst `npm run db:spacing-comparisons` und anschliessend `npm run db:spacing-comparisons -- --apply`. Die [Migration](../../../scripts/migrations/20261213-spacing-comparisons.sql) legt zwölf zusätzliche Tabellen für Seiten, Versionen und Zeilen an. Bei expliziter Modulkonfiguration `arve.spacing-comparisons@1.0.0` aktivieren. Das [Beispiel](../../../examples/shadcn-examples/registry/spacing/main.jsx) mit `npm --prefix examples/shadcn-examples run build:spacing` erstellen und das zugehörige Manifest mit dem Paket bereitstellen. Rückweg über die vorherige Fassung im CMS. Tabellen und Abhängigkeiten für die Historie belassen.

## Prüfung der ersten Übertragung

Isolierter Probelauf und Wiederholung der Migration. Speicherung und Browserprüfung mit shadcn und Bootstrap bei 320 und 1024 px. Abstände, Hilfetextwechsel und gleichbleibenden Zwischenraum gemessen. Im Paket 44 × 44 px, 20 px Zeichen, 8 px Abstand sowie Aktivierung mit Enter und Leertaste geprüft. In BrowserNeo die Gruppierung umgeschaltet und beide Spalten, Skala und eingebettete Bedienflächen kontrolliert. Keine Screenreader-Abnahme. Offene redaktionelle Entscheidung zu den zusammengeführten Miniaturen und dem gekürzten Text.

## Prüfung des Formularvergleichs

Produktionsbuild und drei Tests in `src/docs/spacing-comparison.test.ts` bestanden. In einer isolierten Arve-Instanz wurden shadcn und Bootstrap bei 1024, 587 und 320 px geprüft. Die gemessenen Lücken betrugen 8/16/32 px und 16/16/16 px. Die Bootstrap-Gegenprobe übernahm den abweichenden Abschnittsabstand von 40 px. Beide Formulare standen bei 587 und 1024 px nebeneinander und bei 320 px untereinander. Beide Schablonen zeigten alle Varianten ohne Ansichtsumschalter und ohne seitlichen Überlauf.
