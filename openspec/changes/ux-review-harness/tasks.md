# Offene Klärung

Dieses Vorhaben ist eine Erkundung. Hier stehen **keine Umsetzungsaufgaben**. Jede Aufgabe klärt eine Frage; erst danach entsteht ein umsetzbarer Folgeentwurf mit eigener Spezifikation. Nichts hiervon autorisiert eine Schema-, Code- oder Datenbankänderung.

## 1. Befunde bestätigen

- [ ] 1.1 Befunde aus [findings.md](findings.md) gegen den aktuellen Stand prüfen, insbesondere `searchMetadata.scope`, den `guideline`-Block und die Projektion in Live/Statik/MCP.
- [ ] 1.2 Bestand erheben: wie viele veröffentlichte Seiten enthalten Do/Don't-Inhalte, wie viele Systeme sind aktiv, wie viele Regeln wären nach einer Ableitung zu erwarten.
- [ ] 1.3 Präzedenzfall `compare_color_roles` auf Übertragbarkeit prüfen: Was lässt sich für ein Review-Ergebnis übernehmen, was nicht.
- [ ] 1.4 Ankerbestand erheben: welche Komponenten, Zustände, Kontexte, Orte und Aufgaben sind in den veröffentlichten Systemen heute benannt und auflösbar.

## 2. Entscheidungen

- [ ] 2.1 **Q1** Artefakttyp des ersten Durchstichs festlegen. Siehe [questions.md](questions.md).
- [ ] 2.2 **Q2** Trägerform der Regel festlegen (Blocktyp oder Collection).
- [ ] 2.3 **Q3** Zulässige Prüfarten und Rechenort festlegen.
- [ ] 2.4 **Q4** Verbindlichkeit des Ergebnisses festlegen (Gespräch, gespeichertes Review, CI).
- [ ] 2.5 **Q5** Auflösung von `searchMetadata.scope` festlegen.
- [ ] 2.6 **Q6** Abdeckungsbericht und Urteil festlegen.
- [ ] 2.7 **Q7** Behandlung globaler Leitfäden im Review festlegen.
- [ ] 2.8 **Q8** Migrationsweg für bestehende Do/Don't-Inhalte festlegen.
- [ ] 2.9 **Q9** Verbindlichkeit von Retrieval festlegen.
- [ ] 2.10 **Q10** Nachweisverfahren und Golden-Set festlegen.
- [ ] 2.11 **Q11** Rolle von UI Contracts festlegen.
- [ ] 2.12 **Q12** Quelle des Anker-Vokabulars festlegen.
- [ ] 2.13 **Q13** Handlungsanker festlegen (Pattern-Katalog, eigenes Vokabular oder keiner im ersten Schritt).
- [ ] 2.14 **Q14** Darstellung von „gilt immer" festlegen.
- [ ] 2.15 **Q15** Pilotumfang festlegen.
- [ ] 2.16 **Q16** Kanonische Komponentenidentität festlegen.

## 3. Vorbereitung des Folgeentwurfs

- [ ] 3.1 Aus den Antworten ein Zielbild mit Datenmodell, Projektion, Werkzeugen und Ergebnisformat schreiben; Spezifikationsdelta ergänzen.
- [ ] 3.2 Golden-Set mit bekannten Befunden anlegen, inklusive „nicht anwendbar" und „keine Regel vorhanden".
- [ ] 3.3 Aufwand und Reihenfolge schätzen; Pilot auf ein System begrenzen.
- [ ] 3.4 Prüfen, ob der Folgeentwurf die Systemunabhängigkeit und die Projektionsparität berührt; betroffene Prüfungen benennen.
- [ ] 3.5 Anker-Vokabular und Auflösungsprüfung skizzieren: kontrollierte Werte, Bezug auf Katalog und Contract, Verhalten ohne gebundene Library.

## 4. Abschluss

- [ ] 4.1 Entscheidungen und verworfene Optionen dokumentieren, auch die Begründung.
- [ ] 4.2 Diesen Erkundungsentwurf archivieren, sobald der Folgeentwurf die Entscheidungen trägt.
