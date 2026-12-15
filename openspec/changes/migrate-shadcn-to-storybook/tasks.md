[Abnahme vom 15. Dezember 2026](verification.md) · [Lokal starten](../../../storybook/README.md)

## 1. Ausgangsstand und Composition

- [x] 1.1 Veröffentlichte shadcn-Quelle festlegen, Revision dokumentieren und Abweichungen zum [Bestand](analysis.md) einschliesslich Seiten, Links, Assets und Beispielparametern erfassen.
- [x] 1.2 Host und shadcn als separate Standard-Storybooks mit eigenen Entwicklungs- und Buildbefehlen, Lockfile und dokumentierten Versionen einrichten.
- [x] 1.3 Ab dem ersten Start shadcn per refs einbinden. Lokale und statische Ziele trennen und ungültige Referenzen vor Bereitstellung abweisen.
- [x] 1.4 Eine MDX-Seite und eine native Button-Story direkt und über den Host aufrufen. Navigation, Direktlinks und Neuladen nachweisen.
- [x] 1.5 Synthetisches Storybook mit identischer lokaler Button-ID hinzufügen. Wechsel, Styles, getrennte Updates, Ausfall, Entfernen und doppelte Referenzkennung prüfen.

## 2. Inhaltspilot

- [x] 2.1 Markdown-Format, Skill-Zuordnungen, versionierte Metadaten und Einbettungen definieren. Öffentliche Felder und Ausschluss interner Inhalte mit isolierten Testdaten prüfen.
- [x] 2.2 Konvertierung von Lexical, Templates und Zusatzblöcken mit Herkunftsbericht und Schutz vor Überschreiben manueller Änderungen entwickeln.
- [x] 2.3 Die acht [Pilotseiten](design.md) in Standard-Docs umsetzen. Karten, Farben, Vergleichsproben und Quellen auf die bisherigen Inhalte abgleichen.
- [x] 2.4 Versionierte Beispielartefakte und drei HTML-Proben samt Assets einbinden. Native Button-Aufgabe und Fehlerszenario prüfen.
- [x] 2.5 Suche mit den vier festgelegten Anfragen, Abschnittslinks, Dialogfokus, Tastatur, Touch und Darstellung bei 320 Pixeln sowie Desktopbreite direkt und im Host prüfen. Simulation und echte Geräte getrennt ausweisen.
- [x] 2.6 Pilotbefund und Abweichungen dokumentieren. Blockierende Probleme beim Zugriff über Composition vor der Gesamtübernahme klären.

## 3. Vollständige Übernahme

- [x] 3.1 Alle sechs Seitentypen konvertieren, 116 Inhaltsseiten einschliesslich 69 Komponenten abgleichen und jede Abweichung auflösen.
- [x] 3.2 Alle drei Weiterleitungen, historische Aliase, Verzeichnisse, interne Ziele, Anker und externe Verweise im statischen Test prüfen.
- [x] 3.3 Alle 208 Paketverwendungen und drei HTML-Einbettungen zuordnen. Übrige Proben, Layouts, Diagramme, Workflows, Contract-Nachweise und Lizenzdateien prüfen.
- [x] 3.4 Szenarien gruppenweise auf native Stories umstellen, soweit die Gleichwertigkeit nachgewiesen ist. Verbleibende isolierte Einbettungen begründen.
- [x] 3.5 Ungeklärte Verluste, Inhaltsduplikate, private Felder, fehlende Assets und nicht erreichbare Beispiele als Abnahmefehler prüfen.

## 4. Unabhängige statische Abnahme

- [x] 4.1 Aus frischem Checkout beide Ausgaben bauen und ohne Arve-Dienste unter getrennten Unterpfaden und Origins prüfen. Alle Docs-Ziele und Stories im jeweiligen Index abgleichen.
- [x] 4.2 Einen Markdown-Text ändern, erneut bauen und Reproduzierbarkeit ohne Rückimport belegen. Testreferenzen und lokale URLs in der Veröffentlichungskonfiguration ausschliessen.
- [x] 4.3 Start, Konfiguration zusätzlicher Systeme, Update einer Referenz, Versionsnachweis und Rückweg dokumentieren. Restlücken und geprüfte Umgebungen festhalten.
