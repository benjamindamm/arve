## Kontext

Der bestehende Paketblock (`extensionExample`) ist eine tiefe Integration: Manifest, exakte Version, Entry, Props-Schema, Protokoll-Adapter. Das ist für strategische Partner sinnvoll, aber für den Alltag zu voraussetzungsreich.

Der URL-Block (`externalEmbed`) ist der nahtlose Default. Die Quelle muss keinen Adapter bauen; sie muss nur Framing erlauben. Diese Grenze kann Arve nicht umgehen.

## Entscheidungen

### 1. URL-Block als Default, Paketblock als „Erweitert“

`externalEmbed` ist der sichtbare Standardblock für externe Beispiele. `extensionExample` bleibt bestehen, wird aber als erweiterte Option gekennzeichnet und nicht beworben. Beide nutzen dieselbe Sandbox, dieselbe Sperrliste und dieselbe `frame-ancestors`-Prüfung.

### 2. Admin-Allowlist ist die Vertrauensgrenze

Neue Sammlung `extension-origins`:

- `origin`: exakte HTTPS-Origin; `http://localhost`, `http://127.0.0.1` und `[::1]` nur für Entwicklung.
- Keine Wildcards, keine Pfade, keine Query, keine Zugangsdaten.
- `label`, `enabled`, `note`.
- Lesen/Schreiben nur Administrator; der Datenadapter liest mit erhöhten Rechten.

Die bestehende Sperrsammlung `extension-origin-blocks` bleibt Not-Aus. Effektiv gilt: `enabled` **und** nicht gesperrt.

### 3. URL wird bei Speichern und Rendern geprüft

- `url` ist Pflicht. Erlaubt sind `http(s)`; HTTPS Pflicht ausser localhost.
- Keine `javascript:`, `data:`, `blob:`, `file:` oder Zugangsdaten.
- Beim Speichern neuer/geänderter Blöcke: Origin in der Allowlist und nicht gesperrt, sonst Fehler.
- Unveränderte Altblöcke mit inzwischen entfernter Origin bleiben editierbar; der Renderer zeigt die Alternative.
- Der Renderer prüft erneut, damit eine spätere Entfernung aus der Allowlist sofort wirkt.

### 4. iframe-Host ohne Adapterzwang

Der Host rendert die URL in einem iframe:

- `sandbox="allow-scripts allow-same-origin"`, keine Popups, Top-Level-Navigation, Downloads oder Formulare.
- `referrerPolicy="origin"`, `loading="lazy"`.
- Feste Höhe als Default (120–1600 px), optional Auto-Höhe über `arve-extension` (`height`).
- `ready`/`init` ist optional; ohne Protokoll bleibt die feste Höhe.
- Die Textalternative und ein Link „In neuem Tab öffnen“ bleiben immer erreichbar.
- Der Editor zeigt dieselbe Vorschau, aber nur für authentifizierte Autoren/Admins.

### 5. Framing-Check ist beratend, nicht magisch

Ein serverseitiger HEAD-Request nur auf erlaubte Origins liest `X-Frame-Options` und `frame-ancestors`:

- `DENY`/`SAMEORIGIN` oder `frame-ancestors` ohne Arve-Origin → Warnung.
- Fehlende Header → „wahrscheinlich erlaubt“.
- Der Check ersetzt keinen Browser-Test. Eine Quelle, die Framing verbietet, wird nicht eingebettet; Arve zeigt die Alternative und den Link.
- Kein Proxy, kein Screenshot-Dienst, keine Umgehung der Browser-Grenze.

### 6. CSP und Header

`extension:csp` erzeugt weiterhin `frame-ancestors` für Beispiel-Origins und `frame-src` für den Host. Erlaubte Origins aus `extension-origins` werden zusätzlich aufgenommen. Die Header müssen auf der Quelle gesetzt werden; Meta-Tags reichen nicht.

### 7. Versionierung und Aufbewahrung

Der URL-Block pinnt die **gespeicherte URL**, nicht eine Paketversion. Änderungen an der Quelle ändern das Beispiel; die Alternative bleibt. Der Paketblock behält seine exakte Version und Retention-Prüfung. Beide Modelle werden im Betrieb klar getrennt.

## Datenmodell

### `extension-origins`

| Feld | Typ | Zweck |
| --- | --- | --- |
| `origin` | text, unique | exakte Origin |
| `label` | text | Anzeigename |
| `enabled` | checkbox | aktive Freigabe |
| `note` | textarea | Begründung/Verantwortung |

Zugriff: admin-only. Keine öffentliche Lesequelle.

### `externalEmbed`-Block

| Feld | Typ | Zweck |
| --- | --- | --- |
| `url` | text, required | HTTPS-URL auf erlaubter Origin |
| `title` | text, required | sichtbarer Titel |
| `height` | number, 120–1600, Default 480 | feste Höhe |
| `component` | text | optionale Handbuch-Kennung |
| `alternativeTitle` | text | alternative Überschrift |
| `alternativeText` | textarea, required | lesbare Alternative |

Der Block wird über die bestehende Moduldefinition `arve.external-examples` registriert. Der Paketblock bleibt unverändert.

## Ablauf

1. Admin legt eine Origin in `extension-origins` an (z. B. `https://storybook.firma.ch`).
2. Autor wählt im Block `externalEmbed`, trägt URL, Titel, Alternative und Höhe ein.
3. Beim Speichern prüft der Server Origin, Sperre und URL-Schema.
4. Der Editor zeigt Vorschau und Header-Check; bei Framing-Verbot erscheint eine Warnung.
5. Das Portal rendert den iframe oder die Alternative; die Allowlist wird erneut geprüft.
6. Entfernt der Admin die Origin, wirkt die Sperre sofort im Portal; die Seite bleibt lesbar.

## Alternativen

- **Nur Paketblock:** zu voraussetzungsreich für den Alltag.
- **Freies URL-Feld ohne Allowlist:** zu unsicher; SSRF-/Framing-Risiko und keine administrative Kontrolle.
- **Proxy/Screenshot:** bricht Interaktion, Auth und Sicherheit; verworfen.
- **Nur Link-out:** sicher, aber kein eingebettetes Beispiel; bleibt Fallback.

## Offene Punkte

- Ob Autoren oder nur Admins URLs setzen dürfen, wird im Betrieb festgelegt; der Entwurf erlaubt Autoren auf erlaubten Origins.
- Ob die Allowlist zusätzlich URL-Präfixe unterstützt, bleibt eine spätere Erweiterung.
- Die Header-Prüfung ist beratend; ein echter Browser-Test gegen die Ziel-Origin bleibt notwendig.
