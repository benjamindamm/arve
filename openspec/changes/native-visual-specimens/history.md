# Woher die Darstellungen stammen

[Seiten](inventory.md) · [Komponenten](components.md) · [frühere Sitemap mit Einzelartefakten](../restore-handbook-presentations/sitemap.html#bewegung)

## Ergebnis

Der Umbau hat auf verschiedenen Wegen zu Verlusten geführt. Die Zählung der Textblöcke allein kann das nicht erklären. In der öffentlichen CMS-Antwort vom 13. Dezember 2026 bestehen 40 der 119 shadcn-Seiten ausschliesslich aus Textblöcken. Darunter ist «Farbe» mit eigener Darstellungsbindung. Dort kann trotz des Blockbestands eine Palette erscheinen. Umgekehrt garantiert ein gespeicherter SVG-Verweis keine Ausgabe.

| Git-Stand | Beleg | Konsequenz für die Zuordnung |
|---|---|---|
| `61e708a` | 116 shadcn-Seiten. Eigene Module unter `src/docs/page-reworks/`, darunter `page-type-edit.tsx`, `narrow-single-card.tsx`, `card-grid-4x4.tsx` und `seitenstruktur-und-navigation.tsx`. | Zehn damalige Kennungen fehlen bereits im nächsten untersuchten Stand. Nachfolger und frühere Namen sind im Layoutinventar verbunden. Auch drei verbliebene Weiterleitungen zum Ziel verfolgen. |
| `ead4c33` | 132 Seiten. Die allgemeine Route wählt unter anderem Leitfaden, Pilot oder Eintrag aus `page-reworks/registry.ts`. 48 Einträge. `layout-guide.tsx` leitet aus `guide-visual-*` die konkrete Darstellung ab. | Ein vorhandenes Modul war teils bereits übersteuert. Bei Seitenaufgaben und Anordnungsübersichten ist der ältere Vergleich eine Rückgewinnung aus November. Der Dezemberleitfaden allein wäre als Quelle unzureichend. |
| `ead4c33` | Komponentenroute Zeilen 46–49 und 66. `component-handbook.tsx` Zeilen 29–40 sucht Illustration und ergänzt Vergleiche. Button hat einen eigenen Zweig. Die Daten hängen auch an der Vertragsrevision. | 68 SVG-Dateien, vier Demo-IDs, 142 Vergleichsgruppen mit 425 Zellen. Eine Datei belegt einen Entwurf, ihre tatsächliche Sichtbarkeit hängt von Abschnitt, Vertrag und Route ab. |
| `611b895` und `0b5b6bb` | Je 132 Seiten, weiterhin 68 Seiten mit SVG-Pfad und 69 mit Paketblock. | Die Paketaufnahme allein beseitigte die SVG-Verweise nicht. |
| `0ceeb2f` | 118 Systemseiten. 14 frühere Systemseiten wechseln aus dem Bestand. Unter `src/docs/page-reworks/` entfallen gegenüber `0b5b6bb` 100 Dateien. Komponentenroute Zeilen 50 und 72 übergibt im kanonischen Zweig den ersten Paketblock als Beispiel. | Die frühere Ergänzung der Illustration und Vergleichsgruppen wird auf diesem Weg umgangen. Das erklärt den Verlust trotz fortbestehender Verweise. Ein zweiter Paketblock braucht eine explizite Abschnittszuordnung. |
| `0ceeb2f` | Allgemeine Route Zeilen 86–111. Sieben Seitenbindungen im Snapshot. Leitfäden für Layout und Datenvisualisierung werden zusätzlich über Marker erkannt. | Erhaltene Pfade einzeln prüfen. Ein gefundenes `pilot-scope` allein beweist keine Ausgabe des Projektpiloten. |
| `54ac285` → `301ef27` | 119 Seiten inklusive Laden und Fortschritt. Anschliessend redaktionelle Überarbeitung. | Die spätere Sprachänderung ist getrennt vom Routenwechsel zu prüfen. Die Zählung der geänderten Texte steht im [früheren Befund](../restore-handbook-presentations/sitemap.md). |
| Lokale Redaktion | 119 öffentliche ID-Slug-Paare passen exakt zum Systemteil des Inventars. Sieben Bindungen. Für Seite 16 öffentlich eine Studie plus 19 Texte, im untersuchten Entwurf vier externe Beispiele plus zwei Texte. | Veröffentlichungen und neuere Entwürfe getrennt sichern. Keine Rücksetzung auf einen ganzen alten Snapshot. |

## Wie sich der Befund prüfen lässt

Die frühere Sitemap liefert die Zuordnung von Pfaden, Vorgängern, Einzelartefakten und redaktionellen Prüfaufgaben. Für diesen Change wurden die Git-Snapshots erneut gelesen, die Schlüssel mit dem Seitenbestand abgeglichen, die Route und die betreffenden Renderer untersucht. Für jede Vergleichsgruppe wurden die Kennung und alle Zellbeschriftungen in der zugehörigen historischen Datendatei gesucht. Die Zeile verweist auf die Gruppendefinition. Alle 68 SHA-256-Werte aus der Sitemap stimmen mit den Dateien aus Git überein. Historische Demo-IDs betreffen Button, Checkbox, Input und Switch.

Die Daten liegen jeweils in `scripts/content/handbook-snapshot.json`, zunächst in `pages`, später in `systems[].pages` für den Systemschlüssel shadcn. Zur Nachprüfung im Repository eignen sich folgende rein lesende Befehle.

```sh
git show '61e708a:src/docs/page-reworks/page-types.tsx'
git show 'ead4c33:src/app/(docs)/systems/[system]/[...section]/page.tsx'
git show 'ead4c33:src/docs/page-reworks/bewegung.tsx'
git show 'ead4c33:src/docs/animation-showcase.json'
git show 'ead4c33:public/component-examples/accordion.svg' | sha256sum
git diff --stat 0b5b6bb 0ceeb2f -- src/docs/page-reworks
git diff ead4c33 0ceeb2f -- ':(literal)src/app/(docs)/systems/[system]/components/[component]/page.tsx'
git show 'ead4c33:src/docs/component-comparison-data.ts' | nl -ba
```

Die Spalte «Öffentlich» zählt nur die obersten Inhaltsblöcke und nennt explizite Seitenbindungen aus der öffentlichen Seiten-API. Sie erfasst weder kanonische Unterfelder noch aufgelöste Darstellungen. Die globale Gruppe folgt den verschobenen Schlüsseln der Sitemap. Für die neuen Diagrammaufgaben 49, 47, 51 und 52 fehlt ein jeweiliger eigener Visualmarker. Ein im Renderer definierter Zeichentyp ist kein Beleg seiner Nutzung auf diesen Seiten.

Dies ist eine Quellenanalyse. Es gab keinen erneuten historischen Browserdurchlauf aller Artefakte, keine vollständige Analyse privater Entwürfe und keine Freigabe der vorgeschlagenen Zuordnungen. Die frühere Sitemap enthält zeitgebundene Laufzeitbeobachtungen. Vor jeder Migration den aktuellen Stand neu erfassen.

## Prüfung des Planungsstands am 13. Dezember 2026

- OpenSpec meldet für `native-visual-specimens` vier vollständige Planungsartefakte. Die strenge Einzelvalidierung ist erfolgreich. Zehn Anforderungen, 20 Szenarien und 24 offene Aufgaben.
- Alle 133 Seitenkennungen der früheren Sitemap sind über die beiden Inventare erreichbar. Alle zehn bis Dezember entfallenen Novemberkennungen kommen in der Zuordnung vor. Lokale Markdown-Dateiziele und nachgestellte Leerzeichen geprüft.
- 142 eindeutige Gruppenschlüssel an den angegebenen historischen Quellzeilen und 425 nummerierte Zellen im ausgegebenen Verzeichnis geprüft. Die Zahl ist ein Prüfumfang und keine Sollzahl künftiger UI-Elemente.
- Die strenge Gesamtvalidierung meldet elf erfolgreiche und drei fehlerhafte Changes. Bereits bestehende Warnungen zur Länge von Anforderungen in `arve-product-ui`, `canonical-page-structure` und `page-contract-assets` bleiben offen.
