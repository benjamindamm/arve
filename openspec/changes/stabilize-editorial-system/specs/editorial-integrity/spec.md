## ADDED Requirements

### Requirement: P0 – Einheitliche Sperren für alle Seitenänderungen
Arve MUST für Seitenbaum, Editor, API, Vergleich und Wiederherstellung zuerst den Baum und danach die betroffenen Seiten in stabiler Reihenfolge sperren. Prüfung, Änderung und Protokollierung verwenden dieselbe Transaktion.

#### Scenario: Ein Entwurf wird während der Prüfung geändert
- **WHEN** ein neuer Entwurf vor der Entscheidung gespeichert wird
- **THEN** weist Arve die Entscheidung zum alten Prüfstand mit HTTP 409 ab und fordert eine erneute Prüfung an
- **AND** der neue Inhalt bleibt unverändert und ungeprüft

#### Scenario: Die Freigabe kommt zuerst
- **WHEN** die Freigabe zuerst abgeschlossen wird und anschliessend eine inhaltliche Änderung gespeichert wird
- **THEN** bleibt das Ereignis der geprüften Version zugeordnet und die neue Fassung hat keine Freigabe
- **AND** keine der beiden Reihenfolgen erzeugt einen Deadlock

#### Scenario: Zwei Personen verschieben Seiten gegeneinander
- **WHEN** zwei für sich zulässige Platzierungen gemeinsam einen Zyklus erzeugen würden
- **THEN** verhindert Arve die widersprüchliche Platzierung und der Test weist den Hierarchiekonflikt als Ursache nach

### Requirement: P0 – Rollen und Sichtbarkeit wahren
Arve MUST die Berechtigung serverseitig pro System durchsetzen. Redaktionsagenten erhalten getrennte Autorenkonten. Verbindliche Freigaben und Veröffentlichungen setzen Herausgeber- oder Administratorrechte voraus.

#### Scenario: Agent bearbeitet eine Seite
- **WHEN** ein Agent mit Autorenrechten einen Entwurf im zugeordneten System speichert und anschliessend Freigabe, Veröffentlichung oder Zugriff auf einen fremden Entwurf versucht
- **THEN** gelingt nur das Speichern im erlaubten System
- **AND** öffentliche Ausgaben einschliesslich Suche, MCP und statischem Export enthalten ausschliesslich veröffentlichte Inhalte

#### Scenario: Herausgeber prüft im CMS
- **WHEN** ein berechtigter Herausgeber ohne Administratorrolle einen Entwurf im eigenen System prüft
- **THEN** kann er im CMS freigeben und erhält dadurch keinen Zugang zum administrativen Frontendvergleich oder zur Entwurfsvorschau

### Requirement: P0 – Nur vollständige Entscheidungen speichern
Arve MUST Änderungsanforderung, Freigabe und Veröffentlichung an die geprüfte Fassung binden und Version, Inhalts-Hash und Ereignis gemeinsam bestätigen.

#### Scenario: Administrator fordert Änderungen an
- **WHEN** er die aktuelle Fassung mit einem gültigen Hinweis zurückgibt
- **THEN** enthält der Entwurf den Hinweis und den Klärungsstatus und die öffentliche Fassung bleibt gleich

#### Scenario: Reine Freigabe
- **WHEN** die Aktion „Nur freigeben“ erfolgreich ist
- **THEN** ist genau diese Fassung freigegeben und die Veröffentlichung bleibt unverändert

#### Scenario: Kombinierte Aktion scheitert nach dem ersten Schritt
- **WHEN** die Veröffentlichung nach einer innerhalb derselben Aktion vorgenommenen Freigabe fehlschlägt
- **THEN** werden beide Schritte und zugehörige Ereignisse zurückgerollt
