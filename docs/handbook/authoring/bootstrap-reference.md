# Die Bootstrap-Referenz pflegen

Die Referenz dokumentiert Bootstrap 5.3.9 für responsives Web. Sie enthält 51 Seiten und verwendet die allgemeinen Arve-Seitentypen. Native Apps, Framework-Portierungen, eigene Marken-Themes und Charts sind damit nicht spezifiziert.

## Inhalt und Beispiele

Die redaktionelle Quelle ist [bootstrap-editorial.ts](../../../scripts/content/bootstrap-editorial.ts). Dort stehen pro Seite Titel, Kurzbeschreibung, kanonische Felder, Quellen, Skill-Bindung, Textalternativen und CMS-Blöcke. Ein Feld beschreibt eine Entscheidung; es ist kein Platzhalter für möglichst viel Text.

- Grundlagen verwenden Farb-, Kontrast-, Typografie- und Abstandsproben sowie ergänzende Live-Beispiele.
- Layouts zeigen breite und schmale Schemata mit gleicher Inhaltsreihenfolge. Beispielmasse sind als lokale Rezepte gekennzeichnet.
- Komponenten erklären Einsatz, Aufbau, Varianten, Zustände, Beschriftung, Tastatur und Semantik am jeweiligen Baustein.
- Patterns zeigen lokale Abläufe für Formular, Suche, Rückmeldung und Navigation. Sie übermitteln und speichern keine produktiven Daten.
- Übersichten führen zu tatsächlich vorhandenen Seiten. Die Systemstartseite benötigt zusätzlich `homeTemplate`; reine Übersichtstexte konfigurieren sie nicht.

Das Paket [dev.arve.bootstrap-examples@1.1.0](../../../extension-packages/dev.arve.bootstrap-examples/1.1.0/manifest.json) enthält 40 Einträge. Seine eigene [Anwendung](../../../examples/bootstrap-handbook-examples/) lädt Bootstrap und eine kleine Originalauswahl aus Bootstrap Icons lokal. Die alte Version 1.0.0 bleibt unverändert. Der neue Docker-Build hat einen eigenen Kontext; eine neue Bearbeitung verändert daher nicht nachträglich die alte Paketversion.

Bootstrap-Standard, Konfiguration und zusätzliche Anwendungsergänzungen sind getrennt benannt. Escape bei Tooltip/Popover, ruhige Spinnerdarstellung und Carousel-Pausen sind solche Ergänzungen. Eine Quellenangabe ist kein Beleg für zusätzliche Geschäftslogik. Unveränderte Bibliothekswerte und lokale Gestaltungsentscheidungen dürfen nebeneinanderstehen, werden aber nicht gleich bezeichnet.

## Seed aktualisieren

```sh
npm run reference:revise-bootstrap
npm run reference:revise-bootstrap -- --apply
npm run check:bootstrap:editorial
```

Die Vorschau öffnet keine Datenbank. Anwenden schreibt ausschliesslich den Bootstrap-Anteil des eingecheckten `handbook-snapshot.json` und die abgeleiteten Rework-Ausgabedateien. Slugs, Hierarchie, Komponentenkennungen und der shadcn-Bestand bleiben erhalten. Die Seiten bleiben im Referenz-Seed explorierbar veröffentlicht, tragen redaktionell aber „Zur Prüfung“. Das ist keine erneute fachliche Freigabe.

Die alten `bootstrap-foundations.ts`, `bootstrap-components.ts`, `bootstrap-components-extra.ts` und `bootstrap-patterns.ts` bleiben als historische Erstfassung erhalten; die aktuellen Schreibbefehle verwenden sie nicht mehr.

## Bestehende Datenbank

```sh
node --import tsx scripts/apply-bootstrap-rework.ts
# Mit der bewusst gewählten Ziel-DATABASE_URI:
node --env-file-if-exists=.env --import tsx scripts/apply-bootstrap-rework.ts --apply
```

Der zweite Befehl schreibt **nur neue Entwürfe** der 50 vorhandenen Bootstrap-Seiten. Er veröffentlicht nichts. Alle Änderungen erfolgen in einer Transaktion; ein Fehler rollt die Übernahme zurück. IDs, öffentliche Seiten und historische Versionen bleiben erhalten. Freigabemetadaten werden nicht auf die neue Fassung übertragen. Fehlende Seiten werden nicht still angelegt; eine Erstinstallation nutzt den vollständigen Referenz-Seed über `reference:setup`.

Im Admin die neuen Entwürfe prüfen und mit dem regulären Freigabeablauf veröffentlichen. Der historische Einstieg `apply-bootstrap-handbook.ts --update --apply` verwendet denselben Entwurfsweg.

## Nachweise der Überarbeitung

- Inhaltlich alle 50 Seiten gegen ihren Seitentyp und Autoren-Skill ausgearbeitet; wiederholte Redaktionsprosa entfernt und konkrete Quellen ergänzt.
- Gegen die tatsächlichen Paketquellen von Bootstrap 5.3.9 und Bootstrap Icons 1.13.2 abgeglichen. Quellen beziehen sich auf den dokumentierten Stand, nicht auf eine beliebige aktuelle Bootstrap-Version.
- `check:bootstrap:editorial`: vollständige Sitemap, unveränderter anderer Referenzbestand, reproduzierbarer Seed, Quellen, Skill-Bindungen, sichtbare Abschnittsbindungen und passende Beispiele. Auch unter Node 22 ausgeführt.
- `check:bootstrap:editorial:db`: 50 Entwürfe, unveränderte öffentliche Fassungen und Rollback nach absichtlich ungültigem Übernahmeziel in einer isolierten Datenbank.
- Seed-Matrix: beide Referenzen importieren; erneuter Import bleibt unverändert; bewusst als Entwurf gelieferte Seiten bleiben unveröffentlicht; Capture und Reimport erhalten Daten.
- Statischer Build und Linkprüfung: 168 Handbuchseiten beider Systeme. `check:bootstrap:editorial:static` liest tatsächlich gerendertes HTML ohne React-Scriptdaten: 50 Bootstrap-Seiten plus zweiter Komponentenkatalog, 355 Textabschnitte und 38 tatsächlich eingebettete Frames. Der Test prüft die Paketregistrierung ausdrücklich; eine korrekte Textalternative allein reicht für ein mitgeliefertes Beispiel nicht.
- Separat installiertes MCP-Paket: 1.185 Vergleiche gegen den veröffentlichten Export, einschliesslich Seiten, Contracts, Autoren-Skills und Nachladen.
- Browser-Gegenproben: Fehlereingabe und Korrektur, unbekanntes Formularergebnis, Suche mit Detailrückkehr, Fehlerrückmeldung, mobile Navigation mit Escape und Browser-Zurück, Tooltip/Popover mit Escape sowie tatsächliche reduzierte Bewegung. Alle 38 Beispiel-Einträge im Browser geladen; der Button-Handshake zusätzlich in der Portal-Einbettung geprüft. Schmale Ansicht 390 CSS-px sowie Desktop-Stichproben; kein vollständiger interaktiver Test jeder möglichen Zustandskombination.

Quellenprüfung, statische Darstellung, interaktive Browserprobe und Nutzungsprüfung sind unterschiedliche Nachweise. Es gab keine vollständige Screenreader-, RTL-, weitere Sprach- oder produktive Backendprüfung. Daraus wird keine allgemeine Barrierefreiheitsfreigabe abgeleitet. Die laufende Redaktionsdatenbank wurde bei der Überarbeitung nicht verändert.

## Übertragbare Skill-Verbesserungen

### Nach dem Designer-Review

Die sechs Befunde hatten unterschiedliche Ursachen. Deshalb bleiben konkrete Systeminhalte ausserhalb der Skills:

| Befund | Ursache | Korrektur und übertragbare Lehre |
| --- | --- | --- |
| Abgeschnittenes Dropdown | Das Beispiel mass nur normalen Inhalt, nicht absolute Überlagerungen. | Beispiel meldet die vollständige offene Höhe. Im Komponenten-Skill die Portal-Einbettung geöffnet prüfen; kein Bootstrap-spezifischer Grössenwert im Skill. |
| Alle Komponenten unter „Weitere“ | Der statische Adapter löste portable Kategorie-Schlüssel nicht als Beziehungen auf. Die Daten waren vorhanden. | Allgemeine Auflösung für alle Systeme; erste Gruppe direkt sichtbar. Skill ergänzt die Prüfung einer echten Auswahlaufgabe, schreibt keine Kategorien vor. |
| Später mobiler Einstieg | Gemeinsamer Produktrahmen priorisierte Metadaten und Arbeitshilfen. | Titel vor Metadaten; mobile Arbeitshilfen im Kapiteldialog. Kein Autoren-Skill kann diesen Rendererfehler durch mehr Text beheben. |
| Widersprüchliche Layoutgrenzen | Bereits vorhandene Unterscheidung von Fenster- und Inhaltsbreite nicht eingehalten. | Zahlen und Bezug in Grafik und Text abgleichen. Bootstrap-Rezepte nutzen jetzt ausdrücklich Inhaltsbreite; keine scheinbare Gleichsetzung mit md/lg. |
| Abstraktes Formularlayout | Ein Regionskasten wurde als Feldanordnung eingesetzt. | Feldpaar, Hilfe, Fehler und Aktion sichtbar gegenüberstellen. Skill schärft die Wahl des passenden Darstellungsformats; die konkrete Feldfolge bleibt im System. |
| Unschöner Titelumbruch | Feste Schriftprobe wurde als responsive Anwendung gelesen; beliebiger Wortbruch im Renderer. | Deutsche Worttrennung und zusätzliche echte RFS-Gegenprobe. Skill trennt Rezeptwert und beobachtetes adaptives Verhalten. |

Die Skills geben Fragen, Struktur und überprüfbare Ergebnisse vor. Sie enthalten weder die Bootstrap-Feldfolge noch Schriftgrössen, Breakpoints oder fertige Seitentexte. Bereits hinreichend beschriebene Kriterien werden gezielt gegengeprüft statt als neue Pflichtkapitel wiederholt.

Das Beispielpaket enthält nach dieser Korrektur 40 Einträge. Die ursprünglichen 38-Frame-Nachweise oben beschreiben den ersten Durchlauf; der anschliessende Build prüft alle 40. Der ergänzte Höhentest sichert Öffnen, Schliessen und ausbleibendes Wachstum beim Resize ab. Die portable Kategorienauflösung wird mit beiden mitgelieferten Systemen geprüft.

Gegenproben nach der Korrektur: Typecheck, sechs redaktionelle/Adapter-/Höhentests, Layout- und Typografieblocktests, isolierte Entwurfsübernahme mit Rollback, statischer Build mit 355 Abschnitten und 40 Frames, Linkprüfung und 1.185 MCP-Paketvergleiche erfolgreich. Die Browserprüfung nutzte 390 und 1440 CSS-px via DevTools-Viewport. Das geöffnete Dropdown bleibt vollständig innerhalb seines Frames (schmal 251 px Höhe bei Menüende 235 px; breit 267/243 px). Mobil beginnt der Katalogtitel bei 189 px, die Suche bei rund 382 px; Kategorienwahl und Quellenöffnung sind bedienbar. Die RFS-Probe zeigt bei 350 px Beispielbreite 27,25 px statt des festen 40-px-Endwerts. Die beiden Formularskizzen zeigen nebeneinanderstehende beziehungsweise gestapelte Feldpaare ohne horizontalen Seitenüberlauf. Dies bleibt eine gezielte Gegenprobe, kein vollständiger Mobil-, Touch- oder Zugänglichkeitsnachweis.

Komponenten-Skill: konkrete Verhaltenszusagen mit Bibliotheksversion **und** Beispiel abgleichen; native Deaktivierung von `aria-disabled` unterscheiden; sinnvolle Textalternativen liefern. Pattern-Skill: Aufgabe, Einsatz, Ablauf, Zustände und Prüfpunkte tragen unterschiedliche Aussagen. Animations-Skill: Übergangsreduktion, laufender Indikator und automatische Inhaltswechsel getrennt prüfen; eine Darstellungsabhängigkeit nicht mit kopiertem Text als gelöst betrachten.

Die zusätzliche Seite „Laden und Fortschritt“ nutzt einen eigenen Autoren-Skill und ein separates Paket. Vor einer Übernahme aller Bootstrap-Entwürfe in eine ältere Datenbank die beiden neuen Ladeseiten gezielt anlegen; siehe [Ladezustände](loading-review.md#seiten-und-beispiele-pflegen). Historische 50-Seiten-Prüfungen oben beziehen sich auf den ursprünglichen Umfang.
