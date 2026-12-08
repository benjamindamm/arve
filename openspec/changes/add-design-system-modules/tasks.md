# Umsetzung: offener Plan

Alle Aufgaben sind offen. Dieser Auftrag erstellt ausschliesslich Dokumentation. Erst ein späterer Implementierungsauftrag erlaubt die jeweils genannte Phase. Bestehende Funktionsnachweise sind keine Nachweise für neue Plugins.

## 1. Phase 1 – Registry an vorhandenen Farbproben beweisen

- [ ] 1.1 Ausgangsstand, Arbeitskopie und gezielte Quellen aus `analysis.md` prüfen; isolierte Testumgebung und Datenbank festlegen. Aktuelle Blockdaten und veröffentlichte IDs/URLs als Vergleich sichern, ohne lokale Testsysteme einzuchecken.
- [ ] 1.2 Descriptor-Vertrag, API-Version und Zustandsresolver festlegen. Eindeutige IDs, Blockbesitz, exakte Versionen und Abhängigkeiten mit Negativfällen prüfen.
- [ ] 1.3 `arve.color-specimens` als natives Payload-/Arve-Plugin adaptieren. Bestehende Slugs `colorPalette` und `contrastComparison`, Feldpfade und Daten erhalten; Schema, Admin, Renderer und Semantik aus einer Registrierung beziehen.
- [ ] 1.4 Versionierte Systemkonfiguration mit Entwurf/Freigabe und additiver Migration implementieren. Legacy-Modus für Systeme ohne Konfiguration erhalten; keine automatische Freigabe erzeugen.
- [ ] 1.5 Rechte und serverseitige Teilbaumprüfung für aktiv, inaktiv, nicht verfügbar und gesperrt durchsetzen. Unveränderte Altblöcke bei fremden Feldänderungen sowie explizites Entfernen erlauben. REST, GraphQL und Local API gezielt prüfen.
- [ ] 1.6 Portal, Suche, MCP, Skill-Empfehlungen und Snapshot-Hash auf dieselbe veröffentlichte Auflösung stellen. Inaktive Proben ruhend darstellen; kein Entwurfsleck.
- [ ] 1.7 Systemexport v2 und Validator bewusst erweitern; v1-Kompatibilität, vollständige Vorabvalidierung, aktive Daten vs. Quarantäne und fehlende Abhängigkeiten prüfen. Keine unbeschränkten JSON-Felder einschleusen.
- [ ] 1.8 Statische Ausgabe und separates MCP gegen dieselbe Konfiguration prüfen. Zwei isolierte Systeme unterschiedlich konfigurieren und nachweisen, dass Änderungen in A keine Änderungen in B bewirken.
- [ ] 1.9 Phasenabschluss vorlegen: Änderungen, Migration, tatsächliche Tests, Bestandserhalt und offene Punkte. Weitere Phasen nicht allein aufgrund dieses Plans automatisch beginnen.

## 2. Phase 2 – Weitere native Plugins und Strukturprofile

- [ ] 2.1 Typografie-, Abstands-, Layout- und Komponentenproben über denselben Vertrag adaptieren; bestehende Studien und Demos kompatibel lesbar halten. Unbekannte Blocktypen ausdrücklich behandeln.
- [ ] 2.2 UI-Contracts-Plugin um systembezogene Auflösung ergänzen, ohne dessen Schema pro System zu entfernen. Optionalität, getrennte Namenszuordnung und bestehende Bindungen prüfen.
- [ ] 2.3 Profilformat mit stabilen Kapitel-Schlüsseln, Seitentypen, Fragen, Skill-Referenzen und Plugin-Empfehlungen definieren. Inhaltliche Antworten aus der Profildefinition ausschliessen.
- [ ] 2.4 Vorschau, bestätigte Anwendung und idempotente Anlage leerer Entwürfe implementieren. Abbruch, erneute Anwendung und Upgrade mit vorhandenen Änderungen testen; keine shadcn-Texte übernehmen.
- [ ] 2.5 Autoren-Skills und Admin-Hilfen um Profilwahl und verfügbare Bausteine ergänzen. Mit einem isolierten eigenen System auf verständliche Redaktion prüfen; Testsystem nicht einchecken.

## 3. Phase 3 – Externe Pakete und generischer Inhaltsblock

- [ ] 3.1 Manifest-Schema, Props-Untermenge, API-Version, explizite Zahlenlimits und Nachrichtenprotokoll beschliessen. Paket-/Entry-Identitäten von Handbuch- und Contract-Identitäten trennen.
- [ ] 3.2 Schreibgeschützte Paketaufnahme und Origin-Allowlist implementieren. Verzeichnis-/Pfadprüfung, inkompatible Versionen, doppelte IDs und verbotene Codebeiträge testen. Keine npm-Laufzeitinstallation oder CMS-Codeuploads anbieten.
- [ ] 3.3 Generischen Block mit Paket-/Versionsauswahl, begrenztem Props-Editor und semantischer Alternative implementieren. Bootstrap-Schema, Export-Picklisten, MCP-Projektion und Admin-Auswahl gemeinsam ergänzen.
- [ ] 3.4 Separaten Browser-Host mit Sandbox, CSP, begrenzter Höhe und validiertem Nachrichtenkanal implementieren. Origin-, Source-, Instanz- und Schemafälschung sowie deaktivierten Zustand ohne Remote-Anfragen prüfen.
- [ ] 3.5 Separates Angular-Beispielprojekt mit eigener `package.json`, echten Komponenten und Tokens bauen. Manifest und unveränderliche Assets bereitstellen; keine Firmenbibliothek oder Produktionsdaten voraussetzen.
- [ ] 3.6 Tatsächlich geänderte Props, Tastatur/Fokus, schmale Ansicht, Ladefehler, fehlende Version und Netzwerk-/Authentifizierungsfehler im Browser prüfen. Grenzen bei Overlays und nativen Plattformen offen dokumentieren.
- [ ] 3.7 Versionierung und Aufbewahrung der Assets nachweisen. Manifest-Hash nicht als iframe-Integritätsprüfung darstellen. Vorhandene Design- und Content-Alternativen auch ohne Paket prüfen.

## 4. Phase 4 – Betrieb, Übergabe und Freigabe

- [ ] 4.1 Standard-Image mit separatem Paket-Mount und externer Beispiel-Origin in frischer isolierter Installation prüfen. Nachweisen, dass kein firmenspezifischer Image-Build erforderlich ist.
- [ ] 4.2 Export/Import in leere DB und Neustart ohne Überschreiben prüfen: Konfiguration, IDs/Bezüge, semantische Daten, v1-Kompatibilität, fehlende Pakete und ungültige Eingaben abdecken.
- [ ] 4.3 Live-Portal, statisches Portal, Live-MCP und separates MCP anhand derselben Szenarien vergleichen. CMS während statischem Test stoppen; keine Live-Rückgriffe zulassen.
- [ ] 4.4 Bestand mit gesicherten IDs/URLs, Blockdaten und Freigaben vergleichen. Rollback mit gesicherter Datenbank und Paketständen beschreiben; keine verlustbehaftete automatische Rückmigration.
- [ ] 4.5 Passende bestehende Prüfungen und neue Modulprüfungen ausführen; neue Kommandos erst nach Implementierung als vorhanden dokumentieren. Sicherheits- und Browsernachweise mit Grenzen festhalten.
- [ ] 4.6 README, Betrieb, Paketautoren-Anleitung und Agenteneinstieg aktualisieren. Dokumentierte Bedienung von einem frischen Bearbeiter reproduzieren lassen, falls Delegation beauftragt wird.
- [ ] 4.7 Release vorbereiten und erst auf ausdrücklichen Nutzerauftrag committen, pushen oder veröffentlichen. Keinen neuen Versionsstand allein aus dem OpenSpec-Entwurf ableiten.

## 5. Prüfnachweise und Zuordnung

| Nachweis | Führende Anforderungen | Erwartete Beobachtung |
| --- | --- | --- |
| Registry und bestehende Farbblöcke | `module-registry` | Gleiche Datenpfade, eindeutige Zuordnung, keine neue Kopie der Metadatenlisten |
| Entwurf, Freigabe und Systemisolation | `system-module-lifecycle` | Nur veröffentlichte Auswahl wirkt öffentlich; zweites System unverändert |
| Deaktivierung und API-Schreibwege | `system-module-lifecycle` | Keine Datenlöschung, keine neue Verwendung, fremde Feldänderung bleibt möglich |
| Leere Struktur und Profilupgrade | `handbook-profiles` | Keine Referenztexte, keine Duplikate oder überschriebenen Antworten |
| Echte Bibliothek und Frame-Grenzen | `extension-previews` | Tatsächliche Angular-Ausführung, geprüfter Kanal, keine CMS-Berechtigungen |
| Versionierter Export und statische Agentenabrufe | `module-publication-portability` | Gleiche Semantik, explizite Abhängigkeiten, keine Entwurfsdaten oder stillen Verluste |

Vor Veröffentlichung müssen alle für die gelieferte Phase relevanten Szenarien nachweislich geprüft sein. Nicht gelieferte Fähigkeiten bleiben ausdrücklich offen und werden nicht in README oder Release versprochen.
