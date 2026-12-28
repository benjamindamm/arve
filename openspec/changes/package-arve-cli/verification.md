# Prüfung des Entwurfs

Der [Abnahmebericht für das Paket](implementation.md) beschreibt die spätere Umsetzung. Die folgenden Ergebnisse beziehen sich ausschliesslich auf den ursprünglichen Entwurf.

Stand 16. Dezember 2026, OpenSpec CLI 2.3.0. Dieser Nachweis betrifft die Planung für 0.9.0.

| Prüfung | Ergebnis |
| --- | --- |
| `openspec status --change package-arve-cli` | Proposal, Architektur, Spezifikationen und Aufgaben sind vorhanden. |
| `openspec validate package-arve-cli --strict --no-interactive` | Bestanden, keine Hinweise im neuen Change. |
| `openspec instructions apply --change package-arve-cli --json` | 26 offene Aufgaben, keine als erledigt markiert. |
| Abgleich von Proposal, vier Spezifikationsdateien und Aufgaben | 21 Anforderungen und 62 Szenarien mit Bedingung und erwartetem Ergebnis. Die Kennungen der vier Fähigkeiten stimmen mit den Verzeichnissen überein. |
| Verweise und Beispiele | Lokale Links im Change und in der Übersicht, Markdown-Codeblöcke, Dateiendungen mit Zeilenumbruch und Leerzeichen geprüft. TypeScript-Beispiel als statischen Export geparst und zentrale Angaben mit den Flags abgeglichen. Shell-Beispiele nur auf Syntax geprüft. |
| `openspec validate --all --no-interactive` | 22 von 22 Changes bestanden. |
| `openspec validate --all --strict --no-interactive` | Im Arbeitsverzeichnis bestanden 19 von 22 Changes. Beim Vergleichsstand `6a2a41fc` bestanden 17 von 20. Die drei bisherigen Fehlschläge stimmen inhaltlich überein. |

Die strenge Gesamtprüfung beanstandet weiterhin lange Anforderungstexte in `arve-product-ui` (3), `canonical-page-structure` (14) und `page-contract-assets` (2). Diese älteren Entwürfe bleiben unverändert.

Der [getrennte Integrationsbericht](compatibility.md) dokumentiert die Versuche mit dem damaligen Quellstand und die lokale Installation des bisherigen privaten Storybook-Archivs. Die [Paket- und Produktabnahme](acceptance.md) stand am 16. Dezember noch aus.
