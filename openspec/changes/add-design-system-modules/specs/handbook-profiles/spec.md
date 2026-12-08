## ADDED Requirements

### Requirement: Profiles describe structure and author questions
A versioned profile SHALL define stable chapter keys, page types, authoring-skill references and optional plugin recommendations separately from company answers. It MUST NOT copy shadcn prose into another system as established company guidance.

#### Scenario: Create a new system
- **WHEN** an author selects a profile for another organization
- **THEN** the proposed structure contains questions and empty drafts rather than reference-system rules

### Requirement: Preview before applying
Applying a profile SHALL require a preview identifying additions, existing mappings and unavailable contributions. Confirmation SHALL create only missing draft pages. Comparison and idempotency SHALL use an explicit stable chapter mapping recorded on each page, not names, slugs or page types. Reapplying the same profile version MUST NOT create duplicate pages.

#### Scenario: Apply twice
- **WHEN** the same profile version is confirmed twice for one system
- **THEN** the second application creates no duplicate chapter or page

#### Scenario: Cancel preview
- **WHEN** the author cancels the preview
- **THEN** no pages, bindings or activation changes are written

### Requirement: Independent content and explicit upgrades
A profile upgrade SHALL show changes and preserve authored text, stable IDs, URLs, overrides and publication state. Plugin activation alone MUST NOT create or remove chapters.

#### Scenario: Profile upgrade
- **WHEN** a newer profile adds a recommended chapter
- **THEN** the author sees an optional addition and existing pages are not rewritten

#### Scenario: Chapter without plugin
- **WHEN** the color-specimens plugin is disabled
- **THEN** a color chapter remains available for normal authored documentation
