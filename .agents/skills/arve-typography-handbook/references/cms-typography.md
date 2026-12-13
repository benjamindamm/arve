# Typografieproben in Arve

`typographySpecimen` ist ein allgemeiner CMS-Block, keine shadcn-Vorlage.
Beispieltexte, Schriften und Rezepte stammen aus dem ausdrücklich gewählten System.

- `title`, optional `description` und `source`: Fragestellung, gemeinsame Geltung
  und Herkunft knapp einordnen; nicht unter jeder Probe wiederholen.
- `fontFamily`: angeforderter Schrift-/Fallback-Stack, etwa `system-ui, sans-serif`.
  Verwendet vorhandene Projekt- oder Systemschriften, lädt keine Schriftdatei.
- `mode`: `comparison` für Rollen/Schnitte nebeneinander im Vergleich;
  `composition` für deren Zusammenspiel im selben Textaufbau.
- `gapRem`: Abstand zwischen Texten im Zusammenspiel. Ein Beispielwert, kein
  automatisch systemweit geltender Absatzabstand.
- `samples`: pro Text `role`, `sample`, `sizeRem`, `lineHeight` als Faktor,
  `weight`, `letterSpacingEm`; optional `italic`, `maxWidthCh` und `usage`.

Der Block zeigt feste Rezeptwerte; er führt keine responsive Framework-Regel aus. Gehört eine solche Regel zur Anwendung, eine passende zusätzliche Live-Probe oder einen ausdrücklich abgegrenzten Vergleich verwenden. Die Endgrösse allein ist kein Nachweis für das Verhalten bei wenig Platz.

Alle Masse haben eine benannte Einheit. `rem` bezieht sich auf die Root-Schrift,
`em` bei Laufweite auf die jeweilige Textgrösse, `ch` auf deren Zeichenmetrik.
Keine fixe Pixelumrechnung ohne benannte Root-Annahme behaupten.
Der Baustein zeigt relative Web-Rezepte. Native pt-/dp-Werte nicht stillschweigend
in rem übertragen; deren Bezug getrennt dokumentieren oder eine ausdrückliche
Umrechnungsentscheidung einholen.

Bei einem Schnittvergleich möglichst denselben Text bei gleicher Grösse
verwenden, damit die Wirkung des Gewichts oder der Kursivanforderung erkennbar
bleibt. Zeige nur belegte oder ausdrücklich delegierte Rezepte. Nicht zusätzliche
Schnitte erfinden, nur weil das CMS sie als CSS-Anforderung darstellen kann.
Die Probe vermeidet synthetische Schnitte, bestätigt aber weder geladene Dateien
noch die tatsächlich für jedes Zeichen genutzte Schrift. Nötige Projektressourcen
und offene Schriftprüfungen gesondert benennen.

Für den Zusammenhang passende Rollen mit echten Beispieltexten kombinieren.
Die Rezepte sind unter dem sichtbaren Zusammenhang aufklappbar; im Rollenvergleich
stehen sie direkt bei der jeweiligen Probe. MCP liefert sie vollständig.
Der Renderer verwendet dabei Absätze: ein visueller Titel legt nicht die spätere
HTML-Überschriftenebene fest. Rolle, Rezept und Semantik bleiben unterscheidbar.

Prüfe die fertige Seite: Sind Unterschiede sichtbar statt nur beschrieben? Kann
man eine Rolle auswählen und ihre Werte finden? Wächst ein längerer Text auf
schmaler Fläche, ohne abgeschnitten oder verkleinert zu werden? Herkunft und
gemeinsame Grenzen einmal zugänglich halten; keine zweite Rezeptliste als Prosa.
Ein Import- oder Rendernachweis ist keine allgemeine Lesbarkeitsfreigabe.
Die Rezepte enthalten aufgelöste Werte, keine automatische Tokenverknüpfung.
Bei Änderungen wiederverwendete Rollen und ihre Beispiele bewusst abgleichen.

## Originalschrift und Hervorhebungen zeigen

Prüfe im Browser, ob die angeforderte Familie und der gewählte Schnitt im Beispiel
geladen sind. Fehlt die Schrift im Portal, nutze ein Beispiel mit eigener
Schriftladung oder eine aus den belegten Schriftdateien erzeugte Abbildung mit
Textalternative. Eine Probe mit Ersatzschrift kann Grössenverhältnisse erklären.
Kennzeichne sie direkt als solche.

Der native Probenblock formatiert jeweils den ganzen Beispieltext. Für einzelne
fette, kursive oder unterstrichene Wörter verwende formatierbaren Text oder ein
Live-Beispiel. Prüfe in der Ausgabe, ob Formatierung und Schrift tatsächlich zur
belegten Anwendung passen. Zeige Hover und Tastaturfokus im bedienbaren Beispiel
oder als beschriftete Zustände. [Inventar und Proben](inventory-and-specimens.md)

## Neutrale Vergleiche

Verwende für Schnitte, Breiten und gleichwertige Varianten eine neutral beschriftete Probe. Der Do-/Don’t-Block eignet sich für eine ausdrücklich begründete Empfehlung. Kleine HTML-Proben können Originalschriften zeigen und bei schmalem Platz umbrechen. Beschränke sie auf den sichtbaren Vergleich und hinterlege eine Textalternative.
