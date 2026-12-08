## ADDED Requirements

### Requirement: Explicit presentation binding
A page SHALL select a registered presentation through an explicit versioned binding independent of system name, title and slug. Missing bindings on legacy pages SHALL preserve existing behavior until deliberate migration.

#### Scenario: Same presentation in two systems
- **WHEN** two systems select the same compatible presentation with different authored values
- **THEN** both receive its structure while retaining their own content and identities

#### Scenario: Rename page
- **WHEN** an author changes a bound page title or slug
- **THEN** its presentation binding remains unchanged

### Requirement: Structured relationships and safe migration
Reusable overview cards MUST use explicit page relationships and validated preview data rather than rich-text adjacency. Migration SHALL preserve content, URLs and approvals and SHALL NOT publish inferred bindings automatically.

#### Scenario: Reorder blocks
- **WHEN** an author moves unrelated text around overview data
- **THEN** card destinations remain bound to their explicit target pages

#### Scenario: Reference-only renderer
- **WHEN** a legacy renderer embeds shadcn-specific content
- **THEN** it remains a marked legacy renderer and is not silently assigned to another system

### Requirement: Common page-type definition
Admin choices, server validation and navigation labels SHALL derive supported page-type identities from one shared core definition. This refactor MUST preserve current keys and reject unsupported keys consistently.

#### Scenario: Tree creates page
- **WHEN** the admin tree creates a page of a supported type
- **THEN** its type is accepted consistently by collection validation and import validation
