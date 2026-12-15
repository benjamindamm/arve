# Archiv der bisherigen Arve-Installation

Seit dem 15. Dezember 2026 ist [Storybook mit optionalem Arve Studio](../README.md) der aktive Installationsweg. Die vorherige Anwendung bleibt für Bestandsinstallationen und Rückfragen in Git erhalten.

| Bestand | Geprüfter Stand |
| --- | --- |
| [Anwendung, Betriebshandbuch, Docker, Next.js, Payload, Datenbankmigrationen und frühere Prüfungen](https://github.com/benjamindamm/arve/tree/archive/payload-2026-12-15) | [e16fbec](https://github.com/benjamindamm/arve/commit/e16fbec55cd8d8931f87214262089435cf2b4cf0) |
| [Statische Kompatibilitätsdateien](https://github.com/benjamindamm/arve/tree/archive/pages-2026-12-15) | [a29932a](https://github.com/benjamindamm/arve/commit/a29932ad2ff1a46ddceaf916c54c640bc9e98930) aus [GitHub Pages](https://github.com/benjamindamm/arve/actions/runs/49652811982) |

## Einen früheren Stand nachlesen

Die Archive bleiben unverändert. Für eine getrennte Arbeitskopie eignet sich ein eigener Ordner ausserhalb des aktiven Projekts.

```sh
git clone --branch archive/payload-2026-12-15 --single-branch https://github.com/benjamindamm/arve.git arve-payload-archiv
git -C arve-payload-archiv rev-parse HEAD
```

Vergleiche den vollständigen Commit mit `e16fbec55cd8d8931f87214262089435cf2b4cf0`. Dort stehen der [frühere Einstieg](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/payload-einstieg.md) und die [Betriebsanleitung](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/deployment/docker.md). Für eine Wiederherstellung werden zusätzlich die eigenen gesicherten Daten, Medien, Konfigurationen und Zugänge benötigt. Verwende dafür eine isolierte Umgebung. Verbinde das Archiv nie direkt mit einer laufenden Redaktion.

## Was beim Wechsel erhalten bleibt

- Die öffentliche shadcn-Referenz hat [Markdown- und YAML-Quellen](../storybook/systems/shadcn/content/). Die ursprüngliche öffentliche Eingabe bleibt für den [Migrationsvergleich](../storybook/README.md#migration-und-nachweise) verfügbar.
- Die [öffentliche Website](deployment/github-pages.md) erhält die früheren Adressen, Downloads und den veröffentlichten MCP-Datenstand. Das Archiv enthält ausschliesslich bereits veröffentlichte Dateien. Neue Studio-Änderungen erscheinen dort nicht automatisch.
- Individuelle Datenbanken, Konten, private Entwürfe, Freigaben, Diskussionen und Medien sind kein Teil der Git-Archive. Für den Umstieg eines bestehenden Kunden braucht es ein eigenes Inventar und die fachliche Abnahme. Bis dahin bleibt genau eine Redaktion schreibend.

## Prüfung und Grenzen

Der Wechsel wurde mit einem frischen Checkout, installierten Lockfiles und einem separaten Dateiprojekt geprüft. Der Dienst wurde über die reguläre Startdatei mit einer eigenen Konfiguration gestartet. Nach einer Sicherung und Wiederherstellung blieb eine externe Änderung privat. Die frühere Sitzung verlor den Zugriff und der freigegebene Export blieb bytegleich. Der [Test](../storybook/studio/tests/production.mjs) läuft ohne externe Programme im Suchpfad.

Beim lokalen Vergleich mit dem GitHub-Artefakt fehlte keine der 7’607 Dateien. Alle 5’398 Kompatibilitätsdateien einschliesslich der 141 MCP-Dateien waren bytegleich. Nur drei generierte Storybook-Metadaten unterschieden sich. 116 Docs, 211 eingebettete Beispiele, 144 Startansichten und die vorhandenen Bedienabläufe für 96 Stories wurden im Browser geprüft. Der Vergleich des installierten MCP-Pakets umfasste 898 Abfragen.

Die [Prüfungen für die Website](deployment/github-pages.md) sichern die bisherigen Adressen und MCP-Antworten ab. Das ist eine Prüfung der öffentlichen Referenz. Für einen Kundenbetrieb stehen die eigenen Zugänge, Sicherungen, Freigaberegeln und ein Probelauf mit dem Redaktionsteam noch aus.
