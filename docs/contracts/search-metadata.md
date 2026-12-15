# Suchmetadaten

Für die [Portalsuche](../../storybook/portal/search.js) zählen Seitentitel, Zusammenfassung, Stichwörter und der Wortlaut der Abschnitte. Sie kann auf ein System, einen Seitentyp oder ein Kapitel eingegrenzt werden. Die native Storybook-Suche arbeitet mit dem jeweiligen Storybook-Index.

1. Benenne die Entscheidung oder Aufgabe im Titel und in der Zusammenfassung. Ein Suchtreffer sollte den passenden Abschnitt verständlich ankündigen.
2. Ergänze bei Bedarf fachlich belegte Synonyme. Die [Metadaten einer Seite](../../storybook/scripts/content.mjs) liegen im YAML-Kopf. Der Suchindex berücksichtigt unter anderem `catalogue.keywords` und `searchMetadata`.
3. Prüfe den häufigsten Suchbegriff, eine alternative Benennung und eine ähnliche, fachlich andere Aufgabe. Öffne die Treffer und kontrolliere System, Seite und Abschnitt.

Die Suche dient dem Auffinden. Eine zusätzliche Bezeichnung allein begründet keine Gestaltungsregel. Die [statische MCP-Suche](../mcp/static-export.md) führt den früher veröffentlichten Index separat weiter.
