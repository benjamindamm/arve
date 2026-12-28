# Arve betreiben

Die öffentliche Dokumentation ist eine statische Website. Für die Redaktion betreibst du optional einen separaten Node-Dienst. Für den Dateibetrieb genügen ein dauerhaftes privates Verzeichnis und ein Inhaltsordner. Der Git-Adapter braucht zusätzlich Git und einen Zugriff auf das vereinbarte Repository.

| Aufgabe | Anleitung |
| --- | --- |
| Arve im eigenen Projekt installieren oder entfernen | [CLI und Assistent](cli.md) |
| Plain Storybook, Composition oder Portal starten | [Storybook](../storybook/README.md) |
| Dateien, Git, Konten und Rechte einrichten | [Studio](../storybook/studio/README.md) |
| Extern schreiben und Seiten validieren | [Quellformat](../storybook/studio/format.md) |
| Freigegebenen Stand exportieren, sichern und wiederherstellen | [Betrieb und Wiederanlauf](../storybook/studio/betrieb.md) |
| Die öffentliche Referenz bauen | [GitHub Pages](deployment/github-pages.md) |
| Alte Installation nachlesen | [Archiv](payload-einstieg.md) |

## Vor dem ersten Einsatz im Team

1. **Quellen festlegen.** Für jedes System ein eigenes Ziel und eine stabile ID wählen. Bestehende Dateien vor der Einrichtung sichern. Die Demo ist eine lokale Übungskopie mit automatischer Anmeldung.
2. **Zugriff prüfen.** Private Ablage und Kontendatei ausserhalb des Arbeitsbaums anlegen. Den Dienst an Loopback betreiben. Für ein Team die vorgesehene öffentliche Adresse, HTTPS, Zugriffsrechte und den vorgeschalteten Proxy prüfen. Portal und Studio separat bereitstellen.
3. **Arbeitsablauf erproben.** Eine Person ändert eine Seite extern. Eine zweite vergleicht, prüft und genehmigt. Eine konkurrierende Änderung am Ziel muss vor der Übernahme sichtbar werden. Anschliessend den Export auf die freigegebenen Dateien prüfen.
4. **Wiederanlauf üben.** Dienst stoppen, Sicherung erstellen, Prüfsumme getrennt aufbewahren und eine zweite Instanz in einem leeren Verzeichnis wiederherstellen. Beim Git-Adapter auch das externe Repository und die Verfügbarkeit der referenzierten Stände absichern.
5. **Ausgabe trennen.** Nur den geprüften Export und ausdrücklich freigegebene Storybooks ausliefern. Die private Arbeitskopie, Sitzungen, Protokolle und Nachweise gehören nie in die öffentliche Website.

Für einen Produktiventscheid zählen auch Aufgaben mit echten Redakteurinnen und Redakteuren, Tastatur, Screenreader und Touch-Geräten. Der [Prüfbericht](../openspec/changes/add-arve-studio/verification.md) nennt die bisher geprüften Fälle und Grenzen.
