# Basis-Schema

`scripts/schema/baseline.sql` enthält das vollständige Datenbankschema für eine **leere** Datenbank. Der Erststart spielt es einmal ein und führt danach den Referenz-Seed aus. Das ist deutlich schneller als der Entwicklungs-Schema-Push und im Betrieb deterministisch.

- Nur auf einer leeren Datenbank anwenden. Bestehende Installationen erhalten Änderungen ausschliesslich über die additiven `db:*`-Migrationen.
- Die Datei wird nicht automatisch aus dem Code erzeugt. Nach Änderungen an Collections, Feldern, Blöcken, Indizes oder Relationen neu erzeugen.
- `scripts/lib/schema-baseline.ts` prüft nach dem Einspielen eine bekannte Spalte (`pages.search_metadata`) und bricht mit einer klaren Meldung ab, wenn die Datei veraltet ist.

## Neu erzeugen

Voraussetzungen: eine wegwerfbare Datenbank, `pg_dump` aus PostgreSQL 16 oder neuer.

```sh
# 1. Wegwerfbare Datenbank und isoliertes Schema anlegen (nur Entwicklungsdatenbank).
BOOTSTRAP_DATABASE_URI='postgresql://…/arve_baseline_work' \
  node --import tsx scripts/bootstrap-handbook.ts --apply --initialize-schema \
  --schema handbook_bootstrap_baseline_next

# 2. Schema ohne Daten exportieren.
pg_dump --schema=handbook_bootstrap_baseline_next --schema-only \
  --no-owner --no-privileges "$DATABASE_URI" > /tmp/arve-baseline.sql

# 3. Auf das öffentliche Schema normalisieren.
node scripts/normalize-schema-baseline.mjs /tmp/arve-baseline.sql scripts/schema/baseline.sql
```

Danach den Erststart gegen eine frische Datenbank prüfen:

```sh
npm run check:reference:start
```

Die Prüfung legt eine temporäre Datenbank an, spielt das Basis-Schema ein, seedet die Referenz und prüft den Neustart ohne Duplikate.
