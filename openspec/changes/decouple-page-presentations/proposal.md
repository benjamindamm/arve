## Why

Die Abschnittsroute wählt hochwertige Darstellungen anhand von `system === shadcn`, festen Slugs und Blocknamen. Ein zweites System erhält dadurch nicht automatisch dieselbe Darstellung. Reihenfolge und Nachbarschaft von Blöcken werden teilweise als Datenbeziehung interpretiert. Das erschwert übertragbare Inhaltsblöcke und lässt redaktionelle Änderungen unerwartet die Darstellung verändern.

## What Changes

- Explizite, versionierte Bindung einer Seite an eine registrierte Darstellung statt Auswahl nach Systemname oder Seitenslug einführen.
- Darstellungen als Beitrag der gemeinsamen Plugin-Registry führen. Keine zweite Plugin-Architektur und keine dynamisch aus der DB geladenen React-Dateien.
- Generische Übersichten mit expliziten Karten, Vorschautypen und Seitenbeziehungen anbieten, statt benachbarte Rich-Text-Blöcke auszulesen.
- Vorhandene Seitentyp-Schlüssel aus einer gemeinsamen Definition für Admin, Servervalidierung und Bezeichnungen beziehen; keine frei erweiterbare Seitentyp-Sprache einführen.
- Bestehende Referenzdarstellungen mit einem ausdrücklich begrenzten Legacy-Adapter erhalten; keine pauschale Übertragung fester Beispielinhalte.

## Capabilities

### New Capabilities

- `page-presentation-bindings`: Seitendarstellungen unabhängig von Systemnamen.

### Modified Capabilities

Keine Baseline-Capability wird geändert. Das ist ein abgegrenzter Folgeentwurf zur noch nicht implementierten Basis-OpenSpec.

## Impact

Die Basis-OpenSpec liefert Plugin-Registry, Aktivierung, Profile und Blockadapter. Dieses Folgevorhaben behandelt die Auswahl und Struktur kompletter Seitendarstellungen. Es ersetzt weder deren Lifecycle noch die Profildefinition. Basis muss mindestens eine stabile Registry- und Publikationsschnittstelle bereitstellen.

Betroffene Quellen, Entscheidungen und Prüfungen: [design.md](design.md). Status: Dokumentationsentwurf, keine Umsetzung oder Freigabe.
