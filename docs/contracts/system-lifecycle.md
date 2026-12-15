# Design-Systeme löschen und wiederherstellen

Für die Referenz und eigene Design-Systeme gelten dieselben Regeln. Auch das letzte System kann gelöscht werden. Bis das Team ein neues Handbuch veröffentlicht, bleibt die öffentliche Ausgabe leer. Die Redaktion kann weiterarbeiten.

## Löschen

Die Aktion steht im Admin unter **Design-Systeme → Eintrag → Design-System löschen** und ist nur für Arve-Administratoren sichtbar und ausführbar. Zur Bestätigung muss die exakte Systemkennung eingegeben werden, nicht der Anzeigename.

In **einer Transaktion** werden entfernt:

- Seiten des Systems inklusive aller Versionen,
- Implementierungen der Seiten,
- Contract-Bindings des Systems,
- Modulkonfiguration und ihre Versionen,
- Veröffentlichungsereignisse des Systems,
- Medien des Systems samt Dateien,
- Mitgliedschaften von Benutzern in diesem System,
- die Startseiten-Referenz und zuletzt das System selbst.

Vertragliche Dateisätze (`contract-asset-sets`) und installierte Beispielpakete sind bibliotheks- bzw. installationsweit und bleiben bestehen. Seiten, die auf externe Beispiele verweisen, verschwinden mit ihren Blöcken.

Danach entsteht eine **Löschmarke** (`seed-tombstones`) mit Kennung, Name, Zeitpunkt, ausführender Person und Zählern. Sie ist für Administratoren lesbar und verhindert, dass der Erststart das System aus dem Referenz-Seed wieder anlegt.

## Neustart und Wiederherstellen

Der Erststart ergänzt nur fehlende, nicht gelöschte Referenzsysteme. Ein gelöschtes System bleibt auch nach Neustart, Neuaufbau des Containers und erneutem Seed gelöscht.

Wiederherstellen ist ein ausdrücklicher Befehl und nur für Referenzsysteme aus dem mitgelieferten Snapshot möglich:

```sh
npm run reference:restore -- --system shadcn
```

Der Befehl entfernt die Löschmarke und legt das System aus dem Snapshot neu an. Eigene Inhalte, die vor dem Löschen im System lagen, sind nicht Teil des Snapshots und kommen nicht zurück; dafür ist ein Datenbank-Backup nötig.

## Grenzen

- Löschen ist endgültig. Ein Backup bleibt die einzige vollständige Wiederherstellung eigener Inhalte.
- Die Löschmarke ist kein Papierkorb: Sie enthält keine Seiteninhalte.
- Benutzer mit nur dieser Mitgliedschaft verlieren den Zugriff auf das System, das Konto bleibt bestehen.
- Die Migration `npm run db:seed-tombstones` (mit `--apply`) muss vor dem ersten Löschen auf bestehenden Datenbanken angewendet werden.
