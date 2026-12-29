# Übersichten nach einer Migration prüfen

Diese Abnahme ergänzt die [Nutzungswege](wege-durch-arve.md) und den [Vertrag für die sechs Vorlagen](../contracts/overview-templates.md). Ziel ist, dass ein Team seine Fragen mit dem Handbuch weiterhin beantworten kann. Ein Neuaufbau muss auch mit eigenen, anders benannten Quellen gelingen.

## Vergleichsstand

Der frühere [Systemstart](https://github.com/benjamindamm/arve/blob/e16fbec5/src/docs/system-home.tsx) verband Aufgaben, Icons, Linkgruppen und Kapitel. Ein Teil der Darstellung entstand erst beim Rendern. Im [Archiv der veröffentlichten Seiten](https://github.com/benjamindamm/arve/tree/a29932ad/systems/shadcn) ist das Ergebnis sichtbar. Die [Abnahmeaufgaben für die Handbuchdarstellung](../../openspec/changes/restore-handbook-presentations/pages.md#start-und-grundlagen) beschreiben den fachlichen Zweck. Beim Übergang zu Storybook blieben Seiten und Links erhalten, während Zuordnungen und Teile der Bedienung verloren gingen.

Für den neuen Stand wurden Systemstart, fünf Kapitel und vier Layout-Unterkapitel der Referenz mit der früheren Ausgabe verglichen. Der Vergleich verwendete HTML und Styles aus dem Archiv ohne dessen Skripte. Das zeigt die ursprüngliche Gliederung. Für Interaktionen zählt die Bedienprobe im aktuellen Build.

## Was zu sehen und zu bedienen sein muss

| Aufgabe in der Referenz | Erwartung |
| --- | --- |
| Eine Seite planen | Am Systemstart die fünf Kapitel mit Icons erkennen. Direkt zum passenden Layout springen und über den Seitenpfad zurückkehren. |
| Grundlagen vergleichen | Die Themen in Navigationsreihenfolge an ihren Vorschauen erkennen. Ohne Ziel bleibt ein Thema lesbar und bietet keinen wirkungslosen Link an. |
| Ein Raster auswählen | Unter „Layouts“ die vier Unterkapitel erreichen. Bei den Seitenlayouts die vier Skizzen und ihre Ziele vergleichen. Eine bereits zugeordnete Seite erscheint im gleichen Verzeichnis nur einmal. |
| Eine Komponente finden | 69 alphabetisch sortierte Ziele in der Seitenleiste und 69 Vorschauen in sechs Gruppen auf der Übersicht prüfen. Nach einer Aufgabe suchen, einen Treffer öffnen, zurückgehen und mit derselben Auswahl und demselben Tastaturfokus weitermachen. |
| Ein Verhalten klären | Unter „UX-Patterns“ die acht Kategorien und 28 Abläufe erreichen. Nach „Gesamtsumme“ suchen, den Treffer öffnen und zur zugehörigen Regel wechseln. Auch ein zuvor gesetzter Filter darf das Ziel nicht verdecken. |
| Eine Anleitung lesen | Vom Arve-Portal ins Produkthandbuch wechseln, einen Abschnitt suchen und zum System zurückkehren. Studio bleibt in der öffentlichen Ausgabe eine Anleitung. |
| Ein eigenes System anlegen | Ein leeres System und eines mit Beispielseiten anlegen. Namen und Ziele ändern. Beide Bibliotheken ohne die Referenz bauen. Die Vorlagen bleiben erhalten, Texte und Ziele gehören zum eigenen System. |

Die Zahlen gelten für den geprüften Stand von shadcn. Das Beispielprojekt bestimmt weder die Themen noch den Umfang anderer Systeme. Die [Prüfungen im Browser](../../storybook/tests/overviews.mjs) und [für neue Systeme](../../storybook/studio/tests/systems.mjs) zeigen, wie sich die Wege reproduzieren lassen.

## Wiederholen und festhalten

1. Vor dem Umbau die öffentliche Fassung und die Ausgangsquellen identifizieren. Je Übersicht eine Aufnahme des Artikels sichern und die tatsächlichen Ziele notieren. Private Aufnahmen bleiben ausserhalb des öffentlichen Builds.
2. Die [Produktprüfungen](../../storybook/README.md#tests) und die [Abnahme der Vorlagen](../contracts/overview-templates.md#abnahme) mit den geänderten Quellen ausführen. In der Einzelbibliothek und über Composition die Aufgabe vom Einstieg bis zur Rückkehr bearbeiten.
3. Aufgabenfolge, Icons, Vorschauen, Lesereihenfolge und Rückweg bei 320 Pixeln und auf dem Desktop direkt vergleichen. Bei langen Titeln auch die schmale Vergleichsspalte von Studio prüfen. Fokus und Touch ohne Hover testen. Automatische Prüfungen und simulierter Touch lassen die Beurteilung mit Screenreader und echten Geräten offen.
4. Für eine Veröffentlichung den [statischen Build und die öffentliche Adresse](../deployment/github-pages.md) prüfen. Den tatsächlich getesteten Commit, die Ergebnisse und offene Abweichungen zur Übergabe nennen. Nach einer Änderung an der Verteilung die Einrichtung zusätzlich mit dem ausgelieferten Paket wiederholen.
