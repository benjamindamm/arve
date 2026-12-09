## ADDED Requirements

### Requirement: Zwei getrennte Ebenen

Arve MUSS (SHALL) eine neutrale Produktschicht (Admin, Portalrahmen, Navigation, Suche, Dialoge, Formulare) von den dokumentierten Design-Systemen trennen. Die Produktschicht ist produktweit und konsistent; dokumentierte Systeme liefern Inhalte, Tokens, Beispiele und Kataloge, dürfen die Produktschicht aber nicht stylen oder ersetzen. Diese Fähigkeit ist Zielarchitektur; in diesem Auftrag werden keine Tailwind-/Radix-/shadcn-Abhängigkeiten eingeführt und keine UI migriert.

#### Scenario: Systemwechsel

- **WHEN** ein Redakteur ein anderes dokumentiertes Design-System öffnet
- **THEN** bleiben Admin-/Portalchrome, Navigation und gemeinsame UI-Bausteine unverändert

#### Scenario: Dokumentationsinhalt

- **WHEN** Dokumentationsinhalte oder Systemtokens gerendert werden
- **THEN** beeinflussen sie nicht die Produktschicht; die Produkt-UI bleibt neutral

### Requirement: Erlaubte shadcn/ui-Basis

Die Produktschicht DARF (SHALL) shadcn/ui (Radix + Tailwind) als interne UI-Bibliothek nutzen. shadcn/ui ist eine UI-Bibliothek, kein dokumentiertes Design-System. Die Systemunabhängigkeitsregel gilt für dokumentierte Systeme, nicht für Arves UI-Imports. `library: 'shadcn'` in Contracts bleibt Daten; `system === 'shadcn'` bleibt verboten.

#### Scenario: Erlaubter UI-Import

- **WHEN** eine Produkt-UI-Komponente `@radix-ui/*`, `src/components/ui/**` oder Tailwind-Klassen verwendet
- **THEN** ist das zulässig und löst keine Systemverzweigung aus

#### Scenario: Verbotene Systemkennung

- **WHEN** eine UI-Komponente `system === 'shadcn'` oder einen festen `/systems/shadcn/...`-Pfad prüft
- **THEN** schlägt der Guard fehl; die UI-Bibliothek ist keine Systemkennung

#### Scenario: Contract-Bibliothek

- **WHEN** ein Contract die Bibliothek `shadcn` nennt
- **THEN** bleibt dies eine Bibliothekskennung und wird nicht als Produkt-UI- oder Systemverzweigung behandelt

### Requirement: Gemeinsame UI-Bausteine

Gemeinsame UI-Bausteine (Input, Button, Dialog, Tabs, Toast, Command Search) MÜSSEN (SHALL) produktweit verwendet werden, nicht pro Seite neu gebaut. Eine spätere Einführung wäre inkrementell; neue oder umgebaute UI-Flächen dürften shadcn/ui nutzen, bestehende CSS-Seiten würden nicht pauschal migriert. Der Pilot wäre die Komponentensuche in `src/docs/component-catalogue.tsx`. In diesem Auftrag wird nichts davon umgesetzt.

#### Scenario: Pilot Komponentensuche

- **WHEN** die Komponentensuche als Pilot umgesetzt wird
- **THEN** nutzt sie die gemeinsamen Produkt-UI-Bausteine und bleibt unabhängig vom dokumentierten System

#### Scenario: Bestehende Seite

- **WHEN** eine bestehende CSS-Seite nicht umgebaut wird
- **THEN** bleibt sie funktionsfähig; es gibt keine pauschale Migration

#### Scenario: Doppelter Baustein

- **WHEN** eine neue UI-Fläche einen eigenen Input/Button/Dialog bauen will, obwohl ein gemeinsamer Baustein existiert
- **THEN** verweist die Prüfung auf den gemeinsamen Baustein

### Requirement: Guard-Abgrenzung

Der Systemunabhängigkeits-Guard MUSS (SHALL) shadcn-UI-Imports und Tailwind-Klassen erlauben, aber weiterhin Systemkennungen, feste `/systems/<slug>`-Pfade, slugbasierte Auswahl und Skill-Zuordnung über Systemnamen verbieten. Die UI-Bibliothek darf nicht als Ersatz für die Systemunabhängigkeitsregel dienen.

#### Scenario: UI-Import erlaubt

- **WHEN** ein Pull Request einen Radix-/shadcn-UI-Import in der Produktschicht einführt
- **THEN** blockiert der Guard nicht

#### Scenario: Systembranch bleibt verboten

- **WHEN** ein Pull Request `system === 'shadcn'` oder eine shadcn-Pfadliste einführt
- **THEN** blockiert der Guard weiterhin

### Requirement: Qualität und Isolation

Vor der Einführung von shadcn/ui MÜSSEN (SHALL) Abhängigkeiten und Bundle-Grösse, CSS-Isolation (Tailwind-Preflight gegen bestehendes CSS), Fokus/Screenreader, Dark Mode und Server-/Client-Grenzen geprüft werden. Es dürfen keine Dokumentationsinhalte in die Produktschicht gelangen und keine shadcn-UI in Beispielpaketen die dokumentierten Systeme ersetzen.

#### Scenario: CSS-Isolation

- **WHEN** Tailwind/Preflight in die Produktschicht eingeführt wird
- **THEN** bleiben bestehende Dokumentationsseiten optisch und funktional unverändert

#### Scenario: Barrierefreiheit

- **WHEN** der Pilot fertig ist
- **THEN** sind Tastatur, Fokus, Screenreader und Dark Mode geprüft und dokumentiert

#### Scenario: Keine Dokumentationsinhalte in der UI

- **WHEN** eine Produkt-UI-Komponente gebaut wird
- **THEN** enthält sie keine system- oder seitenspezifischen Dokumentationsinhalte
