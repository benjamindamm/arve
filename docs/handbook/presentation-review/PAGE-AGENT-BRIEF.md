# Auftrag pro Seite

Nur die zugewiesene Seite bearbeiten. Öffentlichen Stand zuerst im Browser anschauen. Nutzer: Designer und UX-Team; Ziel: schnell entscheiden und gestalten. shadcn ist unsere Referenzimplementierung. Keine Herkunftsfirma nennen. Keine Freigabe, Tokens oder Fähigkeiten erfinden.

Ergebnis: Beispiel zuerst, höchstens ein kurzer Nutzensatz davor; wenige konkrete Regeln; Varianten/Zustände an Beispielen; Quellen/Prüfgrenzen aufklappbar. Lange Projektverträge bei Bedarf als Details erhalten statt löschen. Keine Fülltexte für Strukturseiten. Hauptinhalt im CMS, Portal/MCP gleiche Informationen. Neue Page layouts benötigen echtes CSS-Beispiel mit klaren breiten/schmalen Regeln. Nur diese Seite, keine automatische Folgeaufgabe.

Schreibgrenze:
- src/docs/page-reworks/<slug>.tsx und optional .css: export default React-Komponente mit Props {content: Page['content']}; fachliche Texte aus CMScontent lesen (keine zweite fest codierte Regelquelle).
- scripts/content/page-reworks/<slug>.ts: export const release = {expectedUpdatedAt, title? , summary, content}; Page-Typ nutzen, read-only aktuellen CMS-Stand push:false lesen. Domänenquellen und unveränderte Originalstudien gezielt nutzen.
- docs/handbook/presentation-review/pages/<slug>.md: kurze Änderung und tatsächliche Checks.

Keine gemeinsame Route/Registry/global CSS/Schema ändern. Keine CMS-Schreibzugriffe: Root veröffentlicht seriell mit scripts/apply-page-rework.ts <slug> --publish und bindet Renderer ein. Keine anderen Agenten/Commit/Push. Erst konkreten Befund melden, dann vollständige reviewbare Umsetzung abliefern. Typecheck nach eigenem Stand. Browserprüfung nach Root-Veröffentlichung kann Follow-up erfolgen. Root liefert MCP-Endpunkt localhost3010/mcp, aktuelle Daten über SDK oder Payloadread-only. BrowserOS neo Skill verwenden und eigene Tabs.

## Browserprüfung nach Veröffentlichung

Teste feste Breiten bevorzugt in einem isolierten Browser oder in temporären Vorschauframes. In BrowserNeo bleiben gemeinsam genutzte Tabs auf natürlicher Fenstergrösse. Wenn du für einen Test die Grösse eines eigenen Tabs änderst, stelle sie auch bei Fehlern im `finally` mit `await p.setViewport({mode: 'default'})` wieder her. Entferne zuvor selbst gesetzte CDP-Vorgaben mit `await p.cdp('Emulation.clearDeviceMetricsOverride', '{}')`. Dieser CDP-Befehl allein löst eine feste Neo-Testgrösse nicht. Prüfe anschliessend `innerWidth` und `innerHeight` gegen einen unveränderten Tab desselben Fensters. Keine Seitenskripte für DOMlesen nötig; snapshot/read nutzen. Eigene Darstellungsfehler während QA unmittelbar reparieren, keine erneute Freigabe nötig. Nur die eigene Seite ändern. Berichte enthalten den begrenzten tatsächlich ausgeführten Nachweis.

Wichtig: `handbook-snapshot.json` wird während der Schleife neu exportiert. Er ist KEINE unveränderliche Quelle für alte Inhaltsblöcke. Benötigte Originalblöcke im eigenen Release direkt einfrieren (inkl. belegtem Ausgangszeitpunkt). Keinen Liveimport eines veränderlichen Snapshots für `original.content` verwenden; sonst würde der nächste Export den Release rekursiv erweitern.
