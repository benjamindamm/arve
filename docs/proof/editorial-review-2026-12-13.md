# Technisches Review der Arve-Redaktion

Stand 13. Dezember 2026 · Payload 3.93.0 · PostgreSQL 16

## Urteil

Die Redaktion ist in mehrere fachliche Teile gegliedert. Vergleich, Vorschau und das Modell für Änderungen sind weitgehend eigenständig. Schreibvorgänge hängen dagegen von der Reihenfolge der Payload-Hooks, der Versionsverwaltung und dem PostgreSQL-Adapter ab. Ein Update sollte erst nach den unten beschriebenen Prüfungen in die gemeinsame Entwicklung übernommen werden. Dieses Review prüft die installierte Version. Es enthält keinen Versionswechsel.

## Prioritäten

### P0 vor dem nächsten Update

1. **Sperren in eine einheitliche Reihenfolge bringen.** Beim Speichern nimmt [Pages](../../src/collections/Pages.ts#L31) zuerst die [Baumsperre](../../src/access/page-hierarchy.ts#L21) und dann die [Seitensperre](../../src/access/publication.ts#L26). Die [Entscheidung im Vergleich](../../src/app/(docs)/redaktion/aenderungen/[id]/entscheidung/route.ts#L32) nimmt zuerst die Seitensperre und ruft danach `payload.update` mit denselben Hooks auf. Beim gleichzeitigen Speichern derselben Seite können beide Transaktionen aufeinander warten. PostgreSQL kann dann einen Vorgang abbrechen. Das ist ein Befund aus dem Code. Im laufenden System wurde kein Konflikt provoziert. Eine gemeinsame Funktion sollte beide Sperren in derselben Reihenfolge nehmen. Ein Integrationstest sollte Speichern und Freigeben parallel auslösen und eine veraltete Freigabe mit 409 abweisen.
2. **Seitenbaumtest wieder aussagekräftig machen.** [Das Testskript](../../scripts/page-tree.integration.ts#L17) scheitert bereits bei der ersten veröffentlichten Seite ohne Seitentyp. Die folgenden Prüfungen für Rollen, Verschieben, Zyklen und konkurrierende Änderungen laufen dadurch nicht. Testdaten nach der aktuellen Hierarchie mit Seitentyp und passenden Strukturrollen aufbauen. Bei den Zyklustests auch den Ablehnungsgrund prüfen, damit eine ungültige Elternrolle keinen erfolgreichen Zyklustest vortäuscht.
3. **Die menschliche Freigabe über getrennte Konten absichern.** [Rollen](../../src/access/permissions.ts) und [Freigabe](../../src/access/publication.ts#L40) prüfen Berechtigungen und Inhalt. Sie unterscheiden dabei weder Mensch und Agent noch zwingend Autor und Prüfer. Ein Agent mit Herausgeberrechten kann somit auch freigeben. Für Redaktionsagenten eigene Autorenkonten je System verwenden. Ein verbindliches Vier-Augen-Prinzip wäre eine zusätzliche Produktentscheidung. Der Frontendvergleich ist aktuell Administratoren vorbehalten, auch wenn Herausgeber im CMS freigeben können.

### P1 für die Updatefestigkeit

- **Payload-Zugriffe hinter kleinen Adaptern bündeln.** [transactionLock](../../src/access/transaction-lock.ts#L6) greift auf `db.sessions[id].db` zu und verlangt eine laufende Transaktion. Bei einer Änderung der Adapterstruktur können Schreibvorgänge mit 500 ausfallen. Die Sperre darf dann keinesfalls still entfallen. [restoreAsDraft](../../src/access/restore-draft.ts) nutzt eine eigene Route am Versionspfad und die Operation `restoreVersionOperation`. [publication.ts](../../src/access/publication.ts#L96) erwartet im After-Change-Hook bereits eine neue Version mit `latest`. Diese Annahmen mit einer echten HTTP-Wiederherstellung, dem Versionsknopf im CMS und einem Abgleich von Ereignis, Version und Inhalts-Hash testen.
- **Entscheidungen getrennt von der Darstellung ausführen.** Der Endpunkt ruft unter der Seitensperre erneut [reviewData](../../src/docs/review/data.ts#L44) auf. Diese Funktion authentifiziert erneut, übernimmt die bereits offene Transaktion nicht und lädt unter anderem beide Seitenbäume, persönliche Einstellungen und Pakete. Für die Prüfung des aktuellen Stands eine gemeinsame Lesefunktion mit übergebenem Request verwenden. Listenansicht, persönliche Notizen und Entscheidungslogik getrennt halten. Die Prüfung aller relevanten Abhängigkeiten des Stands muss erhalten bleiben.
- **CMS-Layout isolieren.** [Seitennavigation](../../src/admin/page-tree-links.tsx) und [Skill-Auswahl](../../src/admin/authoring-skill-select.tsx) verwenden Payload-Komponentenplätze und Hooks. [editor.css](../../src/admin/editor.css) setzt zusätzlich interne Klassen wie `.doc-controls__wrapper` und `.nav` voraus. Diese Regeln gesondert auf die Seitenbearbeitung begrenzen und mit echten Browserprüfungen absichern. Das direkt importierte `@payloadcms/ui` wird zurzeit nur indirekt installiert. Als direkte Abhängigkeit passend zu den übrigen Payload-Paketen deklarieren.
- **Prüfungen schon bei Pull Requests ausführen.** [publishing.yml](../../.github/workflows/publishing.yml) prüft unter anderem Veröffentlichung und Seitenbaum. [release.yml](../../.github/workflows/release.yml#L85) führt zusätzlich die Review-Regressionen aus. Diese sowie Modell- und Aktionstests bereits beim Pull Request ausführen. Ein isolierter HTTP-Test sollte die Entscheidungsroute für Anfordern, Freigeben und Veröffentlichen samt veraltetem Stand, fehlender Berechtigung und Rollback prüfen.

### P2 für Wartbarkeit und Skalierung

- [Änderungsmodell](../../src/docs/review/model.ts) und [Vorschauzuordnung](../../src/docs/review/frame.ts) getrennt halten. Die Zuordnung nutzt stabile Blockkennungen, teilweise auch CSS-Klassen der Arve-Seite. Bei Rendereränderungen die Sprungziele prüfen und möglichst explizite Datenattribute verwenden.
- Die [Liste](../../src/docs/review/data.ts#L81) liest ohne Seitenbegrenzung vollständige veröffentlichte Seiten und Entwürfe. Laufzeit und Speicherverbrauch an einem grossen isolierten Bestand messen. Erst danach Projektionen oder seitenweise Berechnung einführen.
- [Persönliche Notizen](../../src/docs/review/comparison.tsx#L170) liegen in Payload-Präferenzen. Die verbindliche Entscheidung steht getrennt im [Ereignisprotokoll](../../src/collections/PublicationEvents.ts). Der Prüfstand enthält die Build-ID. Auch ein reines Layout-Update kann deshalb frühere persönliche Prüfungen als veraltet kennzeichnen. Diese konservative Regel beibehalten, bis eine verlässliche Kennung für darstellungsrelevante Änderungen existiert.

## Was bei einem Versionswechsel nachzuweisen ist

1. Kandidatenversion und alle Payload-Pakete zusammen in einer isolierten Umgebung installieren. Generierte Typen und Import Map auf Änderungen prüfen. Für bestehende Daten eine separate Kopie mit dem vorgesehenen Migrationsweg verwenden.
2. Neue und migrierte Datenbank prüfen. Autoren dürfen nur eigene Systementwürfe schreiben. Eine Änderung nach Freigabe muss die Freigabe aufheben. Wiederherstellen erzeugt einen Entwurf. Portal, Suche, MCP und Export dürfen keine unveröffentlichten Inhalte ausgeben.
3. CMS und Frontend mit zwei Systemen prüfen. Im Browser Seitenbaum, Dashboard, Vergleich, Sprungmarken, Notizen, Vorschau, Menü, Formularfelder und Speichern bei 320, 390, 768, 1024 und 1440 Pixeln prüfen. Schreibtests nur in der isolierten Instanz durchführen.
4. Vor dem Wechsel ein rückspielbares Datenbank-Backup und den vorherigen App-Stand bereitstellen. Eine Rückkehr zum alten Container allein macht Schemaänderungen nicht rückgängig.

## Geprüfter Stand

- Produktionsbuild, `npm run typecheck` und 25 ausgewählte Tests zu Redaktion, Navigation, Veröffentlichungsregeln, Hierarchie und Editor bestanden.
- `npm run check:publishing:db` und `npm run check:review-regressions:db` bestanden in einem separaten, anschliessend entfernten PostgreSQL-Container. `npm run check:page-tree:db` brach dort mit „Struktur: Seitentyp fehlt“ ab.
- Im angemeldeten Browser wurden eine Seite mit Entwurf und eine veröffentlichte Seite aus zwei Systemen geprüft. Bei 320, 390, 440, 600, 760, 840, 1024, 1280 und 1440 Pixeln blieben die sichtbaren Eingaben einschliesslich geöffneter Abschnittskennung im Seitenbereich. Die Skill-Auswahl war bei 320 Pixeln vor der Änderung 446 Pixel breit, danach 273 Pixel. Bei geschlossener Navigation entsprach die Dokumentbreite auf beiden Seiten der verfügbaren Breite. Lange Optionsnamen werden im geschlossenen Auswahlfeld abgekürzt.
- In der laufenden Redaktion wurden keine Formulare gespeichert und keine Freigaben ausgelöst. Die Messung umfasst die sichtbaren Felder der geprüften Ansichten. Weitere Feldtypen und alle denkbaren Blockkombinationen sind damit nicht abgedeckt.
