# Seiten für den Erstimport

Eigene `system.json` hier ablegen und `ARVE_BOOTSTRAP_FILE=/bootstrap/system.json` in `.env.docker` setzen. Compose bindet dieses Verzeichnis schreibgeschützt ein. JSON-Dateien in diesem Verzeichnis werden weder in Git aufgenommen noch in das Docker-Image kopiert.

Vor dem Deployment prüfen:

```sh
npm run bootstrap:validate -- bootstrap/system.json
```

[Formatbeispiel](../docs/deployment/examples/system.json) · [Ablauf und Schutzregeln](../docs/deployment/initial-content-import.md)
