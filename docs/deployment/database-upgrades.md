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

Nur fehlende Erweiterungen anwenden. Bei älteren Installationen zuerst die redaktionellen Statusfelder, danach Rechte und Freigaben ergänzen. Gibt es mehrere Benutzer und noch keinen Administrator, benötigt die Freigabe-Migration ausdrücklich `--administrator=ID`. Bestehende Inhalte und Veröffentlichungen bleiben erhalten; es werden keine historischen Freigaben erfunden.

## Bedeutung der Felder

Der redaktionelle Status ist unabhängig von der Veröffentlichung. Offene Seiten erhalten im Portal einen farbigen Rahmen und in der Navigation einen Punkt. Geprüfte Seiten haben keinen Indikator. Bei „Zu klären“ ist eine Notiz erforderlich. Systemkopien beginnen als Entwurf, ohne übernommene Klärungsnotizen oder Zuständigkeiten.

Der dokumentierte Komponentenrelease beschreibt den Zielstand des Handbuchs. Optionale Referenzbibliotheken ergänzen konkrete Plattform- und Bibliotheksversionen. Der Stand erscheint im Seitenkopf und über MCP, bestätigt aber keine technische Komponentenprüfung. Änderungen gelten im laufenden Portal sofort systemweit; die statische Website behält den letzten Export. Beim Kopieren eines Systems wird die Release-Zuordnung geleert.

Externe Quellen gehören zur Seitenversion und werden erst nach Veröffentlichung öffentlich beziehungsweise im statischen Export sichtbar.

## Docker

Einrichtung, Umgebungswerte und Ausführen der Skripte im Container stehen in der [Docker-Anleitung](docker.md). Der Containerstart selbst führt keine dieser Erweiterungen an einer bestehenden Datenbank aus.

[Zur Redaktion](../operations.md)
