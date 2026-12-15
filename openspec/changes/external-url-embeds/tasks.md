# Umsetzung: URL-Embeds als Default

Der Paketblock bleibt als erweiterte Option bestehen. Der URL-Block ist der nahtlose Default mit admin-gepflegter Origin-Allowlist.

## 1. Entwurf

- [x] 1.1 URL-Block, Allowlist, Sperrliste, serverseitige Prüfung, Framing-Grenze und Paketblock-Abgrenzung festhalten.
- [x] 1.2 Entwurf gegen die bestehenden Paket-/Contract-Pfade prüfen; keine Änderung an bestehenden Pins, Exporten oder Registry.

## 2. Datenmodell und Migration

- [x] 2.1 Sammlung `extension-origins` (origin, label, enabled, note) admin-only implementieren; Origin normalisieren und validieren (HTTPS, localhost nur Entwicklung, keine Wildcards/Pfade/Zugangsdaten).
- [x] 2.2 Block `externalEmbed` (url, title, height, component, alternativeTitle, alternativeText) im Modul `arve.external-examples` registrieren.
- [x] 2.3 Additive Migration für `extension_origins`, `pages_blocks_external_embed`, `_pages_v_blocks_external_embed`, FKs, Indizes und Locked-Relations; 147 Seiten/769 Versionen erhalten.
- [x] 2.4 Typen und Importmap neu erzeugen.

## 3. Validierung und Host

- [x] 3.1 `normalizeEmbedUrl` und `resolveExternalEmbed` implementieren: http(s), HTTPS ausser localhost, keine Credentials/Skript-URLs, Origin exakt in Allowlist und nicht gesperrt.
- [x] 3.2 Seiten-Hook für neue/geänderte `externalEmbed`-Blöcke; unveränderte Altblöcke bleiben editierbar, werden aber nicht eingebettet.
- [x] 3.3 Datenadapter erweitert `externalEmbed` um `embedState` (enabled/blocked/unavailable); Renderer prüft erneut.
- [x] 3.4 Client-Host: Sandbox, feste Höhe, optionales `arve-extension`-Height, Alternative und Link-out; kein Adapterzwang.
- [x] 3.5 Admin-Vorschau mit serverseitiger Auflösung und Header-Check (`X-Frame-Options`, `frame-ancestors`); keine HEAD-Anfrage für nicht erlaubte Origins.
- [x] 3.6 CSP-Generator um erlaubte Origins erweitern; Header-Anwendung bleibt bei der Quelle.

## 4. Admin und Abgrenzung

- [x] 4.1 Admin-Navigation „Erlaubte Beispiel-Origins“; Origin anlegen/deaktivieren/löschen, Sperrliste bleibt separat.
- [x] 4.2 Blockgruppe „Externe Beispiele“: URL-Block als Default, Paketblock als „Erweitert“ beschriften.
- [x] 4.3 Paketblock/Picker/Editor-Vorschau unverändert lassen; keine stillen Änderungen an bestehenden Paket-Pins.

## 5. Tests und Abnahme

- [x] 5.1 Unit-Tests für URL-Normalisierung, Allowlist/Sperre, Fallback, Host-Sandbox, Header-Parser und CSP-Erweiterung.
- [x] 5.2 Integrationstest auf isoliertem Schema: erlaubte URL speichern, nicht erlaubte URL ablehnen, gesperrte Origin ablehnen, unveränderte Seite bleibt editierbar.
- [x] 5.3 Browser-Abnahme mit lokaler Beispiel-Origin: Allowlist anlegen, URL-Block im Editor, Header-Check, Vorschau-iframe, speichern, veröffentlichen, Portal-iframe; Origin entfernen → sofortige Alternative ohne iframe.
- [x] 5.4 `npm run build`, `build:static`/`check:static`/`check:mcp:static`, Typecheck, OpenSpec strict.
- [x] 5.5 Doku: URL-Block, Allowlist, Framing-Grenze, Storybook-`iframe.html`, Paketblock als erweitert; keine Adapterpflicht für den Default.

## 6. Vorschau im Seiteneditor

- [x] URL-Embeds unter «Quellen und Beispiele» aus dem laufenden Formular anzeigen. Die Vorschau im Inhaltsblock und den gemeinsamen abgesicherten Host beibehalten. Editor- und Modultests prüfen.
- [x] Die Auswahlkomponente des zweiten Systems unter «Quellen und Beispiele» bedienen. Bei einer ungespeicherten, nicht erlaubten URL erscheint die Textalternative. Nach dem Zurücksetzen kehrt das Beispiel wieder. Der gespeicherte Seitenstand blieb identisch. Auf der shadcn-Seite Button erscheint keine leere URL-Vorschau. Produktionsbuild und 91 Editor- und Modultests sind bestanden.

## Abschluss (8. Dezember 2026)

**Umgesetzt:** `externalEmbed` als Default, admin-only `extension-origins`, Sperrliste, serverseitige URL-/Origin-Prüfung bei Speichern und Rendern, Live-Datenauflösung, sandboxed Host mit fester Höhe und optionalem Height-Protokoll, Editor-Vorschau mit beratendem Header-Check, `frame-ancestors`/`frame-src`-Generator für erlaubte Origins, Paketblock als erweiterte Option.

**Tatsächliche Prüfungen:** 107 Unit-Tests; Integration `external-embed` auf isoliertem Schema; Browser mit lokaler Origin (Editor-Vorschau, Header `headers-absent`, Portal-iframe, Entfernen der Origin → Alternative ohne iframe); `npm run build`; `build:static` + `check:static` + `check:mcp:static`; Typecheck; OpenSpec 7/7.

**Grenzen:** Die Quelle muss Framing per Header erlauben; Arve kann das nicht umgehen. Der Header-Check ist beratend. Produktions-Origins müssen HTTPS sein; die lokale HTTP-Origin war nur Testdaten. URL-Embeds pinnen die URL, keine Paketversion.

**Testdaten:** lokale Allowlist und Testseite nach der Abnahme entfernt; lokaler Beispielserver gestoppt; keine Commits.
