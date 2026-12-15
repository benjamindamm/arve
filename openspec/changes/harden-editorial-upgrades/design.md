# Was bei einem Payload-Update stabil bleiben muss

## Ist-Zustand

[Redaktionsregeln](../../../src/editorial/) und [Vergleichsmodell](../../../src/docs/review/model.ts) arbeiten bereits ohne CMS-Importe. Der [Entscheidungsdienst](../../../src/docs/review/decide.ts) kennt Payload-Transaktionen, Requests, Fehler und Schreiboperationen. Die [Sperre](../../../src/access/transaction-lock.ts) benötigt eine interne PostgreSQL-Verbindung. [Versionsadapter](../../../src/access/publication-version.ts), [Hooks](../../../src/access/publication.ts) und [Wiederherstellung](../../../src/access/restore-draft.ts) hängen von Payloads Operationsfolge ab. Die [Editorstile](../../../src/admin/payload-page-controls.css) kennen das DOM von Payload und Monaco.

## Zielbild und Grenzen

Arve besitzt die Anwendungsfälle und ihre fachlichen Tests. Payload bleibt für Authentifizierung, Formulare, Speicherung und Versionsverwaltung zuständig. Es gibt weiterhin ein Versionsarchiv. Ein Wechsel der internen Payload-Schnittstellen bei unverändertem Fachverhalten soll nur Adapter, deren Konfiguration und Integrationstests betreffen.

| Arve-Schnittstelle | Verantwortung des Adapters |
| --- | --- |
| Sitzung | Authentifizierte Kennung, Kontotyp, Systemmitgliedschaften und Berechtigungen verlässlich ermitteln. |
| Dokumente | Fassungen und verwendete Ressourcen lesen, erwartete Revision prüfen, gezielt speichern. |
| Versionen | Konkrete gespeicherte Revision nachweisen und als ungeprüften Entwurf wiederherstellen. |
| Transaktion | Verbindung, Sperren, Abschluss und Abbruch kapseln. Verschachtelte Schritte übernehmen den Kontext des äusseren Vorgangs. |
| Ereignisse | Prüfnachweis und Akteur zusammen mit der fachlichen Änderung dauerhaft speichern. |

Die Anwendungsdienste kennen Arve-Daten und fachliche Fehler. Nur Adapter übersetzen Payload-Typen, Hook-Argumente, generierte Typen, HTTP-Status, Datenbankdetails und CMS-Komponenten. Die Importprüfung umfasst indirekte Abhängigkeiten. CMS-Hooks rufen dieselben Regeln wie API und Vergleich auf. Der Transaktionsadapter darf bei fehlender Verbindung weder separat schreiben noch die Sperre überspringen.

## Welche Fassung gilt als geprüft?

Der [heutige Vergleich](../../../src/docs/review/data.ts) berücksichtigt aufgelöste Beispiele, verwendet für andere Blöcke aber überwiegend gespeicherte Daten. Das [Rendering](../../../src/docs/content.tsx) kann bei geändertem Modulzustand eine Ersatzdarstellung zeigen. Das erklärt die Gegenprobe des Reviews.

Vorgeschlagen sind drei getrennte Nachweise.

1. **Fachlicher Inhalt.** Vollständiger, versioniert normalisierter Hash pro Dokumentart. Zulässige Unterschiede durch generierte Felder, Beziehungsdarstellung und Speicherformat explizit testen. Neue fachliche Felder verlangen eine Entscheidung über die Aufnahme. Gekürzte Anzeige-IDs dürfen keine Freigabe begründen.
2. **Ausgabe.** Geordnete Liste der tatsächlich verwendeten Module und Zustände, Medien samt Datei- und Metadatenrevision, Darstellungsbindungen, Paketversionen und Integrität, Zielpfade, verwendeten Zielinhalte und externen Ressourcen. Direkt und indirekt verwendete Beziehungen mit Zyklenschutz auflösen. Eine URL allein belegt keinen unveränderten Inhalt. Externe Inhalte brauchen einen verifizierbaren Stand oder eine ausdrücklich ausgewiesene statische Ersatzdarstellung. Keine unkontrollierten Netzabrufe innerhalb einer Schreibtransaktion.
3. **Entscheidung.** System, Dokument, konkrete Ausgangs- und Ergebnisversion, Inhalts- und Ausgabenachweis, verantwortliches Konto, Kontotyp, Zeitpunkt und gegebenenfalls Auftrag festhalten. Redaktionelle Statusfelder, die durch die Entscheidung selbst entstehen, dürfen den eigenen Nachweis nicht entwerten.

**Vorschlag zur Gültigkeit:** Jede relevante Änderung macht die persönliche Prüfung veraltet und sperrt die Verwendung der bisherigen Freigabe für eine neue Veröffentlichung. Bei unbekannter Wirkung gilt dieselbe Regel. Die Build-ID bleibt bis zum Nachweis einer gleichwertigen Rendererkennung konservativ wirksam. Bereits veröffentlichte Seiten bleiben erreichbar. Änderungen an ihrer Ausgabe werden als erneuter Prüfbedarf sichtbar. Historische Freigaben bleiben nachvollziehbar. Alte Freigaben ohne vollständigen Nachweis erfordern vor erneuter Veröffentlichung eine menschliche Prüfung.

Unter der Sperre den Stand neu auflösen. Konkurrierende Abhängigkeitsänderungen bis zum Abschluss durch gemeinsame Sperren oder atomare Revisionsbedingungen erkennen. Nach dem Speichern Dokument und Version normalisiert vergleichen, dann Ereignis schreiben. Abweichende oder mehrdeutige Nachweise rollen den gesamten Vorgang zurück. Die Liste dient der Orientierung. Ihre Daten dürfen keine Veröffentlichung autorisieren.

## Rechte und Zusammenarbeit

Die folgenden Produktentscheidungen sind Vorschläge des Folgeentwurfs. Das bisherige Admin-Modell bleibt bis zur geprüften Umstellung wirksam.

| Konto | Frontend-Zugriff im erlaubten System | Verbindliche Entscheidung |
| --- | --- | --- |
| Leser | Veröffentlichte Inhalte | Keine |
| Autor | Eigene oder ausdrücklich zugewiesene Entwürfe mit zugehörigem Vergleich | Keine |
| Menschlicher Herausgeber | Redaktion des zugeordneten Systems | Prüfen, zurückgeben, freigeben und veröffentlichen |
| Menschlicher Administrator | Systemübergreifend | Wie Herausgeber, mit separat protokollierter Ausnahmemöglichkeit |
| Agent | Auf autorisierte Autorenaufträge begrenzt, auch bei fehlerhafter Rollenzuweisung | Keine Freigabe oder Veröffentlichung |

Kontotyp und Auftragszuordnung stammen aus vertrauenswürdiger serverseitiger Verwaltung. Keine Selbstzuweisung oder Ableitung aus E-Mail, Browser oder Client-Flags. Bestehende Konten vor Aktivierung prüfen. Ungeklärte Zuordnungen sperren verbindliche Entscheidungen. Lokale Importpfade bleiben auf betriebliche Vorgänge beschränkt. Bestehende Regeln etwa für Modulkonfigurationen gelten weiter.

Das optionale Vier-Augen-Prinzip je System verlangt eine andere menschliche Person als die inhaltlich bearbeitende Person. Eine ausdrücklich erlaubte administrative Ausnahme erfordert Grund, Zeitpunkt und betroffene Fassung. Sie hebt weder das Agentenverbot noch die Standprüfung auf. Kontotypen belegen die Kontozuordnung. Getrennte Zugangsdaten und der Schutz menschlicher Sitzungen bleiben betrieblich erforderlich.

[Portalvorschau](../portal-editorial-preview/proposal.md) und [Redaktionshilfe](../document-editorial-review/proposal.md) bei P1.5 synchronisieren. Vorher keine Ausweitung der Frontend-Rechte. Systembezogene Redaktion begründet keine allgemeine Mandantentrennung.

## Einführung und Rückweg

- Vor Änderungen die zwei Gegenproben als Regressionstests sichern. Prüfworkflow und Adapter zuerst mit der bestehenden Version etablieren. Den ersten echten Versionswechsel in einer separaten Änderung prüfen.
- Felder für Nachweise, Kontoarten, Zuordnungen und Gespräche additiv mit Vorschau, expliziter Migration und Wiederholbarkeit einführen. Keine automatische Einstufung alter Konten als Mensch. Bestehende Inhalte, Notizen und Ereignisse weder nachträglich umdeuten noch überschreiben. Kein Schema-Push auf vorhandene Bestände.
- Neue Schreibbedingungen vorab den Agentenclients und CMS-Formularen verfügbar machen. Nach Umstellung fehlende Ausgangsstände bei Änderungen ablehnen. Neue Dokumente und explizite Importe gesondert behandeln.
- Optimierungen erst nach Gleichheits- und Lastprüfung aktivieren. Bei Fehlern zur bisherigen Sperrstrategie und vollständigen Berechnung zurückkehren. Für App und Daten gilt die [Anleitung zur Rücksicherung](../../../docs/deployment/editorial-updates.md).
