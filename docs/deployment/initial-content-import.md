# Eigene Seiten beim ersten Deployment importieren

**Status: geplant, noch nicht implementiert.** Der aktuelle Erststart importiert die mitgelieferte shadcn-Referenz. Zusätzlich soll ein Betreiber eigene Seiten als JSON mitbringen können. Danach ist die Datenbank der Arbeitsstand; das JSON ist die Ausgangsbasis.

## Vorgesehener Ablauf

```mermaid
flowchart TD
  A[Container startet mit .env] --> B[Konfiguration und JSON prüfen]
  B --> C[Neue Datenbank einrichten oder vorhandenes Schema verwenden]
  C --> D[shadcn-Referenz bei Bedarf einrichten]
  D --> E{Eigenes Seitenpaket bereits importiert?}
  E -->|Nein| F[System und Seiten gemeinsam importieren]
  F --> G[Importstand in der Datenbank festhalten]
  E -->|Ja| H[Bestehende Inhalte erhalten]
  G --> I[Portal, CMS und MCP starten]
  H --> I
```

1. Betreiber exportieren ein Handbuch oder bereiten ein Seiten-JSON vor. System, Titel, Hierarchie, Sortierung, Inhaltsblöcke und externe Links sind enthalten. Beziehungen verwenden Slugs, keine Datenbank-IDs.
2. Die Datei wird schreibgeschützt in den Container eingebunden und per `.env` ausgewählt. Das Image bleibt für verschiedene Installationen gleich.
3. Arve prüft das gesamte Dokument vor Inhaltsänderungen: Formatversion, erforderliche Felder, eindeutige Kennungen, Elternbeziehungen, Startseite, interne Links und optionale Abhängigkeiten.
4. Bei einer neuen Datenbank wird das Schema eingerichtet. Bestehende Datenbanken benötigen das passende Schema; der Import ist kein automatisches Datenbank-Upgrade.
5. Das Zielsystem und seine Seiten werden in einer Transaktion angelegt. Neue Datenbank-IDs werden zugeordnet; Verknüpfungen bleiben innerhalb des Zielsystems. Ein Fehler rollt diesen Import vollständig zurück.
6. Ein Importnachweis mit Systemkennung, Dateihash, Zeitpunkt und Seitenzahl wird in derselben Transaktion gespeichert.
7. Bei weiteren Starts bleibt das importierte System erhalten, einschliesslich aller redaktionellen Änderungen.

Die shadcn-Referenz bleibt unabhängig davon über `ARVE_BOOTSTRAP_REFERENCE` steuerbar. Das eigene Paket ist eine Ergänzung, kein automatischer Ersatz. Beide dürfen nicht dieselbe Systemkennung belegen. Ein fehlgeschlagener eigener Import verändert keine zuvor vorhandene Referenz.

## Vorgesehene Konfiguration

Diese Konfiguration beschreibt die geplante Schnittstelle; sie wird heute noch nicht ausgewertet:

```dotenv
ARVE_BOOTSTRAP_FILE=/bootstrap/system.json
```

Beispiel für die spätere Compose-Ergänzung:

```yaml
services:
  arve:
    environment:
      ARVE_BOOTSTRAP_FILE: /bootstrap/system.json
    volumes:
      - ./bootstrap/system.json:/bootstrap/system.json:ro
```

Der Dateipfad gehört in die Umgebung, nicht in den Anwendungscode. Es werden nur lokale eingebundene Dateien gelesen; kein automatischer Download fremder Quellen. Zugangsdaten und Benutzerkonten gehören nicht ins Seiten-JSON.

## Datenformat und Grenzen

Den vorhandenen Snapshot-Aufbau mit `format`, `system`, `pages`, `implementations` und `media` wiederverwenden, statt ein zweites Seitenmodell zu erfinden. Den Importkern von `reference:import` nutzen; der neue Einstieg darf weder eine shadcn-Kennung noch vorhandene Contracts voraussetzen. Zusätzlich wird ein systembezogener Export benötigt, da der bisherige Referenzexport auf shadcn ausgerichtet ist.

Die erste Ausbaustufe unterstützt Seiten und externe Links. Ohne Contracts bleibt der Import vollständig nutzbar. Angegebene Contracts müssen bereits in der Installation vorhanden sein; fehlende Referenzen werden vor dem Import gemeldet. Binäre Uploads gehören in ein späteres Paket mit Manifest und Prüfsummen, nicht als grosse Datenblöcke ins Seiten-JSON. Nicht unterstützte Medien werden ausdrücklich abgelehnt.

Eigene Seiten beginnen standardmässig als Entwurf. Eine Übernahme veröffentlichter Inhalte muss ein eigener ausdrücklicher Importmodus sein; er darf keine erfundene redaktionelle Freigabe erzeugen. Benutzer, Sitzungen und Versionshistorien werden nicht übertragen.

## Neustart und Konflikte

- **Gleiche Datei, vorhandener Importnachweis:** überspringen; keine Seitenänderung.
- **Datei nachträglich verändert:** nicht erneut anwenden; im Startprotokoll auf den abweichenden Hash hinweisen. Aktualisierungen erfolgen später bewusst, nicht durch Neustarts.
- **Zielkennung bereits ohne passenden Importnachweis vorhanden:** abbrechen statt überschreiben oder automatisch umbenennen.
- **Ungültige Datei oder fehlende Abhängigkeit beim Erstimport:** Start mit verständlichem Fehler abbrechen; keine teilweise importierten Seiten.

## Umsetzung und Abnahme

1. Snapshot-Prüfung und Importkern für beliebige Zielsysteme freilegen; separaten JSON-Prüfaufruf ohne Schreibzugriff anbieten.
2. Export eines gewählten Systems und Importnachweis ergänzen.
3. Den optionalen Erstimport nach der Schemaeinrichtung an den Containerstart anschliessen und `.env`-Beispiel sowie Compose ergänzen.
4. In einer kurzlebigen Datenbank prüfen: neues System, Hierarchie und Inhalte vollständig; fehlerhaftes Paket ohne Teilimport; identischer Neustart ohne Änderungen; redaktionelle Änderung nach Neustart erhalten; anderer Hash ohne Überschreiben; fehlende Contracts bei ansonsten unabhängiger Installation.

[Aktuelles Docker-Deployment](docker.md) · [Bisheriger Referenzimport](../handbook/reference-template.md)
