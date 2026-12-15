---
title: UI Contracts verstehen
summary: Vergleiche die beschriebene Gestaltungsregel mit der technischen Vereinbarung und dem Nachweis für die Implementierung.
pageScope: global
pageType: guide
order: 45
keywords: Schaltfläche Button Revision Prüfnachweis
---

## Was passiert beim Speichern?

Ein Team möchte verhindern, dass ein zweiter Klick denselben Auftrag erneut auslöst. Drei Quellen beantworten dazu verschiedene Fragen.

| Quelle | Beispiel | Aussage |
| --- | --- | --- |
| Handbuch | Die Schaltfläche zeigt „Wird gespeichert“. | So soll die Person erkennen, dass ihr Auftrag läuft. |
| UI Contract, Revision B | Eine weitere Aktivierung während des Speicherns bleibt wirkungslos. | Dieses Verhalten erwartet das Team von der Komponente. |
| Prüfbericht zu Revision A | Eine Aktivierung wurde mit der Maus getestet. | Für B und für die Tastatur fehlt noch der Nachweis. |

Ein UI Contract kann Eigenschaften, Gestaltung, Verhalten und Anforderungen an die Barrierefreiheit strukturiert beschreiben. Arve lässt sich auch ohne solche Pakete verwenden.

## Das Verhalten nachweisen

Öffne die verwendete Paketversion. Löse das Speichern aus und aktiviere die Schaltfläche während des Vorgangs erneut. Wiederhole den Versuch mit der Tastatur. Prüfe am tatsächlichen Ergebnis, ob nur ein Auftrag entstanden ist. Eine geänderte Beschriftung allein beantwortet diese Frage nicht.

## Die Zuordnung lesen

Im Referenzhandbuch enthält der Markdown-Kopf unter `contract` die Bibliothek, die Komponente und die Revision der Regel. Unter `implementations` steht, welche Umsetzung sich auf welchen Stand bezieht. Stimmen die Revisionen nicht überein, kläre die Abweichung vor der Freigabe.

[Eine Referenz aktualisieren](wissen/referenz-pflegen.md) · [Plattformen vergleichen](wissen/frameworks.md)
