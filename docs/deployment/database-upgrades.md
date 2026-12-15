# Bestehende Datenbank aktualisieren

Neue, leere Datenbanken erhalten das vollständige Schema beim Erststart. Bestehende Installationen werden bewusst aktualisiert. Vorher die Datenbank sichern; die Skripte verwenden `DATABASE_URI`.

| Erweiterung | Prüfung | Anwenden |
| --- | --- | --- |
| Redaktioneller Status an Seiten und Versionen | Kein separater Vorschaumodus | `npm run db:editorial` |
| Rechte, Freigaben und Protokoll | `npm run db:publishing` | `npm run db:publishing -- --apply` |
| Gemeinsame Startseitenvorlage | `npm run db:home-template` | `npm run db:home-template -- --apply` |
| Optionale Contract-Zuordnungen | `npm run db:contract-bindings` | `npm run db:contract-bindings -- --apply` |
| Externe Quellen | `npm run db:external-links` | `npm run db:external-links -- --apply` |
| Dokumentierter Komponentenrelease | `npm run db:component-release` | `npm run db:component-release -- --apply` |
| Farbproben und Kontrastvergleiche | `npm run db:color-blocks` | `npm run db:color-blocks -- --apply` |
| Typografie- und Abstandsproben | `npm run db:type-spacing` | `npm run db:type-spacing -- --apply` |
| Komponentenproben für Varianten und Zustände | `npm run db:component-specimens` | `npm run db:component-specimens -- --apply` |
| Wiederverwendbare Layoutproben | `npm run db:layout-specimens` | `npm run db:layout-specimens -- --apply` |
| Systemmodulkonfiguration | `npm run db:module-configurations` | `npm run db:module-configurations -- --apply` |
| [Prüfnachweise, Kontotypen und Gespräche](editorial-updates.md#bestehende-installationen) | `npm run db:editorial-evidence` | `npm run db:editorial-evidence -- --apply` |
| Portable Block-IDs | `npm run db:page-block-ids` | `npm run db:page-block-ids -- --apply` |
| Profil-Kapitelzuordnung an Seiten | `npm run db:profile-chapter-key` | `npm run db:profile-chapter-key -- --apply` |
| Gesperrte Beispiel-Origins | `npm run db:extension-origin-blocks` | `npm run db:extension-origin-blocks -- --apply` |
| Paket-Beispielblock | `npm run db:extension-example` | `npm run db:extension-example -- --apply` |
| Contract-Dateisätze (DB) | `npm run db:contract-asset-sets` | `npm run db:contract-asset-sets -- --apply` |
| URL-Embeds und erlaubte Origins | `npm run db:external-embeds` | `npm run db:external-embeds -- --apply` |
| Versionierte Seitendarstellungen | `npm run db:presentation-pilot` | `npm run db:presentation-pilot -- --apply` |
| Suchmetadaten | `npm run db:search-metadata` | `npm run db:search-metadata -- --apply` |
| Löschmarken für Referenzsysteme | `npm run db:seed-tombstones` | `npm run db:seed-tombstones -- --apply` |
| Kanonische Seitenvorlagen (`overview`, `guide`, Freitext) | `npm run db:canonical-template-fields` | `npm run db:canonical-template-fields -- --apply` |
| Strukturrollen und Autoren-Skill-Felder | `npm run db:page-structure-roles` | `npm run db:page-structure-roles -- --apply` |
| Kapitelrollen, Startseiten und URL-Bildung | `npm run db:page-hierarchy` | `npm run db:page-hierarchy -- --apply` |
| Katalogkategorien und Katalogfelder | `npm run db:catalogue-categories` | `npm run db:catalogue-categories -- --apply` |

Nur fehlende Erweiterungen anwenden. Bei älteren Installationen zuerst die redaktionellen Statusfelder, danach Rechte und Freigaben ergänzen. Gibt es mehrere Benutzer und noch keinen Administrator, benötigt die Freigabe-Migration ausdrücklich `--administrator=ID`. Bestehende Inhalte und Veröffentlichungen bleiben erhalten; es werden keine historischen Freigaben erfunden.

Die Modulmigration ergänzt ausschliesslich die Sammlung für systembezogene Modulkonfigurationen und das Audit-Enum; die Block-ID- und Profilmigrationen ergänzen Felder an bestehenden Seiten und Blocktabellen. Bestehende Systeme ohne veröffentlichte Konfiguration bleiben im Legacy-Modus (bisheriges Verhalten).

## Bedeutung der Felder

Der redaktionelle Status ist unabhängig von der Veröffentlichung. Offene Seiten erhalten im Portal einen farbigen Rahmen und in der Navigation einen Punkt. Geprüfte Seiten haben keinen Indikator. Bei „Zu klären“ ist eine Notiz erforderlich. Systemkopien beginnen als Entwurf, ohne übernommene Klärungsnotizen oder Zuständigkeiten.

Der dokumentierte Komponentenrelease beschreibt den Zielstand des Handbuchs. Optionale Referenzbibliotheken ergänzen konkrete Plattform- und Bibliotheksversionen. Der Stand erscheint im Seitenkopf und über MCP, bestätigt aber keine technische Komponentenprüfung. Änderungen gelten im laufenden Portal sofort systemweit; die statische Website behält den letzten Export. Beim Kopieren eines Systems wird die Release-Zuordnung geleert.

Externe Quellen gehören zur Seitenversion und werden erst nach Veröffentlichung öffentlich beziehungsweise im statischen Export sichtbar.

## Docker

Einrichtung, Umgebungswerte und Ausführen der Skripte im Container stehen in der [Docker-Anleitung](docker.md). Der Containerstart selbst führt keine dieser Erweiterungen an einer bestehenden Datenbank aus.

[Zur Redaktion](../operations.md)

## Contract-Dateisätze und Freigabe

Die Dateisatzbindung `contractAssets` gehört zum Seiten-Freigabehash. Ein Wechsel verlangt Entwurf, Prüfung und erneute Veröffentlichung. Bereits veröffentlichte Seiten bleiben lesbar; bei einer alten, noch nicht auf die Dateisatzbindung bezogenen Freigabe den tatsächlichen Dateisatz vor der nächsten Veröffentlichung erneut prüfen. Keine automatischen Freigaben oder direkten Hash-Umschreibungen als Ersatz dafür verwenden. Bereits gespeicherte fremde oder nicht mehr zuordenbare Dateisätze werden auch beim öffentlichen Lesen und beim Export zurückgewiesen. Die Dateien bleiben in der Datenbank erhalten und können von Administratoren geprüft und auf der richtigen Seite neu hochgeladen werden. Dateisätze dürfen innerhalb desselben Systems von duplizierten Seiten wiederverwendet werden; für andere Systeme werden sie über den geprüften Import kopiert.

## Dauerhafte Systemzuordnung der Contract-Dateisätze

Vor dem Start der aktualisierten Anwendung an einer bestehenden Datenbank `npm run db:contract-asset-sets` als Vorschau ausführen, Bericht prüfen und mit `npm run db:contract-asset-sets -- --apply` anwenden. Der Befehl ergänzt jetzt auch `design_system_id` an den Dateisätzen und übernimmt die Zuordnung ausschliesslich aus vorhandenen Ursprungsseiten. Er ist wiederholbar und ändert weder Dateien noch Seiten oder Freigaben.

`unassignedAssetSets` meldet Altdateien ohne belegbare Ursprungsseite. Deren System wird nicht aus möglicherweise fehlerhaften Verknüpfungen geraten. Administratoren prüfen diese Fälle und laden die Dateien gegebenenfalls auf der richtigen Seite neu hoch. Zugeordnete Dateisätze bleiben nach dem Löschen ihrer Ursprungsseite in gültigen Kopien lesbar. Neue Installationen erhalten die Spalte bereits aus der Schema-Baseline.

Alte Freigabehashes werden beim Speichern nicht automatisch auf das neue Format gesetzt: zuerst einen Entwurf speichern, dann ausdrücklich „Geprüft“ setzen und veröffentlichen.
