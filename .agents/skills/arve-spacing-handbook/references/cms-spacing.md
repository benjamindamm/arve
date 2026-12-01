# Abstände in Arve zeigen

Zwei allgemeine CMS-Blöcke zeigen Werte und ihren Einsatz. Sie sind unabhängig
von einer Komponentenbibliothek. Inhalte und Werte aus dem Zielsystem wählen.

## `spacingScale`: verfügbare Stufen

Unter `steps` pro Stufe `name`, `valueRem`, optional `token` und `usage` eintragen.
`title`, `description` und `source` ordnen die Skala ein. Die Balken verwenden
die eingegebenen rem-Werte, keine automatisch verkleinerte Darstellung. Sehr
breite Skalen sind innerhalb der Probe seitlich scrollbar. Die Root-Schrift ist
die Bezugsgrösse; weder 4-px-Basis noch feste Pixelwerte werden vorausgesetzt.
Der Baustein zeigt Web-Abstände. Native pt-/dp-Werte benötigen ihren eigenen
Bezug und dürfen nicht stillschweigend als rem ausgegeben werden.

## `spacingExample`: Beziehungen am selben Inhalt

| Feld | Sichtbare Beziehung |
| --- | --- |
| `paddingRem` | Inhalt zum gestrichelt markierten Flächenrand |
| `labelGapRem` | Beschriftung zum zugehörigen Wert |
| `helpGapRem` | Wert zur unmittelbar zugehörigen Hilfe |
| `groupGapRem` | Vollständige Feldgruppe zur nächsten Feldgruppe |
| `outerGapRem` | Gemeinsame Fläche zum benachbarten Bereich |
| `groups` | Mindestens zwei Beispiele mit `label`, `value`, optional `help` |

Titel, gemeinsame Erklärung und Herkunft über `title`, `description`, `source`
pflegen. Der markierte Innenraum, der Weissraum zwischen Gruppen und der Abstand
zum Umfeld haben unterschiedliche Aufgaben, auch wenn Werte übereinstimmen.
An realen Beziehungen erklären, warum eine Stufe passt; keine universelle
Verdoppelungsregel daraus machen.

Die Anordnung ist eine statische Feldskizze. Sie belegt Abstände im Handbuch,
keine funktionierenden Inputs, aktive Zielflächen oder ein vollständiges Layout.
Ihre Binnenflächen sind Illustrationsmittel und keine neuen Farbrollen. Bei
grossen Werten bleibt die Probe lokal scrollbar; Werte nicht stillschweigend
verkleinern, damit sie auf den Bildschirm passen.

Für einen aussagekräftigen Vergleich denselben Inhalt in zwei Blöcken mit
bewusst geänderten Beziehungen zeigen, wenn diese Alternative zum Auftrag passt.
Nicht jede Stufe benötigt ein eigenes Szenario. Fehlende Werte bleiben im
Bestandsmodus offen; keine Zahlen zur Vervollständigung des Diagramms erfinden.

Bei der Gegenprobe überprüfen: passen Skala und gewählte Anwendungswerte? Bleibt
die Hilfe ihrem Feld zugeordnet, wenn sie länger wird? Wird die Gruppenpause
erst nach der gesamten gewachsenen Gruppe gebildet? Kann man Innen- und
Aussenraum auch mobil unterscheiden? Textregeln und Werte nicht zusätzlich
komplett wiederholen; lokale Grenzen direkt beim betroffenen Fall angeben.
Skala und Anwendungsproben enthalten aufgelöste Werte. Eine Änderung der Skala
aktualisiert die Anordnungen nicht automatisch; deren Zuordnung mitprüfen.
