# Einstieg für das nächste Modell

**Stand:** 8. Dezember 2026. **Status:** Spezifikationsentwurf, keine Implementierung.

## Auftrag und Grenze

Arve soll gemeinsam nutzbare Handbuchstrukturen und pro Design-System zuschaltbare Funktionen erhalten. Unternehmen sollen eigene Darstellungen und echte Komponentenbeispiele getrennt bereitstellen können, ohne für jedes System das öffentliche Arve-Image zu verändern.

Der aktuelle Auftrag lautet ausschliesslich: analysieren und als OpenSpec festhalten. Keinen Anwendungscode, keine Datenbank, keine Releases und keine laufenden Installationen ändern. Commit und Push sind ebenfalls nicht Bestandteil dieses Auftrags. Eine spätere ausdrückliche Implementierungsanweisung kann diese Grenze erweitern.

## In dieser Reihenfolge lesen

1. Diese Datei: Begriffe, Grenzen und Übergabe.
2. [proposal.md](proposal.md): Ziel und Umfang.
3. [analysis.md](analysis.md): belegter Ist-Zustand mit gezielten Quellverweisen.
4. [design.md](design.md): Entscheidungen, Datenmodell und Migrationsweg.
5. [specs/](specs/): nur die für die beauftragte Phase relevanten Anforderungen.
6. [tasks.md](tasks.md): Umsetzung in Abhängigkeitsreihenfolge; alle Aufgaben sind offen.
7. [verification.md](verification.md): tatsächlich ausgeführte Dokumentprüfungen und ihre Grenzen.

Bei Widersprüchen haben aktuelle Nutzeranweisungen Vorrang. Danach gelten die normativen Anforderungen in `specs/`; technische Beispiele in `design.md` sind keine zusätzliche Implementierungsfreigabe. Einen Widerspruch zuerst benennen, nicht stillschweigend eine Anforderung löschen.

## Begriffe nicht vermischen

| Begriff | Bedeutung | Beispiel |
| --- | --- | --- |
| Thema / Kapitel | Fachliche Gliederung einer Dokumentation | Farben, Animation, Interaktion |
| Seitentyp | Inhaltlicher Zweck und Autorenfragen | Grundlage, Layout, UX-Pattern, Komponente |
| Strukturprofil | Versionierte Empfehlung für Kapitel, Seitentypen und Module | Gemeinsames Unternehmenshandbuch |
| Modul / Arve-Plugin | Zusammengehörige Fähigkeit; ein natives Payload-/Arve-Plugin liefert registrierte Beiträge, die pro System genutzt werden | Farbproben, UI Contracts, externe Beispiele |
| Inhaltsblock / Baustein | Konkrete Verwendung eines vom Plugin oder Kern gelieferten Blocktyps auf einer Seite | Kontrastvergleich mit eigenen Werten |
| Externes Erweiterungspaket | Separat bereitgestellte Definitionen und Browser-Beispiele | Angular-Beispiele aus einer Unternehmensbibliothek |
| Aktivierung | Freigegebene Konfiguration eines Moduls für genau ein System | Externe Beispiele für System A aktiviert |

Eine Seite über Farben muss auch ohne das Modul für interaktive Farbproben möglich bleiben. Ein ausgeschaltetes Komponentenproben-Modul darf nicht das ganze Kapitel Komponenten löschen. Eine gemeinsame Gliederung bedeutet keine gemeinsam kopierten Fachtexte.

Ein Plugin kann mehrere Inhaltsblöcke liefern oder eine reine Integration sein. Native Payload-Plugins werden beim Build registriert; ihre Nutzung wird pro System freigegeben. Externe Beispielpakete liefern keine neuen Server-Plugins. Details: [design.md](design.md).

## Festgelegte Leitplanken

- Der Handbuchkern bleibt verfügbar: Seiten, Hierarchie, Text, Quellen, Rollen, Freigaben, Versionen, Export und lesender MCP.
- Das Standard-Image enthält die nativen Module und den allgemeinen Anschluss für externe Beispiele. Umschalten verändert kein Datenbankschema.
- Neue native React-/Payload-Implementierungen benötigen weiterhin einen Arve-Build. Das jetzige Image 0.3.0 hat den neuen Anschluss noch nicht.
- Unternehmenscode läuft nicht als nachgeladenes Node-Plugin im Arve-Server. Externe Beispiele laufen in einer getrennten Browser-Umgebung.
- Vorhandene Blocktypen, Datenpfade, IDs, URLs, Contracts und Veröffentlichungen erhalten. Kein Umbenennen oder Neusetzen des shadcn-Bestands.
- Deaktivieren stoppt neue Verwendung und aktive Integrationsausführung. Vorhandene Dokumentation bleibt mit ihrem veröffentlichten Inhalt und einer lesbaren Alternative erreichbar. Zurückziehen von Seiten ist eine separate, bewusste Veröffentlichungshandlung.
- Eine Erweiterung darf weder CMS-Rechte noch Freigaben erteilen. Modulaktivierung ist keine Datenschutz- oder Mandantengrenze.
- Eine Darstellung braucht veröffentlichte semantische Daten. Ein Agent soll nicht HTML oder einen iframe erraten müssen.
- Kein `latest` für freigegebene Modul-/Paketbindungen, keine stille Paketaktualisierung.
- Ohne neue Nutzerfreigabe weder bestehende Pakete aus dem Internet installieren noch eigene Anwendungssysteme anlegen. Die spätere Umsetzung hat dafür explizite Aufgaben.

## Verhindere diese Fehlinterpretationen

1. **Ein OpenSpec-Status von 4/4 bedeutet nur, dass Dokumente existieren.** Er bedeutet nicht, dass das Modulsystem funktioniert.
2. Ein Payload-Plugin in der Config ist noch kein zur Laufzeit schaltbares Systemmodul.
3. `admin.condition` oder versteckte Felder sind keine API-Rechteprüfung.
4. Ein Modulschalter ist kein Auftrag, Tabellen, Spalten, Seiten oder Versionsstände zu entfernen.
5. Ein deaktiviertes Modul darf weder seine Inhalte still aus einem Export verlieren noch aktuelle MCP-Snapshots unverändert erscheinen lassen.
6. Ein Textfallback ist kein Nachweis, dass eine echte Komponente ausgeführt oder auf allen Plattformen verfügbar ist.
7. Ein Manifest-Hash schützt nicht automatisch die später vom Browser geladenen Remote-HTML-/JS-Bytes. Paketablage und Versions-URLs müssen ebenfalls unveränderlich betrieben werden.
8. Eine native Angular-Komponente läuft im Angular-Beispielprojekt. Arve muss sie nicht in eine React-Komponente umwandeln oder Angular Elements verlangen.
9. „Modul einschalten“ erzeugt nicht automatisch Kapitel oder Beispieltexte. Strukturprofile erzeugen nur nach bestätigter Vorschau leere Entwürfe.
10. Nie das Gesamtprojekt oder historische Agentenruns vorsorglich einlesen. Die Analyse verweist auf die benötigten Stellen.

## Abgegrenzte Folgevorhaben

Weitere belegte Entkopplungen stehen in der [Modularisierungsübersicht](../../modularity-roadmap.md): Seitendarstellungen, redaktionelle Suchmetadaten und paketierbare Autoren-Skills. Sie ergänzen die Basis, ersetzen aber weder ihre Registry noch ihre Lebenszyklusregeln. Nicht nebenbei mitimplementieren.

## Wenn später implementiert wird

Nur die ausdrücklich beauftragte Phase aus `tasks.md` umsetzen. Ohne engeren Auftrag ist Phase 1 der kleinste sinnvolle Durchstich; nicht gleichzeitig das gesamte Plugin-Ökosystem bauen. Vorher offene Entscheidungen prüfen. Die Aufgaben werden erst nach tatsächlicher Implementierung und passenden Prüfungen abgehakt.

Eine Übergabe nennt: bearbeitete Phase, geänderte Dateien, tatsächlich ausgeführte Prüfungen, verbliebene Lücken und Datenbank-/Paketkompatibilität. Historische Prüfungen sind kein Beleg für neuen Code. Werkraum und andere lokale Testsysteme bleiben ausserhalb von Git.

## OpenSpec prüfen

```sh
openspec validate add-design-system-modules --strict --no-interactive
openspec status --change add-design-system-modules
```

Arve-Funktionstests stehen in `tasks.md`. Dieser Entwurf hat sie weder implementiert noch als neue Modulprüfungen ausgeführt.
