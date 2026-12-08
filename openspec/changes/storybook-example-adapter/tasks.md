> **Nicht erforderlich (8. Dezember 2026):** URL-Embeds decken das Einbetten bestehender Beispiele ab; ein Storybook-Addon wird nicht umgesetzt. Die Referenz nutzt die Standard-shadcn-Bibliothek. Keine Aufgaben abgehakt.

# Offene Umsetzung



Nur nach eigenem Implementierungsauftrag beginnen. Die Basis-OpenSpec muss Beispielpaket-, Intake- und Protokollverträge bereitstellen; daraus folgt kein Auftrag, die Basisphasen zuerst oder gleichzeitig umzusetzen. Alle Aufgaben bleiben bis zur tatsächlichen Umsetzung und Prüfung offen.

## 1. Abgestimmter Durchstich

- [ ] 1.1 Story-URL-, ID- und Args-Stabilität im Zielmonorepo inventarisieren; unterstützte Storybook-Hauptversionen festlegen.
- [ ] 1.2 Curation-Format und Args→Props-Abbildung auf dem Basis-Manifestvertrag definieren; Bibliotheks- und Framework-Herkunft festlegen.
- [ ] 1.3 Addon-Gerüst als npm-Paket bauen; Manifest-Generierung als CI-fähigen Befehl implementieren.
- [ ] 1.4 Protokoll-Adapter-Seite in den statischen Build einbringen; Story-iframe je Hauptversion, Höhenmessung same-origin, `ready`/`init`/`height` und beidseitige Ziel-Origin-Regel umsetzen.
- [ ] 1.5 Pilot im Monorepo: echte Angular-Stories kuratieren, Manifest erzeugen, statisch hosten, über die Basis-Intake aufnehmen und ein Beispiel binden.
- [ ] 1.6 Fehlerfälle prüfen (fehlende oder inkompatible Adapterversion, entfernte Story, gefälschte Meldungen, ungültige Args); Alternative bleibt lesbar; Versionsmatrix und Autoren-Anleitung ergänzen.

## 2. Abschluss

- [ ] 2.1 Daten- und Werkzeug-Kompatibilität, ausgeführte Prüfungen und verbleibende Grenzen dokumentieren; Agenteneinstieg aktualisieren.
- [ ] 2.2 Releasefolgen gesondert beurteilen. Commit, Push und Veröffentlichung nur auf Nutzerauftrag.