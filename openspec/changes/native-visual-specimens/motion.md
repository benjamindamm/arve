# Pilot · Animation unter /grundlagen/bewegung

[Historische Einzelbelege](../restore-handbook-presentations/sitemap.html#bewegung) · [Aktuelles Beispielpaket](../../../examples/motion-lab/README.md) · [Vergleich der lokalen Redaktion](http://127.0.0.1:3010/redaktion/aenderungen/16)

**Stand am 13. Dezember 2026** · Die Veröffentlichung enthält eine Einzelstudie. Im Entwurf sind Rollen, Dauer, Kurven und Kontaktdetails vier `extensionExample`-Blöcke. Die ersten drei werden vom Paket `dev.arve.motion-lab@1.0.0` geliefert. Seine konfigurierbaren Daten machen die Darstellung übertragbar. Die Ausführung erfolgt heute im externen Frame. Der Pilot wäre erst abgeschlossen, wenn die drei Schemata ohne diesen Host in Arve laufen.

| Historische Aufgabe | Heutige Entsprechung | Ziel und Abnahme |
|---|---|---|
| Auslöser, Vorher, Nachher und Bedeutung der sechs Rollen | `roles` | Z · Bedienreaktion, Zustandswechsel, Bestätigung, Verarbeitung, Orientierung und Zusammenhang sowie Aufmerksamkeit durchgehen. Reduzierte Alternative pro Rolle sichtbar. |
| Gleicher Weg und Verlauf bei 150, 300 und 600 ms | `duration` | M · drei parallele Spuren mit gemeinsamer Uhr. Gleiche Start- und Zielmarken. Nach 300 ms sind zwei am Ziel. |
| Gleichmässig, abbremsend und sanft startend und endend bei je 600 ms | `curves` | M · Kurvenbild und bewegte Position aus demselben Verlauf ableiten. Beschriftete Kontrollpunkte nachvollziehbar. Alle erreichen gleichzeitig das Ziel. |
| Details mit langer und kurzer Fassung sowie Bewegung aus und an | `dev.arve.shadcn-contact` | Paket · echte Komponenten, Öffnen und Schliessen, Fokus, langer Inhalt, reduzierter Modus. Gleiches lesbares Ergebnis. |
| Frühere Einzelstudie mit Standbildern und Rezept | In der Veröffentlichung, im Entwurf verkürzt | Offen · Wer einzelne Phasen nachlesen will, braucht gegebenenfalls Standbilder oder eine Zeitleiste. Erst nach expliziter Entscheidung ersetzen, als Vertiefung erhalten oder weglassen. |
| Rezept, Quellen, Geltungsbereich und frühere Studie | Historisch aufklappbare Vertiefungen | Vorhandene Text- und Detailblöcke prüfen. Studienwerte klar als Beispiele kennzeichnen. Keine automatische Übernahme alter Texte. |

**Belege in Git** · `ead4c33:src/docs/page-reworks/bewegung.tsx` Zeilen 20–64 für Wiedergabe und Vergleich, ab 65 für Rollen, Kontakt und Archiv. Dazu `animation-roles.tsx`, `animation-semantics.json` und `animation-showcase.json` im selben Stand unter `src/docs/`. Die Dauerprobe verwendet dort cubic-bezier(0.2, 0, 0, 1). Die Verlaufprobe ergänzt linear und cubic-bezier(0.4, 0, 0.2, 1). Zeitlupe spielt mit einem Viertel der Geschwindigkeit. Diese Werte sind historische Studiendaten.

## Redaktioneller Durchstich

1. Den letzten Entwurf sichern. Für jede externe Probe Eintragskennung, Props, Reihenfolge, Quelle, Abschnitt und lesbare Erklärung erfassen. Die vorhandenen Datensätze item01 bis item10 anhand ihrer tatsächlichen Belegung in stabile Zeilen überführen. Fehlende oder unklare Werte melden.
2. Für Z pro Rolle Auslöser, Ausgang, Ergebnis, Bedeutung und reduzierte Darstellung erfassen. Für M Modus, gemeinsame Parameter und zwei bis zehn beschriftete Zeilen vorschlagen. Diese Grenze entspricht dem aktuellen Paket und ist vor Übernahme als allgemeine Grenze zu prüfen.
3. Zeitwerte müssen endlich und positiv sein. Für kubische Kurven vier endliche Werte und beide x-Koordinaten im Bereich 0 bis 1 verlangen. Im Dauermodus nur Zeiten, im Kurvenmodus nur Verläufe variieren. Identische Verläufe oder Zeiten ohne Unterschied als ungeeigneten Vergleich melden.
4. Wiedergabe nur auf Wunsch. Start, Pause, Weiter, Zurücksetzen und Zeitlupe per Tastatur. Beim Pausieren Position halten. Bei reduzierter Bewegung sofort Endlage und beschriftete Vergleichswerte bereitstellen, auch beim Wechsel während der Wiedergabe. Keine laufenden Screenreader-Ansagen pro Bild.
5. Zum Nachweis in einem zweiten isolierten System eigene Labels, Werte und Reihenfolge verwenden. Beispielhost abschalten. Die drei nativen Proben bleiben bedienbar. Nur die Kontaktprobe meldet ihre fehlende Abhängigkeit. Darstellung ohne Skript, schmale Spalten, Statik und MCP prüfen.
6. Vorherigen Entwurf separat gegen die Übertragung prüfen. Dann Veröffentlichung und neuen Entwurf im Redaktionsvergleich öffnen. Quellen und jede Kürzung mit der Redaktion klären. Keine eigenständige Veröffentlichung, keine Entfernung des Pakets, solange andere Fassungen darauf verweisen.

## Umsetzungsnachweis zum Pilot

Die drei [nativen Blockdefinitionen](../../../src/modules/native/motion-specimens.ts) bilden das Modul `arve.motion-specimens@1.0.0`. In der CMS-Blockauswahl unter Grundlagen stehen Bewegungsrollen, Dauer vergleichen und Verläufe vergleichen. Für explizite Modulkonfigurationen muss das Modul aktiviert sein. Die bestehende Standardauflösung gilt für Systeme ohne veröffentlichte Konfiguration.

- `motionRoles` enthält je Fall Bezeichnung, Auslöser, Vorher, Nachher, Bedeutung und Alternative. Die sechs Auslöser wurden aus den bisherigen Beschreibungen ergänzt. Die bisherigen Texte der Rollen bleiben erhalten.
- `motionDuration` enthält eine Kurve und pro Spur einen beschrifteten Zeitwert. `motionCurves` enthält eine gemeinsame Dauer und pro Spur eine beschriftete Kurve. Die erste Version beschränkt beide Achsen der Kontrollpunkte auf 0 bis 1. Überschwingende Verläufe sind damit ausgenommen. Je Block sind zwei bis zehn Einträge vorgesehen.
- [Datenprüfung und semantische Ausgabe](../../../src/docs/motion-data.ts) sind vom [Renderer](../../../src/docs/motion-specimens.tsx) getrennt. Für alle Spuren einer Probe gilt eine Uhr. Start, Pause und Weiter nutzen dieselbe Taste. Die Rollen und Beschriftungen sind auch im serverseitig gerenderten HTML vorhanden.

### Betrieb und Rückweg

Vor dem ersten Start mit bestehenden Datenbanken die [additive Migration](../../../scripts/migrate-motion-specimens.ts) mit `npm run db:motion-specimens` als Probelauf und mit `npm run db:motion-specimens -- --apply` zum Anwenden ausführen. Sie ergänzt zwölf Tabellen für Blöcke und Zeilen in Seiten und Versionen. Neue Datenbanken erhalten denselben SQL-Abschnitt über das Basisschema. Bestehende Fassungen benötigen keine Konvertierung. Für den Rückweg zuerst den gesicherten Entwurf mit den drei Paketblöcken als Entwurf wiederherstellen und dessen Vorschau prüfen. Alte Paketversionen und neue Tabellen für die Versionshistorie erhalten. Kein automatischer Rückbau oder Löschen.

### Bisher geprüft

In isoliertem PostgreSQL wurden Probelauf, Wiederholung, Erstschema, Entwurf und erneutes Lesen geprüft. In einer isolierten Kopie wurde auch eine Veröffentlichung mit anschliessender Ablehnung identischer Zeitwerte getestet. Die Testsysteme shadcn und Bootstrap nutzten unterschiedliche Werte, Reihenfolgen und Beschriftungen. Im Browser wurden Rollenwechsel, schmale und breite Darstellung, Pause, Weiter, Ziel, Zurücksetzen und Wechsel der Betriebssystempräferenz bei laufender Probe geprüft. Die drei Proben waren dabei ohne eingebettete Anwendung nutzbar. Offene Nachweise betreffen unter anderem reale Screenreader-Ausgabe, vollständigen Systemexport mit erneutem Import und die redaktionelle Entscheidung zur älteren Einzelstudie.

Die lokale Redaktion enthält den Pilot als Entwurf für Seite 16. In BrowserNeo wurden die Vergleichsspalten, Rollenwahl und der Zeitvergleich geprüft. Alle sechs Blockkennungen, beide Textblöcke, die Abschnittsfelder und die externe Kontaktprobe stimmen mit dem gesicherten Entwurf überein. Der erneute Abruf bestätigte alle drei nativen Datensätze und die unveränderte Veröffentlichung. Die Entscheidung über die Übernahme bleibt bei der Redaktion.
